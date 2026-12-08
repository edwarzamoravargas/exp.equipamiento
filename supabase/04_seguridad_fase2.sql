-- =====================================================================
-- Seguridad fase 2
--  1. Verificación en dos pasos (MFA) obligatoria para administradores:
--     las acciones de administración exigen una sesión verificada (aal2).
--  2. Historial y restauración de versiones de proyecto desde la app.
--  3. Aceptación de la política de privacidad (Ley 29733 / DS 016-2024-JUS).
--  4. Nuevos eventos en la bitácora.
-- Ejecutar DESPUÉS de publicar la versión de la app que incluye la MFA.
-- =====================================================================

-- ---------- 1. MFA -------------------------------------------------------
-- true si la sesión actual pasó la verificación en dos pasos
create or replace function public.mfa_ok() returns boolean
language sql stable as $$
  select coalesce(auth.jwt()->>'aal', 'aal1') = 'aal2'
$$;

-- ¿el usuario actual debe usar MFA? (administrador de alguna entidad o de la plataforma)
create or replace function public.requiere_mfa() returns boolean
language sql stable security definer set search_path = public as $$
  select public.es_admin_plataforma()
      or exists (select 1 from public.miembros where usuario_id = auth.uid() and rol = 'admin')
$$;

-- Administrador de plataforma con sesión verificada
create or replace function public.admin_plataforma_mfa() returns boolean
language sql stable security definer set search_path = public as $$
  select public.es_admin_plataforma() and public.mfa_ok()
$$;

-- Administrador de la entidad: ahora exige sesión verificada
create or replace function public.es_admin_de(ent uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select (public.rol_en(ent) = 'admin' or public.es_admin_plataforma()) and public.mfa_ok()
$$;

drop policy if exists ent_admin on public.entidades;
create policy ent_admin on public.entidades for all to authenticated
  using (public.admin_plataforma_mfa()) with check (public.admin_plataforma_mfa());

drop policy if exists perfil_ver on public.perfiles;
create policy perfil_ver on public.perfiles for select to authenticated
  using (id = auth.uid() or public.admin_plataforma_mfa());
drop policy if exists perfil_editar on public.perfiles;
create policy perfil_editar on public.perfiles for update to authenticated
  using (id = auth.uid() or public.admin_plataforma_mfa())
  with check (id = auth.uid() or public.admin_plataforma_mfa());

drop policy if exists proy_borrar on public.proyectos;
create policy proy_borrar on public.proyectos for delete to authenticated
  using (public.rol_en(entidad_id) = 'admin' and public.mfa_ok());

-- Restablecer la demo también exige sesión verificada
create or replace function public.restablecer_demo() returns text
language plpgsql security definer set search_path = public as $$
declare e uuid;
begin
  if auth.uid() is not null and not public.admin_plataforma_mfa() then
    raise exception 'Solo el administrador de la plataforma, con verificación en dos pasos, puede restablecer la demo';
  end if;
  select id into e from public.entidades where nombre = 'DEMO – Expediente de Equipamiento';
  if e is null then raise exception 'No existe la entidad DEMO'; end if;
  -- conserva el proyecto semilla: lo toma de la primera versión guardada
  delete from public.proyectos where entidad_id = e and id <> 'demo-cs-i3';
  delete from public.bibliotecas where entidad_id = e;
  update public.proyectos p
     set datos = coalesce((select v.datos from public.proyecto_versiones v
                            where v.proyecto_id = 'demo-cs-i3' and v.version = 1), p.datos)
   where p.id = 'demo-cs-i3';
  return 'ok';
end $$;
revoke execute on function public.restablecer_demo() from public, anon;

-- ---------- 2. Versiones de proyecto ------------------------------------
create or replace function public.versiones_de(pid text)
returns table(version integer, guardado_en timestamptz, email text)
language sql stable security definer set search_path = public as $$
  select v.version, v.guardado_en, p.email
    from public.proyecto_versiones v
    left join public.perfiles p on p.id = v.guardado_por
   where v.proyecto_id = pid
     and public.rol_en(v.entidad_id) is not null
   order by v.version desc
   limit 50
$$;

create or replace function public.restaurar_version(pid text, ver integer)
returns integer language plpgsql security definer set search_path = public as $$
declare d jsonb; e uuid; nv integer;
begin
  select entidad_id into e from public.proyectos where id = pid;
  if e is null then raise exception 'Proyecto no encontrado'; end if;
  if not public.puede_editar(e) then raise exception 'Tu rol no permite restaurar versiones'; end if;
  select datos into d from public.proyecto_versiones where proyecto_id = pid and version = ver;
  if d is null then raise exception 'Versión no encontrada'; end if;
  -- el trigger guarda la versión actual en el historial antes de reemplazarla
  update public.proyectos set datos = d where id = pid returning version into nv;
  insert into public.auditoria(entidad_id, usuario_id, accion, tabla, registro, detalle)
  values (e, auth.uid(), 'restaurar_version', 'proyectos', pid, jsonb_build_object('desde_version', ver, 'nueva_version', nv));
  return nv;
end $$;

-- ---------- 3. Política de privacidad ------------------------------------
alter table public.perfiles add column if not exists privacidad_version text;
alter table public.perfiles add column if not exists privacidad_fecha timestamptz;

create or replace function public.mi_privacidad() returns text
language sql stable security definer set search_path = public as $$
  select privacidad_version from public.perfiles where id = auth.uid()
$$;

create or replace function public.aceptar_privacidad(v text) returns void
language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null then raise exception 'No autorizado'; end if;
  update public.perfiles set privacidad_version = left(v, 20), privacidad_fecha = now() where id = auth.uid();
  insert into public.auditoria(entidad_id, usuario_id, accion, tabla, registro, detalle)
  values (null, auth.uid(), 'acepto_privacidad', 'perfiles', auth.uid()::text, jsonb_build_object('version', left(v, 20)));
end $$;

-- ---------- 4. Bitácora: nuevos eventos de la app ------------------------
create or replace function public.registrar_evento(ent uuid, accion text, detalle jsonb default null)
returns void language plpgsql security definer set search_path = public as $$
begin
  if ent is not null and public.rol_en(ent) is null then raise exception 'No autorizado'; end if;
  if accion not in ('inicio_sesion','cierre_sesion','exportar','mfa_activado','mfa_verificado') then
    raise exception 'Acción no válida';
  end if;
  insert into public.auditoria(entidad_id, usuario_id, accion, tabla, registro, detalle)
  values (ent, auth.uid(), accion, 'app', null, detalle);
end $$;

-- ---------- Permisos ------------------------------------------------------
revoke execute on all functions in schema public from anon, public;
grant execute on function public.mfa_ok(), public.requiere_mfa(), public.admin_plataforma_mfa(),
  public.es_admin_plataforma(), public.rol_en(uuid), public.puede_editar(uuid), public.es_admin_de(uuid),
  public.agregar_miembro(uuid,text,text), public.miembros_de(uuid), public.registrar_evento(uuid,text,jsonb),
  public.versiones_de(text), public.restaurar_version(text,integer),
  public.mi_privacidad(), public.aceptar_privacidad(text), public.restablecer_demo() to authenticated;

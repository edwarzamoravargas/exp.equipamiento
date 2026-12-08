-- =====================================================================
-- Expediente de Equipamiento · Esquema de base de datos (Supabase)
-- Fase 1: entidades, usuarios, roles, proyectos, biblioteca,
--         versiones de proyecto y bitácora de auditoría.
-- Ejecutar UNA vez en: Supabase → SQL Editor → New query → Run.
-- =====================================================================

create extension if not exists pgcrypto;

-- ---------- Tablas ----------------------------------------------------
create table if not exists public.entidades (
  id          uuid primary key default gen_random_uuid(),
  nombre      text not null check (length(trim(nombre)) > 0),
  ruc         text,
  creado      timestamptz not null default now()
);

create table if not exists public.perfiles (
  id                  uuid primary key references auth.users(id) on delete cascade,
  email               text,
  nombre              text,
  es_admin_plataforma boolean not null default false,
  creado              timestamptz not null default now()
);

create table if not exists public.miembros (
  entidad_id  uuid not null references public.entidades(id) on delete cascade,
  usuario_id  uuid not null references auth.users(id) on delete cascade,
  rol         text not null check (rol in ('admin','especialista','revisor')),
  creado      timestamptz not null default now(),
  primary key (entidad_id, usuario_id)
);
create index if not exists miembros_usuario_idx on public.miembros(usuario_id);

create table if not exists public.proyectos (
  id              text primary key,
  entidad_id      uuid not null references public.entidades(id) on delete cascade,
  nombre          text,
  datos           jsonb not null,
  version         integer not null default 1,
  creado_por      uuid references auth.users(id) on delete set null,
  actualizado_por uuid references auth.users(id) on delete set null,
  creado          timestamptz not null default now(),
  actualizado     timestamptz not null default now()
);
create index if not exists proyectos_entidad_idx on public.proyectos(entidad_id);

create table if not exists public.proyecto_versiones (
  id          bigint generated always as identity primary key,
  proyecto_id text not null references public.proyectos(id) on delete cascade,
  entidad_id  uuid not null references public.entidades(id) on delete cascade,
  version     integer not null,
  datos       jsonb not null,
  guardado_por uuid,
  guardado_en timestamptz not null default now()
);
create index if not exists versiones_proyecto_idx on public.proyecto_versiones(proyecto_id, version desc);

create table if not exists public.bibliotecas (
  entidad_id      uuid primary key references public.entidades(id) on delete cascade,
  datos           jsonb not null default '{}'::jsonb,
  actualizado     timestamptz not null default now(),
  actualizado_por uuid references auth.users(id) on delete set null
);

create table if not exists public.auditoria (
  id          bigint generated always as identity primary key,
  entidad_id  uuid references public.entidades(id) on delete cascade,
  usuario_id  uuid,
  accion      text not null,
  tabla       text not null,
  registro    text,
  detalle     jsonb,
  fecha       timestamptz not null default now()
);
create index if not exists auditoria_entidad_idx on public.auditoria(entidad_id, fecha desc);

-- ---------- Funciones de apoyo (SECURITY DEFINER, sin recursión RLS) ----
create or replace function public.es_admin_plataforma() returns boolean
language sql stable security definer set search_path = public as $$
  select coalesce((select es_admin_plataforma from public.perfiles where id = auth.uid()), false)
$$;

create or replace function public.rol_en(ent uuid) returns text
language sql stable security definer set search_path = public as $$
  select rol from public.miembros where entidad_id = ent and usuario_id = auth.uid()
$$;

create or replace function public.puede_editar(ent uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select public.rol_en(ent) in ('admin','especialista')
$$;

create or replace function public.es_admin_de(ent uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select public.rol_en(ent) = 'admin' or public.es_admin_plataforma()
$$;

-- ---------- Perfil automático al crear o invitar un usuario ------------
create or replace function public.crear_perfil() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into public.perfiles(id, email, nombre)
  values (new.id, new.email, coalesce(new.raw_user_meta_data->>'nombre', split_part(new.email,'@',1)))
  on conflict (id) do nothing;
  return new;
end $$;
drop trigger if exists al_crear_usuario on auth.users;
create trigger al_crear_usuario after insert on auth.users
  for each row execute function public.crear_perfil();

-- Nadie puede darse a sí mismo el rol de administrador de plataforma
create or replace function public.proteger_perfil() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if new.es_admin_plataforma is distinct from old.es_admin_plataforma
     and not public.es_admin_plataforma()
     and auth.uid() is not null then
    raise exception 'No autorizado para cambiar el rol de plataforma';
  end if;
  new.id := old.id; new.email := old.email;
  return new;
end $$;
drop trigger if exists proteger_perfil on public.perfiles;
create trigger proteger_perfil before update on public.perfiles
  for each row execute function public.proteger_perfil();

-- ---------- Proyectos: versión, sello de usuario y copia histórica -----
create or replace function public.proyecto_antes() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if tg_op = 'INSERT' then
    new.creado_por := auth.uid(); new.actualizado_por := auth.uid();
    new.version := 1; new.creado := now(); new.actualizado := now();
  else
    new.entidad_id := old.entidad_id;              -- no se mueve de entidad
    new.creado_por := old.creado_por; new.creado := old.creado;
    new.version := old.version + 1;
    new.actualizado := now(); new.actualizado_por := auth.uid();
    insert into public.proyecto_versiones(proyecto_id, entidad_id, version, datos, guardado_por, guardado_en)
    values (old.id, old.entidad_id, old.version, old.datos, old.actualizado_por, old.actualizado);
    -- se conservan las últimas 50 versiones por proyecto
    delete from public.proyecto_versiones v
     where v.proyecto_id = old.id
       and v.id not in (select id from public.proyecto_versiones where proyecto_id = old.id order by version desc limit 50);
  end if;
  new.nombre := coalesce(new.datos->>'nombre', new.nombre);
  return new;
end $$;
drop trigger if exists proyecto_antes on public.proyectos;
create trigger proyecto_antes before insert or update on public.proyectos
  for each row execute function public.proyecto_antes();

create or replace function public.biblioteca_antes() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  new.actualizado := now(); new.actualizado_por := auth.uid();
  return new;
end $$;
drop trigger if exists biblioteca_antes on public.bibliotecas;
create trigger biblioteca_antes before insert or update on public.bibliotecas
  for each row execute function public.biblioteca_antes();

-- ---------- Bitácora de auditoría ---------------------------------------
create or replace function public.auditar() returns trigger
language plpgsql security definer set search_path = public as $$
declare ent uuid; reg text; det jsonb;
begin
  if tg_table_name = 'proyectos' then
    ent := coalesce(new.entidad_id, old.entidad_id); reg := coalesce(new.id, old.id);
    det := jsonb_build_object('nombre', coalesce(new.nombre, old.nombre), 'version', coalesce(new.version, old.version));
  elsif tg_table_name = 'bibliotecas' then
    ent := coalesce(new.entidad_id, old.entidad_id); reg := ent::text; det := null;
  elsif tg_table_name = 'miembros' then
    ent := coalesce(new.entidad_id, old.entidad_id); reg := coalesce(new.usuario_id, old.usuario_id)::text;
    det := jsonb_build_object('rol_anterior', old.rol, 'rol', new.rol);
  else
    ent := null; reg := null; det := null;
  end if;
  insert into public.auditoria(entidad_id, usuario_id, accion, tabla, registro, detalle)
  values (ent, auth.uid(), lower(tg_op), tg_table_name, reg, det);
  return coalesce(new, old);
end $$;
drop trigger if exists auditar_proyectos on public.proyectos;
create trigger auditar_proyectos after insert or update or delete on public.proyectos
  for each row execute function public.auditar();
drop trigger if exists auditar_bibliotecas on public.bibliotecas;
create trigger auditar_bibliotecas after insert or update on public.bibliotecas
  for each row execute function public.auditar();
drop trigger if exists auditar_miembros on public.miembros;
create trigger auditar_miembros after insert or update or delete on public.miembros
  for each row execute function public.auditar();

-- Registro de exportaciones e inicios de sesión desde la app
create or replace function public.registrar_evento(ent uuid, accion text, detalle jsonb default null)
returns void language plpgsql security definer set search_path = public as $$
begin
  if ent is not null and public.rol_en(ent) is null then raise exception 'No autorizado'; end if;
  if accion not in ('inicio_sesion','cierre_sesion','exportar') then raise exception 'Acción no válida'; end if;
  insert into public.auditoria(entidad_id, usuario_id, accion, tabla, registro, detalle)
  values (ent, auth.uid(), accion, 'app', null, detalle);
end $$;

-- ---------- Gestión de miembros por el administrador de la entidad ------
create or replace function public.agregar_miembro(ent uuid, correo text, nuevo_rol text)
returns text language plpgsql security definer set search_path = public, auth as $$
declare u uuid;
begin
  if not public.es_admin_de(ent) then raise exception 'Solo el administrador de la entidad puede agregar usuarios'; end if;
  if nuevo_rol not in ('admin','especialista','revisor') then raise exception 'Rol no válido'; end if;
  select id into u from auth.users where lower(email) = lower(trim(correo));
  if u is null then return 'no_existe'; end if;
  insert into public.miembros(entidad_id, usuario_id, rol) values (ent, u, nuevo_rol)
  on conflict (entidad_id, usuario_id) do update set rol = excluded.rol;
  return 'ok';
end $$;

create or replace function public.miembros_de(ent uuid)
returns table(usuario_id uuid, email text, nombre text, rol text, creado timestamptz)
language sql stable security definer set search_path = public as $$
  select m.usuario_id, p.email, p.nombre, m.rol, m.creado
    from public.miembros m join public.perfiles p on p.id = m.usuario_id
   where m.entidad_id = ent and public.rol_en(ent) is not null
   order by p.email
$$;

-- Evita dejar una entidad sin administrador
create or replace function public.proteger_ultimo_admin() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if old.rol = 'admin' and (tg_op = 'DELETE' or new.rol <> 'admin')
     and (select count(*) from public.miembros where entidad_id = old.entidad_id and rol = 'admin') <= 1 then
    raise exception 'La entidad debe conservar al menos un administrador';
  end if;
  return coalesce(new, old);
end $$;
drop trigger if exists proteger_ultimo_admin on public.miembros;
create trigger proteger_ultimo_admin before update or delete on public.miembros
  for each row execute function public.proteger_ultimo_admin();

-- ---------- Row Level Security -------------------------------------------
alter table public.entidades          enable row level security;
alter table public.perfiles           enable row level security;
alter table public.miembros           enable row level security;
alter table public.proyectos          enable row level security;
alter table public.proyecto_versiones enable row level security;
alter table public.bibliotecas        enable row level security;
alter table public.auditoria          enable row level security;

-- entidades
drop policy if exists ent_ver on public.entidades;
create policy ent_ver on public.entidades for select to authenticated
  using (public.rol_en(id) is not null or public.es_admin_plataforma());
drop policy if exists ent_admin on public.entidades;
create policy ent_admin on public.entidades for all to authenticated
  using (public.es_admin_plataforma()) with check (public.es_admin_plataforma());

-- perfiles
drop policy if exists perfil_ver on public.perfiles;
create policy perfil_ver on public.perfiles for select to authenticated
  using (id = auth.uid() or public.es_admin_plataforma());
drop policy if exists perfil_editar on public.perfiles;
create policy perfil_editar on public.perfiles for update to authenticated
  using (id = auth.uid() or public.es_admin_plataforma())
  with check (id = auth.uid() or public.es_admin_plataforma());

-- miembros
drop policy if exists miem_ver on public.miembros;
create policy miem_ver on public.miembros for select to authenticated
  using (usuario_id = auth.uid() or public.es_admin_de(entidad_id));
drop policy if exists miem_admin on public.miembros;
create policy miem_admin on public.miembros for all to authenticated
  using (public.es_admin_de(entidad_id)) with check (public.es_admin_de(entidad_id));

-- proyectos
drop policy if exists proy_ver on public.proyectos;
create policy proy_ver on public.proyectos for select to authenticated
  using (public.rol_en(entidad_id) is not null);
drop policy if exists proy_crear on public.proyectos;
create policy proy_crear on public.proyectos for insert to authenticated
  with check (public.puede_editar(entidad_id));
drop policy if exists proy_editar on public.proyectos;
create policy proy_editar on public.proyectos for update to authenticated
  using (public.puede_editar(entidad_id)) with check (public.puede_editar(entidad_id));
drop policy if exists proy_borrar on public.proyectos;
create policy proy_borrar on public.proyectos for delete to authenticated
  using (public.rol_en(entidad_id) = 'admin');

-- versiones (solo lectura; las escribe el trigger)
drop policy if exists ver_ver on public.proyecto_versiones;
create policy ver_ver on public.proyecto_versiones for select to authenticated
  using (public.rol_en(entidad_id) is not null);

-- biblioteca de la entidad
drop policy if exists bib_ver on public.bibliotecas;
create policy bib_ver on public.bibliotecas for select to authenticated
  using (public.rol_en(entidad_id) is not null);
drop policy if exists bib_crear on public.bibliotecas;
create policy bib_crear on public.bibliotecas for insert to authenticated
  with check (public.puede_editar(entidad_id));
drop policy if exists bib_editar on public.bibliotecas;
create policy bib_editar on public.bibliotecas for update to authenticated
  using (public.puede_editar(entidad_id)) with check (public.puede_editar(entidad_id));

-- auditoría: solo la ven los administradores; nadie la modifica desde la app
drop policy if exists aud_ver on public.auditoria;
create policy aud_ver on public.auditoria for select to authenticated
  using (public.es_admin_de(entidad_id));

-- ---------- Permisos: el rol anónimo no accede a nada -------------------
revoke all on all tables in schema public from anon;
revoke execute on all functions in schema public from anon, public;
grant select, insert, update, delete on public.entidades, public.perfiles, public.miembros,
  public.proyectos, public.bibliotecas to authenticated;
grant select on public.proyecto_versiones, public.auditoria to authenticated;
grant execute on function public.es_admin_plataforma(), public.rol_en(uuid), public.puede_editar(uuid),
  public.es_admin_de(uuid), public.agregar_miembro(uuid,text,text), public.miembros_de(uuid),
  public.registrar_evento(uuid,text,jsonb) to authenticated;

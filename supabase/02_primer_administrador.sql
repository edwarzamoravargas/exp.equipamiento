-- =====================================================================
-- Primer administrador y primera entidad.
-- Antes: crea tu usuario en Authentication → Users → Add user
--        (correo + contraseña, marcando "Auto Confirm User").
-- Luego cambia los dos valores marcados y ejecuta en SQL Editor.
-- =====================================================================
do $$
declare
  correo  text := 'TU_CORREO@ejemplo.com';           -- ← tu correo
  entidad text := 'Nombre de tu empresa o entidad';  -- ← nombre de la entidad
  u uuid; e uuid;
begin
  select id into u from auth.users where lower(email) = lower(correo);
  if u is null then raise exception 'No existe un usuario con el correo %', correo; end if;
  insert into public.perfiles(id, email) values (u, correo) on conflict (id) do nothing;
  update public.perfiles set es_admin_plataforma = true where id = u;
  insert into public.entidades(nombre) values (entidad) returning id into e;
  insert into public.miembros(entidad_id, usuario_id, rol) values (e, u, 'admin');
  raise notice 'Listo: % es administrador de plataforma y de la entidad %', correo, entidad;
end $$;

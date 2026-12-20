-- =====================================================================
-- 06 · PDF de cotizaciones (respaldo de los precios cargados)
-- Crea el bucket privado «cotizaciones» en Supabase Storage.
-- Cada archivo se guarda en la carpeta de su entidad: <entidad_id>/<archivo>.pdf
-- Ver/descargar: cualquier miembro de la entidad.
-- Subir, reemplazar o borrar: administrador o especialista de la entidad.
-- Solo PDF, máximo 10 MB por archivo.
-- Ejecutar una sola vez en Supabase → SQL Editor.
-- =====================================================================

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('cotizaciones', 'cotizaciones', false, 10485760, array['application/pdf'])
on conflict (id) do update
  set public = false, file_size_limit = 10485760, allowed_mime_types = array['application/pdf'];

create or replace function public.cot_entidad(nombre text) returns uuid
language sql immutable as $$
  select case when (storage.foldername(nombre))[1] ~ '^[0-9a-f-]{36}$'
              then ((storage.foldername(nombre))[1])::uuid end
$$;

drop policy if exists cot_ver on storage.objects;
create policy cot_ver on storage.objects for select to authenticated
  using (bucket_id = 'cotizaciones' and public.rol_en(public.cot_entidad(name)) is not null);

drop policy if exists cot_subir on storage.objects;
create policy cot_subir on storage.objects for insert to authenticated
  with check (bucket_id = 'cotizaciones' and public.puede_editar(public.cot_entidad(name)));

drop policy if exists cot_editar on storage.objects;
create policy cot_editar on storage.objects for update to authenticated
  using (bucket_id = 'cotizaciones' and public.puede_editar(public.cot_entidad(name)))
  with check (bucket_id = 'cotizaciones' and public.puede_editar(public.cot_entidad(name)));

drop policy if exists cot_borrar on storage.objects;
create policy cot_borrar on storage.objects for delete to authenticated
  using (bucket_id = 'cotizaciones' and public.puede_editar(public.cot_entidad(name)));

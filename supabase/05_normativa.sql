-- =====================================================================
-- 05 · Catálogo de normativa técnica (pestaña «Normativa»)
-- La app trae un catálogo base (normativa.json). Esta tabla guarda los
-- cambios del administrador de plataforma: normas nuevas, cambios de
-- estado (vigente / derogada / por confirmar) y normas ocultas.
-- Todos los usuarios autenticados leen; solo el administrador de
-- plataforma con verificación en dos pasos (aal2) escribe.
-- Ejecutar una sola vez en Supabase → SQL Editor.
-- =====================================================================

create table if not exists public.normativa (
  id          text primary key check (id ~ '^[a-z0-9_]{2,40}$'),
  datos       jsonb not null check (jsonb_typeof(datos) = 'object' and octet_length(datos::text) < 20000),
  eliminado   boolean not null default false,
  actualizado timestamptz not null default now(),
  por         uuid references auth.users(id) on delete set null
);

alter table public.normativa enable row level security;

drop policy if exists norm_ver on public.normativa;
create policy norm_ver on public.normativa for select to authenticated
  using (true);

drop policy if exists norm_admin on public.normativa;
create policy norm_admin on public.normativa for all to authenticated
  using (public.admin_plataforma_mfa()) with check (public.admin_plataforma_mfa());

create or replace function public.normativa_antes() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  new.actualizado := now();
  new.por := auth.uid();
  return new;
end $$;

drop trigger if exists normativa_antes on public.normativa;
create trigger normativa_antes before insert or update on public.normativa
  for each row execute function public.normativa_antes();

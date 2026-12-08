-- =====================================================================
-- Entorno DEMO para presentaciones
-- Crea la entidad «DEMO – Expediente de Equipamiento», un proyecto de ejemplo
-- y la función restablecer_demo() para devolverlo a su estado inicial.
-- =====================================================================
insert into public.entidades(nombre)
select 'DEMO – Expediente de Equipamiento'
where not exists (select 1 from public.entidades where nombre = 'DEMO – Expediente de Equipamiento');

create or replace function public.restablecer_demo() returns text
language plpgsql security definer set search_path = public as $$
declare e uuid;
begin
  if auth.uid() is not null and not public.es_admin_plataforma() then
    raise exception 'Solo el administrador de la plataforma puede restablecer la demo';
  end if;
  select id into e from public.entidades where nombre = 'DEMO – Expediente de Equipamiento';
  if e is null then raise exception 'No existe la entidad DEMO'; end if;
  delete from public.proyectos where entidad_id = e;
  delete from public.bibliotecas where entidad_id = e;
  insert into public.proyectos(id, entidad_id, datos)
  values ('demo-cs-i3', e, '{"t": "proj", "id": "demo-cs-i3", "v": 1, "nombre": "DEMO – Centro de Salud I-3", "entidad": "Gobierno Regional (ejemplo)", "ubic": "Distrito, Provincia, Departamento (ejemplo)", "cui": "0000000", "cat": "I-3", "norma": "NTS113", "resp": "Especialista de Equipamiento (demo)", "fecha": "7/12/2026", "sel": {"0": {"n": 1, "cod": "AMB-01", "sec": "Bloque A"}, "1": {"n": 1, "cod": "AMB-03", "sec": "Bloque A"}, "73": {"n": 1, "cod": "AMB-04", "sec": "Bloque B"}, "88": {"n": 1, "cod": "AMB-05", "sec": "Bloque B"}, "95": {"n": 1, "cod": "AMB-06", "sec": "Bloque B"}, "161": {"n": 1, "cod": "AMB-07", "sec": "Bloque B"}, "0~2": {"n": 1, "cod": "AMB-02", "sec": "Bloque A"}}, "ov": {}, "extra": [], "pct": {"gg": 0, "ut": 0, "igv": 18}, "crono": [{"n": "Elaboración y aprobación de especificaciones técnicas", "i": 0, "d": 3}, {"n": "Indagación de mercado y valor estimado", "i": 3, "d": 3}, {"n": "Procedimiento de selección", "i": 6, "d": 6}, {"n": "Perfeccionamiento del contrato", "i": 12, "d": 1}, {"n": "Fabricación, importación y entrega", "i": 13, "d": 10}, {"n": "Instalación", "i": 23, "d": 3}, {"n": "Pruebas y puesta en marcha", "i": 25, "d": 2}, {"n": "Capacitación", "i": 26, "d": 2}, {"n": "Conformidad y recepción", "i": 28, "d": 1}], "mem": {}, "cg": "1. Los equipos serán nuevos, sin uso, del año de fabricación vigente o del inmediato anterior a la fecha de entrega.\n2. Los dispositivos médicos contarán con registro sanitario vigente emitido por la DIGEMID, conforme a la Ley N° 29459.\n3. Se entregarán manuales de operación y de servicio técnico en idioma español, en versión impresa y digital.\n4. Garantía comercial mínima de 24 meses contados desde la conformidad de la instalación y puesta en marcha.\n5. El proveedor realizará la instalación, las pruebas y la puesta en marcha, y presentará el acta correspondiente.\n6. Capacitación al personal usuario y al personal de mantenimiento, con constancia de asistencia.\n7. Mantenimiento preventivo durante el periodo de garantía según el protocolo del fabricante.\n8. Disponibilidad de repuestos y accesorios por un periodo mínimo de 5 años.", "ej": true, "upd": 1796701122526}'::jsonb);
  return 'ok';
end $$;
revoke execute on function public.restablecer_demo() from public, anon;
grant execute on function public.restablecer_demo() to authenticated;

-- El administrador de la plataforma también administra la entidad DEMO
insert into public.miembros(entidad_id, usuario_id, rol)
select e.id, p.id, 'admin' from public.entidades e cross join public.perfiles p
where e.nombre = 'DEMO – Expediente de Equipamiento' and p.es_admin_plataforma
on conflict (entidad_id, usuario_id) do nothing;

select public.restablecer_demo();

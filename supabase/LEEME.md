# Configuración de Supabase (fase 1: usuarios, entidades y proyectos en la nube)

Proyecto: https://wiqhmkwfiflwmrokiaik.supabase.co

## 1. Crear las tablas y la seguridad
Supabase → **SQL Editor** → **New query** → pega todo `01_esquema.sql` → **Run**.
Crea: entidades, perfiles, miembros (roles), proyectos, versiones de proyecto, biblioteca por entidad y bitácora,
con Row Level Security (cada entidad solo ve lo suyo).

## 2. Ajustes de autenticación
- **Authentication → Sign In / Providers → Email**: desactiva **Allow new users to sign up** (solo por invitación).
  Deja activado **Confirm email**. Contraseña mínima: **10** caracteres, con minúsculas, mayúsculas y dígitos.
- **Authentication → URL Configuration**: en **Site URL** pon la dirección de Vercel
  (ej. `https://expediente-equipamiento.vercel.app`) y agrégala también en **Redirect URLs**.
  Así funcionan los enlaces de invitación y de recuperación de contraseña.

## 3. Tu usuario administrador
1. **Authentication → Users → Add user → Create new user**: tu correo y una contraseña robusta; marca **Auto Confirm User**.
2. SQL Editor: abre `02_primer_administrador.sql`, cambia tu correo y el nombre de tu entidad, y ejecútalo.
   Quedas como administrador de la plataforma y de esa entidad.

## 4. Invitar a otros usuarios
1. **Authentication → Users → Invite user** con el correo de la persona (recibe un enlace para crear su contraseña).
2. En la app: **Mi cuenta → Usuarios de la entidad → Agregar usuario** con su correo y rol
   (Administrador, Especialista o Revisor).

## 5. Nueva entidad (otro cliente)
SQL Editor:
```sql
insert into public.entidades(nombre) values ('Nombre de la entidad') returning id;
-- luego asigna su administrador (debe existir el usuario):
insert into public.miembros(entidad_id, usuario_id, rol)
select '<id de la entidad>', id, 'admin' from auth.users where email = 'correo@entidad.pe';
```

## Seguridad
- La clave del archivo `config.js` es la **publishable** (pública por diseño). La protección real está en las políticas RLS.
- **Nunca** coloques la clave `secret` / `service_role` en la app ni en GitHub.
- Cada guardado de un proyecto crea una versión (se conservan las últimas 50) y queda en la bitácora.
- La sesión se cierra sola tras 30 minutos sin actividad.

## 8. Catálogo de normativa (pestaña «Normativa»)
SQL Editor → pega `05_normativa.sql` → **Run**. Crea la tabla `normativa`: todos los usuarios la leen y solo el
administrador de plataforma (con verificación en dos pasos) puede agregar normas, cambiar su estado u ocultarlas.
Sin este paso la pestaña funciona igual con el catálogo base (`normativa.json`), pero no se puede editar.

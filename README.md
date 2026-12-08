# Expediente de Equipamiento

App web para elaborar el expediente técnico de la especialidad de Equipamiento según las NTS del MINSA (NTS N° 113, 110 y 119): PMA, listado y metrado, especificaciones técnicas (formato A–H), presupuesto, memoria descriptiva y cronograma.

Es un sitio estático: no necesita compilación ni servidor propio.

## Publicar en Vercel

### Opción A — desde GitHub (recomendada)
1. Crea un repositorio en GitHub y sube el contenido de esta carpeta.
2. En vercel.com → **Add New… → Project** → importa el repositorio.
3. Framework Preset: **Other**. Build Command: vacío. Output Directory: `.` (raíz).
4. **Deploy**. Cada cambio que subas al repositorio se publica solo.

### Opción B — con la línea de comandos
```bash
npm i -g vercel
cd expediente-equipamiento
vercel          # primera vez: vista previa
vercel --prod   # producción
```

## Probar en tu computadora
```bash
npx serve . -l 3000
```
y abre http://localhost:3000. (Abrir `index.html` con doble clic no funciona: el navegador bloquea la lectura de los archivos .json.)

## Usuarios y datos en la nube (Supabase)
- La versión de Vercel exige **inicio de sesión**. Los proyectos y la biblioteca (precios, fichas propias, criterios, aparatos sanitarios) se guardan en Supabase, separados por **entidad**.
- Roles: **Administrador** (usuarios y bitácora), **Especialista** (crea y edita), **Revisor** (solo ve y exporta).
- Configuración paso a paso: `supabase/LEEME.md` (ejecutar `01_esquema.sql` y `02_primer_administrador.sql`).
- Seguridad: Row Level Security por entidad, versiones de proyecto, bitácora de auditoría, cierre de sesión por inactividad y cabeceras CSP/HSTS en `vercel.json`.

## Archivos
| Archivo | Contenido |
|---|---|
| `index.html`, `app.js`, `pre.js` | La aplicación |
| `config.js` | URL y clave publishable de Supabase |
| `supabase/` | Scripts SQL y guía de configuración |
| `base.json` | Normas NTS 113/110/119: UPSS, ambientes, equipamiento y catálogo estandarizado |
| `eett.json` | Base de EE.TT. (Expediente S300.7 Piura, 14 jul 2025) |
| `eett_norm.json` | Fichas normalizadas por reglas (formato A–H) |
| `eett_opt.json` | Fichas optimizadas con comparación de marcas |
| `img/` | Imágenes referenciales de las fichas |
| `lib/` | Librerías locales: docx (Word), SheetJS y ExcelJS (Excel), supabase-js |
| `vercel.json` | Configuración de caché y cabeceras |

## Actualizar la base de EE.TT.
Reemplaza `eett_opt.json` (o los otros .json) por la versión nueva y vuelve a publicar.

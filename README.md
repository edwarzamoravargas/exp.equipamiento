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

## Dónde se guardan los datos
- Proyectos, precios, fichas propias y **criterios de diseño** se guardan en el navegador (localStorage) de cada usuario.
- Para llevarlos a otra computadora o compartirlos: **Exportar → Respaldo del proyecto (.json)** y luego **Proyectos → Importar**. Los criterios también se exportan e importan en Excel desde **Listado y metrado → Criterios de diseño**.
- Si se requiere guardado en la nube con usuarios (varios especialistas trabajando en el mismo proyecto), el siguiente paso es agregar una base de datos (por ejemplo Supabase o Vercel Postgres) con inicio de sesión.

## Archivos
| Archivo | Contenido |
|---|---|
| `index.html` | La aplicación |
| `base.json` | Normas NTS 113/110/119: UPSS, ambientes, equipamiento y catálogo estandarizado |
| `eett.json` | Base de EE.TT. (Expediente S300.7 Piura, 14 jul 2025) |
| `eett_norm.json` | Fichas normalizadas por reglas (formato A–H) |
| `eett_opt.json` | Fichas optimizadas con comparación de marcas |
| `img/` | Imágenes referenciales de las fichas |
| `lib/` | Librerías locales: docx (Word) y SheetJS (Excel) |
| `vercel.json` | Configuración de caché y cabeceras |

## Actualizar la base de EE.TT.
Reemplaza `eett_opt.json` (o los otros .json) por la versión nueva y vuelve a publicar.

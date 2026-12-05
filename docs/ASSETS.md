# Assets — Mueblería Méndez

## Texturas (fondo)

| Archivo | Uso | Licencia | Fuente |
| --- | --- | --- | --- |
| `pine-planks.jpg` | **Fondo principal** (pino claro con vetas y nudos) | Proporcionada por el cliente | `Desktop\madera pino` |
| `pine-forest.jpg` | Banda "Del bosque" (pinorral con luz) | **Dominio público** | Wikimedia Commons — "SUNLIGHT ON YOUNG PINE - NARA - 542931" |
| `pine-fence.jpg` | Textura rústica de pino (recurso) | **Dominio público** | Wikimedia Commons — "Pine plank fence 2019 G1" |
| `pine-forest-2.jpg` / `pine-forest-3.jpg` | Bosques de pino (recursos) | **CC0** | Wikimedia Commons — "Ancient Bristlecone Pine Forest" |
| `pine-wood.jpg` | Textura de pino oscura (recurso) | **CC0** | Wikimedia Commons — "Pressed pine wood grain and texture close up" (Kurt Kaiser) |

- Optimizadas localmente para no cargar los originales.
- Al pasar a producción: exportar también en WebP/AVIF.

## Tipografías (locales)

| Archivo | Uso | Licencia |
| --- | --- | --- |
| `app/fonts/DMSerifDisplay-Regular.woff2` | Títulos | SIL Open Font License |
| `app/fonts/Manrope-Regular.woff2` | Texto / UI | SIL Open Font License |
| `app/fonts/Manrope-Medium.woff2` | Texto / UI | SIL Open Font License |
| `app/fonts/Manrope-Bold.woff2` | Énfasis | SIL Open Font License |

- Se cargan con `next/font/local` para **no depender de Google Fonts** en tiempo de build.

## Fotos de muebles

- Origen: `C:\Users\HP\OneDrive\Desktop\otos de mueble\fotos limpio` (40 archivos) y `fotos borrador` (7 archivos).
- Contenido detectado: roperos (2/3/4 cuerpos, minimalistas), camas, escritorio y varias fotos sin nombre claro (`image.png_*`).
- **Pendiente**: clasificar por categoría, renombrar con slug y optimizar. Se hará en el Sprint 03 (catálogo) / Sprint 08 (contenido).

## Reglas

- No usar imágenes con licencia restrictiva sin permiso.
- Priorizar fotos propias del cliente.
- Comprimir y usar `next/image` antes de producción.

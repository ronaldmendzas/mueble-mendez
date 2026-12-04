# AGENTS.md — Mueblería Méndez

Guía para cualquier agente/IA que trabaje en este repositorio. **Leer esto primero y evitar explorar el repo entero.**

## Resumen del proyecto

Sitio web **catálogo** de muebles artesanales de **madera de pino**, estética **rústica/envejecida**, **mobile-first**, contacto por **WhatsApp** y **panel admin** para administrar casi todo (categorías, acabados, productos, fotos, medidas y acabados disponibles por producto).

- Cliente: navega categorías → ficha → "Me interesa" → WhatsApp.
- Admin: login + CRUD/configuración. Sin carrito, pagos ni cuentas de cliente.

## Comandos

```bash
npm install         # instalar dependencias
npm run dev         # desarrollo en http://localhost:3000
npm run build       # build de producción
npm run start       # servir build
npm run typecheck   # verificar tipos (tsc --noEmit)
```

> `npm run lint` existe pero ESLint aún no está configurado; no lo ejecutes hasta configurarlo.

## Mapa del proyecto

```
app/                 Rutas (App Router): inicio, catalogo, producto/[slug], admin
components/          Componentes de UI compartidos
lib/                 Datos semilla, configuración del sitio y utilidades (WhatsApp)
public/images/       Imágenes locales (productos/)
docs/                PLAN, REQUIREMENTS, STACK, DATA-MODEL
.opencode/skills/    Skills del proyecto para ahorrar contexto
```

## Reglas de trabajo (ahorro de tokens)

1. Leer `docs/README.md` y **solo el documento relevante** a la tarea. No leer los cuatro.
2. **No** explorar `node_modules/`, `.next/`, `.git/`.
3. Usar `glob`/`grep` dirigidos; no releer archivos completos si ya se conocen.
4. Cargar la skill específica (`muebleria-mendez`, `muebleria-ui`, `muebleria-workflow`) en lugar de re-derivar contexto.
5. Componentes **server** por defecto; `"use client"` solo para interacción real.
6. No agregar dependencias pesadas (Framer Motion, Three.js) sin justificarlo: usar CSS + JS propio.
7. Actualizar el doc de datos si cambia el esquema.

## Reglas de negocio clave

- **Todo es madera de pino.** Los "colores" son tintes/acabados sobre pino.
- Acabados iniciales: blanco, natural, envejecido, nogal, roble, mara, cedro, café, negro, rojo.
- **Cada producto tiene solo los acabados que se pueden hacer** (configurable desde admin).
- Precio **opcional**; si falta, mostrar "Consultar precio".
- Contacto **solo por WhatsApp**; sin carrito ni pagos.
- El número de WhatsApp y datos del negocio viven en configuración del sitio, no hardcodeados en componentes.

## Estilo (resumen)

- Rústico pino: crema/madera/café/espresso, texturas de veta, sombras cálidas, tipografía serif.
- **Nada de neón ni colores plásticos.**
- 3D sutil: tilt, parallax y profundidad; versión ligera en táctil.
- Mobile-first desde 360 px. Botón WhatsApp flotante que no tapa contenido.

## Convenciones

- TypeScript estricto. Código en inglés; textos de UI en español.
- Componentes en `PascalCase.tsx`; utilidades en `camelCase.ts`.
- Tailwind para estilos; evitar CSS suelto salvo texturas/animaciones globales.

## Definición de terminado

- `npm run typecheck` y `npm run build` sin errores.
- Probado visualmente en ancho de 360 px y en escritorio.
- Sin errores en consola ni texto hardcodeado de WhatsApp en componentes.

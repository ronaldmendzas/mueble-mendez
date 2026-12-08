# Sprints, ramas y versiones — Mueblería Méndez

## Estrategia de ramas (Git Flow simplificado)

| Rama | Propósito |
| --- | --- |
| `main` | Versiones estables (cada release lleva tag `vX.Y.Z`) |
| `develop` | Integración de todos los sprints |
| `sprint/NN-nombre` | Trabajo aislado de un sprint (sale de `develop`) |
| `hotfix/nombre` | Arreglo urgente (sale de `main`) |

- Cada sprint se desarrolla en su rama y se integra a `develop` con `git merge --no-ff`.
- Al cerrar un release, `develop` pasa a `main` y se crea el tag.
- **Commits atómicos**: un cambio lógico por commit, agrupado por tipo.

## Convención de commits (Conventional Commits)

```
feat:     nueva funcionalidad
fix:      corrección
docs:     documentación
chore:    configuración, dependencias, estructura
style:    estilos / formato (sin lógica)
refactor: reorganización sin cambiar comportamiento
perf:     rendimiento
test:     pruebas
```

Ejemplo: `feat(catalogo): agregar filtro por acabado`.

## Roadmap de versiones

| Versión | Sprint | Contenido |
| --- | --- | --- |
| `v0.1.0` | 00 Setup | Dependencias, estructura, docs, skills |
| `v0.2.0` | 01 Fundación | Design system rústico, layout, navegación, WhatsApp flotante |
| `v0.3.0` | 02 Inicio | Hero, categorías, destacados |
| `v0.4.0` | 03 Catálogo | Filtros, búsqueda, tarjetas de producto |
| `v0.5.0` | 04 Ficha | Galería, selector de acabado en vivo, medidas, WhatsApp |
| `v0.6.0` | 05 Admin (UI) | Formularios y validaciones (mock/local) |
| `v0.7.0` | 06 Supabase | Schema, Auth, Storage, RLS, integración real |
| `v0.8.0` | 07 Pulido | SEO, Open Graph, PWA, rendimiento, deploy Vercel |
| `v1.0.0` | 08 Contenido | Fotos reales, número WhatsApp, QA 360 px, release |

## Detalle de sprints

### Sprint 00 — Setup ✅ (v0.1.0)
- Objetivo: terreno preparado.
- Entregables: deps instaladas, estructura de carpetas, docs base, `AGENTS.md`, skills de opencode.
- Rama: `sprint/00-setup`.

### Sprint 01 — Fundación de diseño ✅ (v0.2.0)
- Objetivo: base visual y de navegación reutilizable.
- Entregables: tokens de diseño, `globals.css` con texturas de pino, `layout.tsx`, header, bottom nav móvil, botón WhatsApp flotante, utilidades de WhatsApp, `TiltCard`, `Reveal`.
- Criterios: se ve rústico en 360 px y escritorio; WhatsApp flotante no tapa contenido.
- Rama: `sprint/01-fundacion`.

### Sprint 01b — Revisión de estilo minimalista ✅ (v0.2.1)
- Objetivo: corregir el estilo a un look **minimalista** con **fondo de pino a pantalla completa**.
- Entregables: textura real de madera de pino, fuentes locales **DM Serif Display + Manrope**, header/nav mínimos, hero limpio.
- Criterios: fondo de madera en toda la página; sin desbordes en 390 px; tipografía con carácter.
- Rama: `sprint/01b-estilo-rustico`.

### Sprint 01c — Fondo de pino real ✅ (v0.2.2)
- Objetivo: usar la **madera de pino real** del cliente como fondo de toda la página.
- Entregables: fondo `pine-planks.jpg` a pantalla completa, tema claro, banda con foto de bosque de pino, contraste ajustado.
- Criterios: el fondo se reconoce como pino; texto legible en 390 px y escritorio.
- Rama: `sprint/01c-fondo-pino`.

### Sprint 02 — Inicio ✅ (v0.3.0)
- Objetivo: landing que presente la marca y lleve al catálogo.
- Entregables: hero, grid de categorías, destacados, franja de acabados, pie de página.
- Estado: implementado (parallax sutil pendiente; el fondo de pino es fijo).
- Rama: `sprint/02-inicio`.

### Sprint 03 — Catálogo ✅ (v0.4.0)
- Objetivo: explorar muebles y filtrar.
- Entregables: datos semilla (`lib/data.ts`), tarjetas de producto, filtros por categoría y acabado, buscador, estado vacío.
- Estado: implementado.
- Rama: `sprint/03-catalogo`.

### Sprint 04 — Ficha de producto 🟡 (v0.5.0)
- Objetivo: convertir interés en WhatsApp.
- Entregables: ficha, galería, selector de acabado que cambia el color en vivo, medidas, CTA WhatsApp con mensaje prellenado, relacionados.
- Estado: base implementada (selector de acabado en vivo, medidas, CTA y relacionados). Falta galería con fotos reales (Sprint 08).
- Rama: `sprint/04-ficha`.

### Sprint 05 — Admin (UI) ✅ (v0.6.0)
- Objetivo: panel para cargar casi todo.
- Entregables: login simple por contraseña, dashboard, CRUD de categorías/acabados/productos, acabados por producto, subida de fotos desde el dispositivo, configuración del sitio (WhatsApp, horarios, redes).
- Estado: implementado. Las escrituras usan `SUPABASE_SECRET_KEY` en el servidor.
- Rama: `sprint/05-admin`.

### Sprint 06 — Supabase 🟡 (v0.7.0)
- Objetivo: persistencia real y seguridad.
- Entregables: schema, Storage de fotos, RLS, CRUD conectado.
- Estado: conexión, esquema, RLS y seed listos; el catálogo público ya lee de Supabase. No se usa Supabase Auth: el admin usa login simple por contraseña y escritura con secret key del servidor.
- Rama: `sprint/06-supabase`.

### Sprint 07 — Pulido y deploy (v0.8.0)
- Objetivo: calidad y publicación.
- Entregables: SEO, Open Graph, PWA, optimización de imágenes, deploy en Vercel.
- Rama: `sprint/07-pulido`.

### Sprint 08 — Contenido y QA (v1.0.0)
- Objetivo: sitio real listo para clientes.
- Entregables: fotos reales organizadas, número de WhatsApp real, pruebas en 360 px, correcciones finales, release.
- Rama: `sprint/08-contenido`.

## Fotos
Origen: `C:\Users\HP\OneDrive\Desktop\otos de mueble\fotos limpio` (40 archivos). Se organizarán y optimizarán en el Sprint 08 (o antes si se necesita). Ver `docs/ASSETS.md`.

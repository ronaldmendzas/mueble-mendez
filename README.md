# Mueblería Méndez

Sitio web **catálogo** de una mueblería artesanal de **madera de pino**, con estética **rústica/envejecida**, pensado **primero para celular**. El cliente navega el catálogo y contacta por **WhatsApp**; el dueño administra casi todo desde un panel.

## Estado

Sprints 00 a 01c completados: fondo de **madera de pino real** a pantalla completa, estilo minimalista, tipografía local (DM Serif Display + Manrope), navegación móvil y botón flotante de WhatsApp. El catálogo y los datos reales vienen en los siguientes sprints.

## Flujo

`Inicio → Categoría → Ficha del mueble → Elegir acabado → "Me interesa" → WhatsApp`

## Stack

Next.js 14 · React 18 · TypeScript · Tailwind CSS · Supabase (fase 6) · Vercel (deploy).

Ver [docs/STACK.md](docs/STACK.md).

## Documentación

- [docs/README.md](docs/README.md) — índice
- [docs/PLAN.md](docs/PLAN.md) — plan y fases
- [docs/REQUIREMENTS.md](docs/REQUIREMENTS.md) — requisitos y reglas de negocio
- [docs/STACK.md](docs/STACK.md) — tecnologías
- [docs/DATA-MODEL.md](docs/DATA-MODEL.md) — modelo de datos

## Comandos

```bash
npm install
npm run dev
npm run build
npm run typecheck
```

## Configuración

- Número de WhatsApp y datos del negocio: se definirán en la configuración del sitio (fase admin).
- Variables de entorno de Supabase en `.env.local` (nunca en el repo).

## Estructura

```
app/            rutas (inicio, catalogo, producto/[slug], admin)
components/     UI compartida
lib/            datos, configuración y utilidades
public/images/  fotos de productos
docs/           documentación
.opencode/skills/  skills para trabajar el proyecto con poco contexto
```

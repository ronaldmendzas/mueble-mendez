---
name: muebleria-mendez
description: Use when working on the Mueblería Méndez catalog website — routes, product/category/finish data, admin configurability, WhatsApp contact flow, and Supabase schema. Trigger on: mueblería, catálogo, muebles, producto, admin, acabados, colores, WhatsApp, Supabase, Next.js in this repo.
---

# Mueblería Méndez — contexto del proyecto

Catálogo de muebles artesanales de **madera de pino**, rústico, mobile-first, contacto por WhatsApp. Panel admin para administrar casi todo.

## Alcance
- Público: inicio, catálogo por categorías, ficha de producto, "Me interesa" → WhatsApp.
- Admin: login + CRUD de categorías, acabados, productos, fotos y configuración del sitio.
- Fuera de alcance: carrito, pagos, cuentas de cliente, stock.

## Flujo
`Inicio → Categoría → Ficha → elegir acabado → Me interesa → WhatsApp`

## Reglas de negocio
- **Todo es pino**; los colores son **tintes/acabados** sobre pino (no maderas distintas).
- **Cada producto tiene solo los acabados disponibles para él** (configurable desde admin).
- Precio **opcional**; si no existe, mostrar "Consultar precio".
- Sin carrito ni pagos. Único contacto: WhatsApp.

## Dónde mirar (evitar explorar todo)
- Docs: `docs/README.md` (índice), `docs/PLAN.md`, `docs/REQUIREMENTS.md`, `docs/DATA-MODEL.md`, `docs/STACK.md`.
- Rutas: `app/` (`page.tsx`, `catalogo/`, `producto/[slug]/`, `admin/`).
- UI: `components/`.
- Datos/config: `lib/` (datos semilla y config del sitio; número de WhatsApp aquí, no en componentes).
- Fotos: `public/images/productos/`.

## Stack
Next.js 14 (App Router) · React 18 · TypeScript estricto · Tailwind · Supabase (fase 6) · Vercel.

## Convenciones
- Server components por defecto; `"use client"` solo donde haga falta.
- Código en inglés, textos de UI en español.
- No añadir librerías pesadas (Framer Motion/Three.js) sin justificar.
- Actualizar `docs/DATA-MODEL.md` si cambia el esquema.

## Verificación
`npm run typecheck` y `npm run build` deben pasar.

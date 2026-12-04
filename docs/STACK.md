# Stack — Mueblería Méndez

## Instalado y verificado

| Tecnología | Versión | Uso |
| --- | --- | --- |
| Node.js | 24.15.0 | Entorno |
| npm | 11.13.0 | Gestor de paquetes |
| Next.js | 14.2.35 | Framework (App Router, SSR/SSG) |
| React | 18.3.1 | UI |
| React DOM | 18.3.1 | Render |
| TypeScript | 5.6.3 | Tipado estricto |
| Tailwind CSS | 3.4.13 | Estilos utility-first |
| PostCSS | 8.4.47 | Procesado CSS |
| Autoprefixer | 10.4.20 | Compatibilidad CSS |

> `next` se actualizó de 14.2.15 a **14.2.35** por el aviso de seguridad.

## Previsto (a integrar en fase 6)

| Tecnología | Uso |
| --- | --- |
| Supabase (`@supabase/supabase-js`, `@supabase/ssr`) | Base de datos Postgres, Auth admin, Storage de fotos, RLS |
| Vercel | Deploy y dominio |
| `zod` (opcional) | Validación de formularios del admin |

## Decisiones técnicas

- **Next.js App Router**: server components por defecto; cliente solo donde hay interacción (filtros, selector de acabado, tilt).
- **CSS + JS propio para animaciones/3D**: sin Framer Motion ni Three.js, para que el celular vuele. Tilt con transformaciones CSS y un pequeño listener.
- **Tailwind**: control fino del design system rústico y consistencia.
- **Tipografía**: serif del sistema para evitar dependencias de red; se puede migrar a `next/font` si se desea una fuente específica.
- **WhatsApp**: enlaces `wa.me` con mensaje prellenado. Número guardado en configuración del sitio.
- **Imágenes**: `next/image` + Supabase Storage; servir en WebP/AVIF.
- **Sin carrito ni pagos**: el objetivo es catálogo + contacto.

## Comandos

```bash
npm install       # instalar dependencias
npm run dev       # desarrollo (http://localhost:3000)
npm run build     # build de producción
npm run start     # servir build
npm run typecheck # verificar tipos (tsc --noEmit)
```

## Variables de entorno (fase 6)

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
```

Nunca subir `.env.local` al repositorio.

---
name: muebleria-workflow
description: Use at the start of any coding task on Mueblería Méndez to follow the token-saving workflow, verification commands, and definition of done. Trigger on: workflow, ahorrar tokens, plan, verificar, typecheck, build, definición de terminado.
---

# Mueblería Méndez — flujo de trabajo y ahorro de tokens

## Contexto mínimo primero
1. Leer `AGENTS.md` (reglas) y `docs/README.md` (índice).
2. Leer **solo** el doc relevante: `docs/REQUIREMENTS.md` (qué), `docs/DATA-MODEL.md` (datos), `docs/STACK.md` (tecnologías), `docs/PLAN.md` (fases).
3. Cargar la skill específica (`muebleria-mendez`, `muebleria-ui`) en vez de re-derivar el contexto.

## Ahorro de tokens
- No explorar `node_modules/`, `.next/`, `.git/`.
- Buscar con `glob`/`grep` dirigidos; no releer archivos completos ya vistos.
- Preferir editar archivos existentes y componentes pequeños.
- No repetir en el chat lo que ya está en `docs/`; referenciar el archivo.
- No instalar dependencias nuevas sin justificar (impacta bundle móvil).

## Orden de implementación
1. Design system + layout (header, bottom nav, WhatsApp flotante).
2. Home.
3. Catálogo + filtros.
4. Ficha + selector de acabado + WhatsApp.
5. Admin (mock/local) con validaciones.
6. Supabase (schema, Auth, Storage, RLS).
7. Rendimiento, SEO, PWA, deploy.
8. QA móvil + contenido real.

## Verificación (obligatoria al terminar)
```bash
npm run typecheck
npm run build
```
- Probar en ancho 360 px y escritorio.
- Sin errores de consola.
- Número de WhatsApp tomado de la config, no hardcodeado.

## Checklist de terminado
- [ ] Respeta alcance (catálogo + WhatsApp; sin carrito/pagos).
- [ ] Acabados por producto configurables desde admin.
- [ ] Mobile-first y sin tapar contenido con el botón flotante.
- [ ] `typecheck` y `build` OK.

## Si falta información
Preguntar en una sola pregunta corta (fotos, número de WhatsApp, logo, acabados). No asumir datos del negocio.

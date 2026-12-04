# Plan — Mueblería Méndez

## 1. Objetivo

Sitio web **catálogo** de una mueblería artesanal de **madera de pino**, con estética **rústica / envejecida**, prioridad absoluta en **móvil**, contacto directo por **WhatsApp** y un **panel de administración** donde el dueño carga y configura casi todo (categorías, acabados, productos, fotos, medidas, disponibilidad de acabados por producto y datos del sitio).

## 2. Alcance

### Incluido
- Público (cliente): inicio, catálogo por categorías, ficha de producto, botón "Me interesa" → WhatsApp.
- Panel admin: login, CRUD de categorías, acabados, productos, imágenes, configuración del sitio.
- Diseño rústico pino, efectos 3D sutiles, responsive (móvil primero).
- SEO básico y buen rendimiento en celular.

### Fuera de alcance (por ahora)
- Carrito de compras.
- Pasarela de pago.
- Cuentas de cliente / favoritos con login.
- Gestión de envíos o stock.

## 3. Flujo principal del cliente

```
Inicio → Categoría (o Catálogo) → Ficha del mueble
      → Elegir acabado disponible → Ver medidas
      → "Me interesa" → WhatsApp (mensaje ya armado)
```

El cliente **no** vuelve al inicio después de contactar: el CTA lo lleva directo a WhatsApp.

## 4. Flujo del administrador

```
/admin → Login → Panel
  ├─ Categorías: crear / editar / ordenar / activar
  ├─ Acabados: crear / editar color / ordenar / activar
  ├─ Productos: datos, medidas, categoría, fotos
  │    └─ Acabados disponibles del producto (checkboxes + precio opcional)
  └─ Configuración: número de WhatsApp, nombre, textos, horarios, redes
```

> El admin controla **qué acabados están disponibles por producto**, porque algunos muebles no se pueden hacer en ciertos colores.

## 5. Fases de trabajo

| Fase | Entregable | Estado |
| --- | --- | --- |
| 0 | Terreno preparado: dependencias, estructura, docs, skills | ✅ Hecho |
| 1 | Design system rústico + layout compartido (header, bottom nav, WhatsApp flotante) | Pendiente |
| 2 | Home con hero, categorías y destacados | Pendiente |
| 3 | Catálogo con filtros (categoría, acabado, búsqueda) | Pendiente |
| 4 | Ficha de producto con selector de acabado en vivo y WhatsApp | Pendiente |
| 5 | Panel admin (mock/local) con validaciones | Pendiente |
| 6 | Integración Supabase (schema, Auth, Storage, RLS) | Pendiente |
| 7 | Pulido: rendimiento, SEO, PWA, deploy en Vercel | Pendiente |
| 8 | QA en celular y carga de contenido real | Pendiente |

## 6. Criterios de aceptación (global)

- Se ve bien en pantallas de 360 px de ancho en adelante.
- Navegación cómoda con una mano; botón WhatsApp flotante que **no tapa** contenido.
- Catálogo filtrable por categoría y acabado.
- Ficha muestra medidas (alto / ancho / profundidad) y solo los acabados disponibles del producto.
- "Me interesa" abre WhatsApp con mensaje que incluye producto, acabado y medidas.
- El admin puede cambiar acabados disponibles por producto sin tocar código.
- Puntaje objetivo Lighthouse móvil: ≥ 90 en rendimiento y accesibilidad.

## 7. Riesgos y mitigaciones

| Riesgo | Mitigación |
| --- | --- |
| Fotos pesadas que frenan el móvil | WebP/AVIF, lazy loading, tamaños acotados |
| Datos incompletos cargados por el admin | Validaciones y campos obligatorios |
| Número de WhatsApp mal configurado | Guardado en configuración del sitio, un solo lugar |
| Diseño recargado con 3D | Efectos sutiles; desactivar lo pesado en táctil |
| Crecimiento del catálogo | Paginación / carga progresiva y filtros |

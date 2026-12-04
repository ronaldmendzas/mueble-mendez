---
name: muebleria-ui
description: Use when building or styling UI for Mueblería Méndez — rustic pine design system, warm palette, wood textures, mobile-first layout, subtle 3D effects, and component patterns. Trigger on: estilo rústico, madera, pino, UI, diseño, móvil, 3D, Tailwind, componentes, colores.
---

# Mueblería Méndez — sistema de diseño rústico

Estética de **madera de pino envejecida**, cálida y artesanal. **Mobile-first**. Sin neón ni colores plásticos.

## Paleta
| Token | Hex | Uso |
| --- | --- | --- |
| cream | `#f4ead7` | fondo claro |
| paper | `#faf3e6` | tarjetas |
| pine | `#c99a63` | madera base |
| pineDark | `#a9744f` | madera oscura |
| bark | `#6b4423` | bordes/textos secundarios |
| espresso | `#3b2a20` | texto principal |
| charcoal | `#2a211b` | contraste |
| wa | `#25d366` | solo WhatsApp |

## Tipografía
- Títulos: serif (`font-display`, Georgia). Cuerpo: sans del sistema.
- Jerarquía marcada; títulos grandes en el hero.

## Texturas y profundidad
- Fondos de madera con vetas: gradientes repetidos + grano SVG sutil + sombras internas.
- Bordes "tallados" con `box-shadow: carved` y doble borde para simular cornizas.
- Nada de glassmorphism plástico; usar papel/madera.

## Efectos 3D (sutiles)
- Tilt con `rotateX/rotateY` en desktop (`pointer: fine`).
- En móvil: press/scale y sombra dinámica, sin tilt.
- Parallax del hero al hacer scroll.
- Respetar `prefers-reduced-motion` (desactivar animaciones).

## Reglas mobile-first
- Diseñar desde 360 px; usar espacios con `px-4`, `safe-area-inset-bottom`.
- Barras/nav con el pulgar; barra inferior fija en móvil.
- Botón WhatsApp flotante siempre visible **sin tapar** contenido (arriba de la bottom nav en móvil).
- Imágenes lazy + WebP/AVIF; sin librerías 3D pesadas.

## Patrones de componentes
- `ProductCard`: arte/figura del mueble, nombre, categoría, medidas, puntos de acabado y botón "Me interesa".
- `FinishSelector`: muestras de color; al elegir, cambia el color del mueble en vivo.
- `BottomNav`: Inicio · Catálogo · WhatsApp.
- `WhatsAppFloat`: fijo, con anillo de pulso discreto.
- `TiltCard`, `Reveal`: efectos reutilizables (client components pequeños).

## No hacer
- Neón, gradientes fríos, sombras azules, glassmorphism.
- Animaciones largas o pesadas en móvil.
- Tapar contenido con el botón flotante.

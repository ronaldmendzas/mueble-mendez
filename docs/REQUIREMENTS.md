# Requisitos — Mueblería Méndez

## 1. Contexto

Mueblería artesanal. **Todos los muebles son de madera de pino.** Los "colores" son **tintes/acabados sobre pino** (no maderas distintas). Los muebles tienen detalles rústicos: cornizas talladas, vetas visibles y acabado envejecido.

## 2. Requisitos funcionales

### Cliente (público)
- **RF-01** Ver página de inicio con presentación, categorías y muebles destacados.
- **RF-02** Navegar el catálogo por categoría: roperos, cómodas, peinadores, camas, veladores, vitrinas (y las que el admin agregue).
- **RF-03** Filtrar por categoría y por acabado.
- **RF-04** Buscar por nombre de mueble.
- **RF-05** Ver ficha con fotos, descripción, medidas (alto, ancho, profundidad) y acabados disponibles.
- **RF-06** Elegir un acabado y ver cómo cambia el color del mueble en vivo.
- **RF-07** Botón "Me interesa" que abre WhatsApp con mensaje prellenado (mueble + acabado + medidas).
- **RF-08** Botón de WhatsApp flotante siempre visible, sin tapar contenido.
- **RF-09** Ver precio solo si el admin lo definió; si no, mostrar "Consultar precio".

### Administrador
- **RF-10** Iniciar sesión (Supabase Auth; solo administradores).
- **RF-11** CRUD de categorías (nombre, slug, descripción corta, orden, activa/inactiva).
- **RF-12** CRUD de acabados (nombre, color hex, descripción, orden, activo/inactivo).
- **RF-13** CRUD de productos: nombre, categoría, descripción, medidas, precio opcional, destacado, publicado, orden, etiqueta.
- **RF-14** Asignar **qué acabados están disponibles por producto**; opcionalmente precio por acabado.
- **RF-15** Subir, ordenar y eliminar fotos de cada producto.
- **RF-16** Configurar datos del sitio: número de WhatsApp, nombre del negocio, textos del hero, horarios, redes.
- **RF-17** Todo cambio del admin se refleja en el catálogo público.

## 3. Requisitos no funcionales
- **RNF-01** Mobile-first; usable desde 360 px.
- **RNF-02** Estética rústica de pino: vetas, texturas, tonos cálidos. Sin neón ni colores plásticos.
- **RNF-03** Efectos 3D sutiles (tilt, parallax, profundidad) sin sacrificar fluidez.
- **RNF-04** Rendimiento: imágenes optimizadas, carga diferida, sin librerías 3D pesadas.
- **RNF-05** SEO: títulos, descripciones y Open Graph para compartir en WhatsApp.
- **RNF-06** Accesibilidad: contraste, foco visible, `prefers-reduced-motion`.
- **RNF-07** Seguridad: solo el admin escribe; lectura pública solo de datos publicados.
- **RNF-08** Sin secretos en el repositorio; variables en `.env.local`.

## 4. Reglas de negocio

- **RN-01** Todo mueble es de pino; los acabados se aplican sobre pino.
- **RN-02** Un producto puede tener **cualquier subconjunto** de acabados (no todos aplican a todos).
- **RN-03** "Envejecido" es el acabado principal/más ofrecido.
- **RN-04** Las medidas son por producto: alto, ancho y profundidad en cm.
- **RN-05** El precio es opcional.
- **RN-06** El contacto es únicamente por WhatsApp; no hay checkout.

## 5. Acabados iniciales (semilla, editables desde admin)

| Nombre | Hex aprox. | Nota |
| --- | --- | --- |
| Blanco | `#E8DDC7` | Pino blanco |
| Natural | `#D6B485` | Color natural de la madera |
| Envejecido | `#9A7448` | Principal |
| Nogal | `#69432B` | Tono nogal sobre pino |
| Roble | `#B07A44` | Tono roble sobre pino |
| Mara | `#7C3A2A` | Rojizo |
| Cedro | `#A5502C` | Rojizo |
| Café | `#5B3A25` | Oscuro |
| Negro | `#2A241F` | Oscuro |
| Rojo | `#8E3B2E` | Intenso |

## 6. Categorías iniciales (semilla, editables)

Roperos · Cómodas · Peinadores · Camas · Veladores · Vitrinas.

## 7. Datos que carga el admin por producto

Nombre · categoría · descripción · medidas (alto/ancho/profundidad) · precio (opcional) · acabados disponibles · fotos · destacado · publicado · orden.

## 8. Fuera de alcance
Carrito, pagos, cuentas de cliente, stock, envíos.

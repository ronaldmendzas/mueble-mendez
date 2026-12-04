# Modelo de datos — Mueblería Méndez

Base de datos prevista: **Supabase (Postgres)**. Las fotos se guardan en **Supabase Storage**.

## Diagrama de relaciones

```
categories 1 ──── * products
products   1 ──── * product_images
products   * ──── * finishes        (vía product_finishes)
site_settings (registro único)
```

## Tablas

### `categories`
| Campo | Tipo | Notas |
| --- | --- | --- |
| id | uuid PK | `gen_random_uuid()` |
| slug | text UNIQUE | p. ej. `roperos` |
| name | text | p. ej. "Roperos" |
| tagline | text | descripción corta |
| sort_order | int | orden de aparición |
| is_active | bool | mostrar u ocultar |
| created_at | timestamptz | default `now()` |

### `finishes` (acabados sobre pino)
| Campo | Tipo | Notas |
| --- | --- | --- |
| id | uuid PK | |
| slug | text UNIQUE | p. ej. `envejecido` |
| name | text | p. ej. "Envejecido" |
| hex | text | color de muestra, p. ej. `#9A7448` |
| description | text | opcional |
| sort_order | int | |
| is_active | bool | |

### `products`
| Campo | Tipo | Notas |
| --- | --- | --- |
| id | uuid PK | |
| slug | text UNIQUE | URL de la ficha |
| name | text | |
| category_id | uuid FK → categories | |
| tagline | text | frase corta |
| description | text | |
| alto_cm | numeric | alto |
| ancho_cm | numeric | ancho |
| profundidad_cm | numeric | profundidad |
| price | numeric NULL | opcional |
| currency | text | default `BOB` |
| badge | text NULL | p. ej. "Más vendido" |
| is_featured | bool | destacado en inicio |
| is_published | bool | visible al público |
| sort_order | int | |
| created_at / updated_at | timestamptz | |

### `product_finishes` (acabados disponibles por producto)
| Campo | Tipo | Notas |
| --- | --- | --- |
| product_id | uuid FK → products | PK compuesta |
| finish_id | uuid FK → finishes | PK compuesta |
| price_override | numeric NULL | precio distinto por acabado (opcional) |
| is_available | bool | default `true` |

> Esta tabla es la que permite que **cada mueble tenga solo los colores que sí se pueden hacer**.

### `product_images`
| Campo | Tipo | Notas |
| --- | --- | --- |
| id | uuid PK | |
| product_id | uuid FK → products | |
| storage_path | text | ruta en Storage |
| alt | text | texto alternativo |
| sort_order | int | |

### `site_settings` (registro único)
| Campo | Tipo |
| --- | --- |
| id | int PK (1) |
| business_name | text |
| whatsapp_number | text |
| tagline | text |
| hero_title | text |
| hero_subtitle | text |
| address | text |
| hours | text |
| instagram | text |
| facebook | text |
| updated_at | timestamptz |

## Storage
- Bucket: `productos` (lectura pública, escritura solo admin).
- Rutas sugeridas: `productos/<product_id>/<archivo>.webp`.

## Seguridad (RLS)
- `categories`, `finishes`, `products`, `product_images`: **SELECT público** solo si `is_published = true` / `is_active = true`.
- INSERT / UPDATE / DELETE: solo usuarios autenticados con rol admin.
- `site_settings`: SELECT público; escritura solo admin.

## Rol de administrador
Opción simple: tabla `admins (user_id uuid PK)` y políticas RLS que comprueban pertenencia. El admin se crea manualmente en Supabase.

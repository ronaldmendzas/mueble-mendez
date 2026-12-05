-- Mueblería Méndez — datos semilla
-- Ejecutar después de schema.sql

insert into public.categories (slug, name, tagline, sort_order)
values
  ('roperos', 'Roperos', 'Amplios y a medida', 1),
  ('comodas', 'Cómodas', 'Orden para cada cosa', 2),
  ('peinadores', 'Peinadores', 'Con espejo y estilo', 3),
  ('camas', 'Camas', 'Cabeceras talladas', 4),
  ('veladores', 'Veladores', 'Detalles junto a ti', 5),
  ('vitrinas', 'Vitrinas', 'Para lucir lo tuyo', 6)
on conflict (slug) do update set
  name = excluded.name,
  tagline = excluded.tagline,
  sort_order = excluded.sort_order,
  is_active = true;

insert into public.finishes (slug, name, hex, description, sort_order)
values
  ('blanco', 'Blanco', '#E8DDC7', 'Pino blanco', 1),
  ('natural', 'Natural', '#D6B485', 'Color natural de la madera', 2),
  ('envejecido', 'Envejecido', '#9A7448', 'El acabado principal', 3),
  ('nogal', 'Nogal', '#69432B', 'Tono nogal sobre pino', 4),
  ('roble', 'Roble', '#B07A44', 'Tono roble', 5),
  ('mara', 'Mara', '#7C3A2A', 'Rojizo profundo', 6),
  ('cedro', 'Cedro', '#A5502C', 'Rojizo cálido', 7),
  ('cafe', 'Café', '#5B3A25', 'Oscuro y sobrio', 8),
  ('negro', 'Negro', '#2A241F', 'Contraste intenso', 9),
  ('rojo', 'Rojo', '#8E3B2E', 'Color intenso', 10)
on conflict (slug) do update set
  name = excluded.name,
  hex = excluded.hex,
  description = excluded.description,
  sort_order = excluded.sort_order,
  is_active = true;

insert into public.site_settings (
  id, business_name, whatsapp_number, tagline, hero_title, hero_subtitle,
  address, hours, instagram, facebook
)
values (
  1, 'Mueblería Méndez', '59170000000', 'Muebles de pino con alma rústica',
  'Muebles de pino', 'Hechos a mano y a tu medida.', 'Bolivia',
  'Lun a Sáb · 9:00 a 19:00', '', ''
)
on conflict (id) do update set
  business_name = excluded.business_name,
  whatsapp_number = excluded.whatsapp_number,
  tagline = excluded.tagline,
  hero_title = excluded.hero_title,
  hero_subtitle = excluded.hero_subtitle,
  address = excluded.address,
  hours = excluded.hours,
  instagram = excluded.instagram,
  facebook = excluded.facebook;

insert into public.products (
  slug, name, category_id, tagline, description,
  alto_cm, ancho_cm, profundidad_cm, price, badge,
  is_featured, is_published, sort_order
)
values
  (
    'ropero-aurora', 'Ropero Aurora',
    (select id from public.categories where slug = 'roperos'),
    '3 cuerpos, puertas corredizas',
    'Ropero amplio de tres cuerpos con puertas corredizas y división interna. Fabricado en pino macizo.',
    200, 180, 60, 4200, 'Más vendido', true, true, 1
  ),
  (
    'ropero-clasico', 'Ropero Clásico',
    (select id from public.categories where slug = 'roperos'),
    '2 cuerpos con cajones',
    'Ropero de dos cuerpos con cajones inferiores y barral superior. Acabado rústico sobre pino.',
    190, 140, 55, null, null, true, true, 2
  ),
  (
    'comoda-verona', 'Cómoda Verona',
    (select id from public.categories where slug = 'comodas'),
    '6 cajones',
    'Cómoda de seis cajones con tiradores de madera. Ideal para dormitorios amplios.',
    90, 120, 45, 1850, null, true, true, 3
  ),
  (
    'peinador-luna', 'Peinador Luna',
    (select id from public.categories where slug = 'peinadores'),
    'Con espejo',
    'Peinador con espejo central y cajones laterales. Una pieza cálida para el dormitorio.',
    180, 110, 45, 2200, null, false, true, 4
  ),
  (
    'cama-pinar', 'Cama Pinar',
    (select id from public.categories where slug = 'camas'),
    '2 plazas, cabecera tallada',
    'Cama de dos plazas con cabecera tallada en pino. Base sólida y acabado a elección.',
    100, 160, 200, 3500, 'Destacado', true, true, 5
  ),
  (
    'velador-nube', 'Velador Nube',
    (select id from public.categories where slug = 'veladores'),
    '2 cajones',
    'Velador compacto de dos cajones. Perfecto para acompañar la cama con el mismo acabado.',
    55, 45, 40, 650, null, false, true, 6
  ),
  (
    'vitrina-bosque', 'Vitrina Bosque',
    (select id from public.categories where slug = 'vitrinas'),
    '2 puertas de vidrio',
    'Vitrina con puertas de vidrio y repisas internas. Muestra lo que más quieres.',
    190, 90, 45, null, null, false, true, 7
  ),
  (
    'comoda-infantil', 'Cómoda Infantil',
    (select id from public.categories where slug = 'comodas'),
    '5 cajones',
    'Cómoda de cinco cajones, proporciones compactas y acabado suave para cuartos infantiles.',
    85, 100, 45, 1600, null, false, true, 8
  )
on conflict (slug) do update set
  name = excluded.name,
  category_id = excluded.category_id,
  tagline = excluded.tagline,
  description = excluded.description,
  alto_cm = excluded.alto_cm,
  ancho_cm = excluded.ancho_cm,
  profundidad_cm = excluded.profundidad_cm,
  price = excluded.price,
  badge = excluded.badge,
  is_featured = excluded.is_featured,
  is_published = excluded.is_published,
  sort_order = excluded.sort_order;

insert into public.product_finishes (product_id, finish_id)
select p.id, f.id
from (values
  ('ropero-aurora', 'envejecido'),
  ('ropero-aurora', 'nogal'),
  ('ropero-aurora', 'cafe'),
  ('ropero-aurora', 'blanco'),
  ('ropero-clasico', 'natural'),
  ('ropero-clasico', 'envejecido'),
  ('ropero-clasico', 'roble'),
  ('comoda-verona', 'envejecido'),
  ('comoda-verona', 'nogal'),
  ('comoda-verona', 'blanco'),
  ('peinador-luna', 'natural'),
  ('peinador-luna', 'envejecido'),
  ('peinador-luna', 'roble'),
  ('cama-pinar', 'envejecido'),
  ('cama-pinar', 'nogal'),
  ('cama-pinar', 'cafe'),
  ('velador-nube', 'blanco'),
  ('velador-nube', 'natural'),
  ('velador-nube', 'envejecido'),
  ('vitrina-bosque', 'natural'),
  ('vitrina-bosque', 'envejecido'),
  ('vitrina-bosque', 'nogal'),
  ('comoda-infantil', 'blanco'),
  ('comoda-infantil', 'natural'),
  ('comoda-infantil', 'roble')
) as m(product_slug, finish_slug)
join public.products p on p.slug = m.product_slug
join public.finishes f on f.slug = m.finish_slug
on conflict (product_id, finish_id) do nothing;

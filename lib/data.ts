export type Category = {
  slug: string;
  name: string;
  tagline: string;
  sortOrder: number;
};

export type Finish = {
  slug: string;
  name: string;
  hex: string;
  description: string;
  sortOrder: number;
};

export type Dimensions = {
  alto: number;
  ancho: number;
  profundidad: number;
};

export type ProductImage = {
  url: string;
  alt: string;
};

export type Product = {
  slug: string;
  name: string;
  categorySlug: string;
  tagline: string;
  description: string;
  dimensions: Dimensions;
  price?: number;
  currency: "BOB";
  badge?: string;
  isFeatured: boolean;
  isPublished: boolean;
  finishes: string[];
  finishSwatches?: { slug: string; name: string; hex: string }[];
  images?: ProductImage[];
  sortOrder: number;
};

export const categories: Category[] = [
  { slug: "roperos", name: "Roperos", tagline: "Amplios y a medida", sortOrder: 1 },
  { slug: "comodas", name: "Cómodas", tagline: "Orden para cada cosa", sortOrder: 2 },
  { slug: "peinadores", name: "Peinadores", tagline: "Con espejo y estilo", sortOrder: 3 },
  { slug: "camas", name: "Camas", tagline: "Cabeceras talladas", sortOrder: 4 },
  { slug: "veladores", name: "Veladores", tagline: "Detalles junto a ti", sortOrder: 5 },
  { slug: "vitrinas", name: "Vitrinas", tagline: "Para lucir lo tuyo", sortOrder: 6 },
];

export const finishes: Finish[] = [
  { slug: "blanco", name: "Blanco", hex: "#E8DDC7", description: "Pino blanco", sortOrder: 1 },
  { slug: "natural", name: "Natural", hex: "#D6B485", description: "Color natural de la madera", sortOrder: 2 },
  { slug: "envejecido", name: "Envejecido", hex: "#9A7448", description: "El acabado principal", sortOrder: 3 },
  { slug: "nogal", name: "Nogal", hex: "#69432B", description: "Tono nogal sobre pino", sortOrder: 4 },
  { slug: "roble", name: "Roble", hex: "#B07A44", description: "Tono roble", sortOrder: 5 },
  { slug: "mara", name: "Mara", hex: "#7C3A2A", description: "Rojizo profundo", sortOrder: 6 },
  { slug: "cedro", name: "Cedro", hex: "#A5502C", description: "Rojizo cálido", sortOrder: 7 },
  { slug: "cafe", name: "Café", hex: "#5B3A25", description: "Oscuro y sobrio", sortOrder: 8 },
  { slug: "negro", name: "Negro", hex: "#2A241F", description: "Contraste intenso", sortOrder: 9 },
  { slug: "rojo", name: "Rojo", hex: "#8E3B2E", description: "Color intenso", sortOrder: 10 },
];

export const products: Product[] = [
  {
    slug: "ropero-aurora",
    name: "Ropero Aurora",
    categorySlug: "roperos",
    tagline: "3 cuerpos, puertas corredizas",
    description:
      "Ropero amplio de tres cuerpos con puertas corredizas y división interna. Fabricado en pino macizo.",
    dimensions: { alto: 200, ancho: 180, profundidad: 60 },
    price: 4200,
    currency: "BOB",
    badge: "Más vendido",
    isFeatured: true,
    isPublished: true,
    finishes: ["envejecido", "nogal", "cafe", "blanco"],
    sortOrder: 1,
  },
  {
    slug: "ropero-clasico",
    name: "Ropero Clásico",
    categorySlug: "roperos",
    tagline: "2 cuerpos con cajones",
    description:
      "Ropero de dos cuerpos con cajones inferiores y barral superior. Acabado rústico sobre pino.",
    dimensions: { alto: 190, ancho: 140, profundidad: 55 },
    currency: "BOB",
    isFeatured: true,
    isPublished: true,
    finishes: ["natural", "envejecido", "roble"],
    sortOrder: 2,
  },
  {
    slug: "comoda-verona",
    name: "Cómoda Verona",
    categorySlug: "comodas",
    tagline: "6 cajones",
    description:
      "Cómoda de seis cajones con tiradores de madera. Ideal para dormitorios amplios.",
    dimensions: { alto: 90, ancho: 120, profundidad: 45 },
    price: 1850,
    currency: "BOB",
    isFeatured: true,
    isPublished: true,
    finishes: ["envejecido", "nogal", "blanco"],
    sortOrder: 3,
  },
  {
    slug: "peinador-luna",
    name: "Peinador Luna",
    categorySlug: "peinadores",
    tagline: "Con espejo",
    description:
      "Peinador con espejo central y cajones laterales. Una pieza cálida para el dormitorio.",
    dimensions: { alto: 180, ancho: 110, profundidad: 45 },
    price: 2200,
    currency: "BOB",
    isFeatured: false,
    isPublished: true,
    finishes: ["natural", "envejecido", "roble"],
    sortOrder: 4,
  },
  {
    slug: "cama-pinar",
    name: "Cama Pinar",
    categorySlug: "camas",
    tagline: "2 plazas, cabecera tallada",
    description:
      "Cama de dos plazas con cabecera tallada en pino. Base sólida y acabado a elección.",
    dimensions: { alto: 100, ancho: 160, profundidad: 200 },
    price: 3500,
    currency: "BOB",
    badge: "Destacado",
    isFeatured: true,
    isPublished: true,
    finishes: ["envejecido", "nogal", "cafe"],
    sortOrder: 5,
  },
  {
    slug: "velador-nube",
    name: "Velador Nube",
    categorySlug: "veladores",
    tagline: "2 cajones",
    description:
      "Velador compacto de dos cajones. Perfecto para acompañar la cama con el mismo acabado.",
    dimensions: { alto: 55, ancho: 45, profundidad: 40 },
    price: 650,
    currency: "BOB",
    isFeatured: false,
    isPublished: true,
    finishes: ["blanco", "natural", "envejecido"],
    sortOrder: 6,
  },
  {
    slug: "vitrina-bosque",
    name: "Vitrina Bosque",
    categorySlug: "vitrinas",
    tagline: "2 puertas de vidrio",
    description:
      "Vitrina con puertas de vidrio y repisas internas. Muestra lo que más quieres.",
    dimensions: { alto: 190, ancho: 90, profundidad: 45 },
    currency: "BOB",
    isFeatured: false,
    isPublished: true,
    finishes: ["natural", "envejecido", "nogal"],
    sortOrder: 7,
  },
  {
    slug: "comoda-infantil",
    name: "Cómoda Infantil",
    categorySlug: "comodas",
    tagline: "5 cajones",
    description:
      "Cómoda de cinco cajones, proporciones compactas y acabado suave para cuartos infantiles.",
    dimensions: { alto: 85, ancho: 100, profundidad: 45 },
    price: 1600,
    currency: "BOB",
    isFeatured: false,
    isPublished: true,
    finishes: ["blanco", "natural", "roble"],
    sortOrder: 8,
  },
];

export function getCategory(slug: string): Category | undefined {
  return categories.find((category) => category.slug === slug);
}

export function getFinish(slug: string): Finish | undefined {
  return finishes.find((finish) => finish.slug === slug);
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find(
    (product) => product.slug === slug && product.isPublished,
  );
}

export function getFeaturedProducts(): Product[] {
  return products
    .filter((product) => product.isFeatured && product.isPublished)
    .sort((a, b) => a.sortOrder - b.sortOrder);
}

export function getProductsByCategory(categorySlug: string): Product[] {
  return products
    .filter(
      (product) => product.isPublished && product.categorySlug === categorySlug,
    )
    .sort((a, b) => a.sortOrder - b.sortOrder);
}

export function formatDimensions(dimensions: Dimensions): string {
  return `${dimensions.alto} × ${dimensions.ancho} × ${dimensions.profundidad} cm`;
}

export function formatPrice(price?: number): string {
  if (price === undefined) return "Consultar precio";
  return `Bs ${price.toLocaleString("es-BO")}`;
}

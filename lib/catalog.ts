import { supabase } from "./supabase";
import {
  categories as fallbackCategories,
  finishes as fallbackFinishes,
  products as fallbackProducts,
  type Category,
  type Finish,
  type Product,
} from "./data";
import { site } from "./site";

type CategoryRow = {
  slug: string;
  name: string;
  tagline: string | null;
  sort_order: number;
  is_active: boolean;
};

type FinishRow = {
  slug: string;
  name: string;
  hex: string;
  description: string | null;
  sort_order: number;
  is_active: boolean;
};

type ProductRow = {
  slug: string;
  name: string;
  tagline: string | null;
  description: string | null;
  alto_cm: number | null;
  ancho_cm: number | null;
  profundidad_cm: number | null;
  price: number | null;
  badge: string | null;
  is_featured: boolean;
  is_published: boolean;
  sort_order: number;
  categories: { slug: string; name: string } | null;
  product_finishes:
    | {
        is_available: boolean;
        finishes: { slug: string; name: string; hex: string } | null;
      }[]
    | null;
  product_images:
    | { storage_path: string; alt: string | null; sort_order: number }[]
    | null;
};

export type SiteSettings = {
  businessName: string;
  whatsappNumber: string;
  tagline: string;
  heroTitle: string;
  heroSubtitle: string;
  address: string;
  hours: string;
  instagram: string;
  facebook: string;
};

function mapCategory(row: CategoryRow): Category {
  return {
    slug: row.slug,
    name: row.name,
    tagline: row.tagline ?? "",
    sortOrder: row.sort_order,
  };
}

function mapFinish(row: FinishRow): Finish {
  return {
    slug: row.slug,
    name: row.name,
    hex: row.hex,
    description: row.description ?? "",
    sortOrder: row.sort_order,
  };
}

function imageUrl(path: string): string {
  if (path.startsWith("http")) return path;
  return supabase.storage.from("productos").getPublicUrl(path).data.publicUrl;
}

function mapProduct(row: ProductRow): Product {
  const available = (row.product_finishes ?? []).filter(
    (item) => item.is_available && item.finishes,
  );
  const finishes = available.map((item) => item.finishes!.slug);
  const finishSwatches = available.map((item) => ({
    slug: item.finishes!.slug,
    name: item.finishes!.name,
    hex: item.finishes!.hex,
  }));
  const images = (row.product_images ?? [])
    .slice()
    .sort((a, b) => a.sort_order - b.sort_order)
    .map((image) => ({
      url: imageUrl(image.storage_path),
      alt: image.alt ?? row.name,
    }));

  return {
    slug: row.slug,
    name: row.name,
    categorySlug: row.categories?.slug ?? "",
    tagline: row.tagline ?? "",
    description: row.description ?? "",
    dimensions: {
      alto: Number(row.alto_cm ?? 0),
      ancho: Number(row.ancho_cm ?? 0),
      profundidad: Number(row.profundidad_cm ?? 0),
    },
    price: row.price === null ? undefined : Number(row.price),
    currency: "BOB",
    badge: row.badge ?? undefined,
    isFeatured: row.is_featured,
    isPublished: row.is_published,
    finishes,
    finishSwatches,
    images,
    sortOrder: row.sort_order,
  };
}

const productSelect =
  "slug,name,tagline,description,alto_cm,ancho_cm,profundidad_cm,price,badge,is_featured,is_published,sort_order,categories(slug,name),product_finishes(is_available,finishes(slug,name,hex)),product_images(storage_path,alt,sort_order)";

export async function getCategories(): Promise<Category[]> {
  const { data, error } = await supabase
    .from("categories")
    .select("slug,name,tagline,sort_order,is_active")
    .eq("is_active", true)
    .order("sort_order");

  if (error || !data) return fallbackCategories;
  return (data as CategoryRow[]).map(mapCategory);
}

export async function getFinishes(): Promise<Finish[]> {
  const { data, error } = await supabase
    .from("finishes")
    .select("slug,name,hex,description,sort_order,is_active")
    .eq("is_active", true)
    .order("sort_order");

  if (error || !data) return fallbackFinishes;
  return (data as FinishRow[]).map(mapFinish);
}

export async function getProducts(): Promise<Product[]> {
  const { data, error } = await supabase
    .from("products")
    .select(productSelect)
    .eq("is_published", true)
    .order("sort_order");

  if (error || !data) return fallbackProducts;
  return (data as unknown as ProductRow[]).map(mapProduct);
}

export async function getProductBySlug(
  slug: string,
): Promise<Product | undefined> {
  const { data, error } = await supabase
    .from("products")
    .select(productSelect)
    .eq("slug", slug)
    .eq("is_published", true)
    .maybeSingle();

  if (error || !data) {
    return fallbackProducts.find(
      (product) => product.slug === slug && product.isPublished,
    );
  }

  return mapProduct(data as unknown as ProductRow);
}

export async function getSiteSettings(): Promise<SiteSettings> {
  const { data, error } = await supabase
    .from("site_settings")
    .select("*")
    .eq("id", 1)
    .maybeSingle();

  if (error || !data) {
    return {
      businessName: site.name,
      whatsappNumber: site.whatsapp,
      tagline: site.tagline,
      heroTitle: "Muebles de pino",
      heroSubtitle: "Hechos a mano y a tu medida.",
      address: site.address,
      hours: site.hours,
      instagram: site.instagram,
      facebook: site.facebook,
    };
  }

  const row = data as Record<string, string | null>;
  return {
    businessName: row.business_name ?? site.name,
    whatsappNumber: row.whatsapp_number ?? site.whatsapp,
    tagline: row.tagline ?? site.tagline,
    heroTitle: row.hero_title ?? "Muebles de pino",
    heroSubtitle: row.hero_subtitle ?? "Hechos a mano y a tu medida.",
    address: row.address ?? site.address,
    hours: row.hours ?? site.hours,
    instagram: row.instagram ?? site.instagram,
    facebook: row.facebook ?? site.facebook,
  };
}

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductCard } from "@/components/ProductCard";
import { ProductShowcase } from "@/components/ProductShowcase";
import { formatPrice, type Finish } from "@/lib/data";
import {
  getCategories,
  getFinishes,
  getProductBySlug,
  getProducts,
  getSiteSettings,
} from "@/lib/catalog";

type ProductPageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) {
    return { title: "Mueble no encontrado" };
  }
  return {
    title: product.name,
    description: product.description,
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) {
    notFound();
  }

  const [categories, finishes, allProducts, settings] = await Promise.all([
    getCategories(),
    getFinishes(),
    getProducts(),
    getSiteSettings(),
  ]);

  const category = categories.find(
    (item) => item.slug === product.categorySlug,
  );
  const availableFinishes = product.finishes
    .map((finishSlug) =>
      finishes.find((finish) => finish.slug === finishSlug),
    )
    .filter((finish): finish is Finish => finish !== undefined);
  const related = allProducts
    .filter(
      (item) =>
        item.categorySlug === product.categorySlug &&
        item.slug !== product.slug,
    )
    .slice(0, 3);

  return (
    <section className="mx-auto max-w-6xl px-6 pt-12 sm:px-10">
      <Link
        href="/catalogo"
        className="text-[0.62rem] uppercase tracking-[0.24em] text-espresso/45 transition-colors hover:text-espresso"
      >
        ← Catálogo
      </Link>

      <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:gap-14">
        <ProductShowcase
          product={product}
          finishes={availableFinishes}
          whatsapp={settings.whatsappNumber}
        />

        <div className="lg:pt-2">
          <p className="text-[0.6rem] uppercase tracking-[0.3em] text-espresso/45">
            {category?.name}
          </p>
          <h1 className="mt-3 font-display text-4xl uppercase tracking-[0.02em] text-espresso sm:text-5xl">
            {product.name}
          </h1>
          <p className="mt-3 text-base text-espresso/60">{product.tagline}</p>
          <p className="mt-6 max-w-md text-sm leading-relaxed text-espresso/65">
            {product.description}
          </p>

          <div className="mt-8 grid grid-cols-3 gap-3 border-y border-espresso/15 py-5">
            <div>
              <p className="text-[0.54rem] uppercase tracking-[0.24em] text-espresso/40">
                Alto
              </p>
              <p className="mt-1 text-sm text-espresso">
                {product.dimensions.alto} cm
              </p>
            </div>
            <div>
              <p className="text-[0.54rem] uppercase tracking-[0.24em] text-espresso/40">
                Ancho
              </p>
              <p className="mt-1 text-sm text-espresso">
                {product.dimensions.ancho} cm
              </p>
            </div>
            <div>
              <p className="text-[0.54rem] uppercase tracking-[0.24em] text-espresso/40">
                Profundidad
              </p>
              <p className="mt-1 text-sm text-espresso">
                {product.dimensions.profundidad} cm
              </p>
            </div>
          </div>

          <div className="mt-6 flex items-baseline justify-between gap-4">
            <span className="text-[0.54rem] uppercase tracking-[0.24em] text-espresso/40">
              Precio
            </span>
            <span className="font-display text-2xl text-espresso">
              {formatPrice(product.price)}
            </span>
          </div>

          <p className="mt-6 text-xs leading-relaxed text-espresso/45">
            Hecho a mano en pino. Las medidas y el acabado se pueden ajustar a
            tu espacio.
          </p>
        </div>
      </div>

      {related.length > 0 && (
        <div className="mt-20">
          <div className="flex flex-wrap items-end justify-between gap-3 border-b border-espresso/15 pb-4">
            <h2 className="font-display text-2xl uppercase tracking-[0.04em] text-espresso">
              También te puede gustar
            </h2>
            <Link
              href={`/catalogo?categoria=${product.categorySlug}`}
              className="text-[0.62rem] uppercase tracking-[0.22em] text-espresso/45 transition-colors hover:text-espresso"
            >
              Ver más →
            </Link>
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <ProductCard key={item.slug} product={item} />
            ))}
          </div>
        </div>
      )}

      <div className="h-20" />
    </section>
  );
}

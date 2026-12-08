import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { FurnitureArt } from "@/components/FurnitureArt";
import { ProductCard } from "@/components/ProductCard";
import {
  getCategories,
  getFinishes,
  getProducts,
  getSiteSettings,
} from "@/lib/catalog";
import { waLink, waMessages } from "@/lib/site";

export const dynamic = "force-dynamic";

const eyebrow = "text-[0.6rem] uppercase tracking-[0.4em] text-espresso/50";
const sectionTitle =
  "mt-2 font-display text-3xl uppercase tracking-[0.04em] text-espresso sm:text-4xl";
const sectionLink =
  "text-[0.62rem] uppercase tracking-[0.22em] text-espresso/45 transition-colors hover:text-espresso";

export default async function HomePage() {
  const [categories, finishes, products, settings] = await Promise.all([
    getCategories(),
    getFinishes(),
    getProducts(),
    getSiteSettings(),
  ]);
  const featured = products
    .filter((product) => product.isFeatured)
    .slice(0, 4);

  return (
    <div>
      <section className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-6xl flex-col justify-center px-6 py-20 sm:px-10">
        <Reveal>
          <p className="text-[0.68rem] uppercase tracking-[0.5em] text-espresso/55">
            Mueblería Méndez
          </p>
          <h1 className="mt-5 font-display text-[4rem] uppercase leading-[0.9] tracking-[0.02em] text-espresso sm:text-[7rem]">
            Catálogo
          </h1>
          <p className="mt-5 max-w-sm text-base leading-relaxed text-espresso/65 sm:text-lg">
            Muebles de pino, hechos a mano.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              href="/catalogo"
              className="rounded-full bg-espresso px-7 py-3.5 text-sm font-medium text-cream transition-transform hover:-translate-y-0.5 active:translate-y-0"
            >
              Ver catálogo
            </Link>
            <a
              href={waLink(waMessages.general, settings.whatsappNumber)}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-espresso/30 px-7 py-3.5 text-sm font-medium text-espresso transition-colors hover:border-espresso"
            >
              WhatsApp
            </a>
          </div>
        </Reveal>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16 sm:px-10">
        <Reveal>
          <div className="flex items-end justify-between gap-4 border-b border-espresso/15 pb-5">
            <div>
              <p className={eyebrow}>Categorías</p>
              <h2 className={sectionTitle}>Explora</h2>
            </div>
            <Link href="/catalogo" className={sectionLink}>
              Ver todo →
            </Link>
          </div>
        </Reveal>

        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3">
          {categories.map((category) => (
            <Reveal key={category.slug} className="h-full">
              <Link
                href={`/catalogo?categoria=${category.slug}`}
                className="group flex h-full flex-col rounded-2xl border border-espresso/10 bg-paper/50 p-5 transition-colors hover:border-espresso/25"
              >
                <div className="flex aspect-[4/3] items-center justify-center text-espresso/55">
                  <FurnitureArt
                    category={category.slug}
                    className="h-24 w-full transition-transform duration-300 group-hover:-translate-y-1 sm:h-28"
                  />
                </div>
                <h3 className="mt-4 font-display text-base uppercase tracking-[0.1em] text-espresso">
                  {category.name}
                </h3>
                <p className="mt-1 text-xs text-espresso/50">{category.tagline}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16 sm:px-10">
        <Reveal>
          <div className="flex items-end justify-between gap-4 border-b border-espresso/15 pb-5">
            <div>
              <p className={eyebrow}>Acabados</p>
              <h2 className={sectionTitle}>Sobre pino</h2>
            </div>
            <Link href="/catalogo" className={sectionLink}>
              Ver catálogo →
            </Link>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className="no-scrollbar -mx-6 mt-8 flex gap-3 overflow-x-auto px-6 pb-2 sm:mx-0 sm:grid sm:grid-cols-5 sm:gap-4 sm:px-0 lg:grid-cols-10">
            {finishes.map((finish) => (
              <Link
                key={finish.slug}
                href={`/catalogo?acabado=${finish.slug}`}
                className="group flex w-20 shrink-0 flex-col gap-2 sm:w-auto"
              >
                <span
                  title={finish.name}
                  className="h-16 w-full rounded-xl border border-espresso/15 transition-transform group-hover:-translate-y-0.5 sm:h-20"
                  style={{ backgroundColor: finish.hex }}
                />
                <span className="text-center text-[0.58rem] uppercase tracking-[0.14em] text-espresso/55">
                  {finish.name}
                </span>
              </Link>
            ))}
          </div>
        </Reveal>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16 sm:px-10">
        <Reveal>
          <div className="flex items-end justify-between gap-4 border-b border-espresso/15 pb-5">
            <div>
              <p className={eyebrow}>Destacados</p>
              <h2 className={sectionTitle}>Favoritos</h2>
            </div>
            <Link href="/catalogo" className={sectionLink}>
              Ver todo →
            </Link>
          </div>
        </Reveal>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((product) => (
            <Reveal key={product.slug} className="h-full">
              <ProductCard product={product} />
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-20 sm:px-10">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-espresso/10 shadow-[0_30px_60px_-40px_rgba(47,33,24,0.8)]">
            <div className="pine-forest-band h-[200px] sm:h-[260px]" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#140d09]/80 via-[#140d09]/35 to-transparent" />
            <div className="absolute inset-y-0 left-0 flex max-w-sm flex-col justify-center p-6 sm:p-10">
              <p className="text-[0.6rem] uppercase tracking-[0.4em] text-cream/70">
                Del bosque
              </p>
              <h2 className="mt-2 font-display text-2xl uppercase tracking-[0.04em] text-cream sm:text-3xl">
                Madera de pino
              </h2>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}

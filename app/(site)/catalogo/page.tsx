import type { Metadata } from "next";
import Link from "next/link";
import { ProductCard } from "@/components/ProductCard";
import { getCategories, getFinishes, getProducts } from "@/lib/catalog";

export const metadata: Metadata = { title: "Catálogo" };
export const dynamic = "force-dynamic";

type SearchParams = {
  categoria?: string | string[];
  acabado?: string | string[];
  q?: string | string[];
};

function first(value: string | string[] | undefined): string {
  return (Array.isArray(value) ? value[0] : value) ?? "";
}

const pillBase =
  "whitespace-nowrap rounded-full border px-4 py-2 text-[0.68rem] uppercase tracking-[0.14em] transition-colors";
const pillActive = "border-espresso bg-espresso text-cream";
const pillIdle =
  "border-espresso/20 text-espresso/60 hover:border-espresso/45 hover:text-espresso";

export default async function CatalogoPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const params = await searchParams;
  const categoria = first(params.categoria);
  const acabado = first(params.acabado);
  const q = first(params.q).trim();

  const [categories, finishes, allProducts] = await Promise.all([
    getCategories(),
    getFinishes(),
    getProducts(),
  ]);

  const activeCategory = categoria
    ? categories.find((category) => category.slug === categoria)
    : undefined;
  const activeFinish = acabado
    ? finishes.find((finish) => finish.slug === acabado)
    : undefined;

  const filtered = allProducts
    .filter((product) => product.isPublished)
    .filter((product) => !categoria || product.categorySlug === categoria)
    .filter((product) => !acabado || product.finishes.includes(acabado))
    .filter((product) => {
      if (!q) return true;
      const haystack = `${product.name} ${product.tagline}`.toLowerCase();
      return haystack.includes(q.toLowerCase());
    })
    .sort((a, b) => a.sortOrder - b.sortOrder);

  function buildHref(overrides: {
    categoria?: string | null;
    acabado?: string | null;
    q?: string | null;
  }): string {
    const params = new URLSearchParams();
    const nextCategory =
      overrides.categoria === undefined ? categoria : overrides.categoria;
    const nextFinish =
      overrides.acabado === undefined ? acabado : overrides.acabado;
    const nextQuery = overrides.q === undefined ? q : overrides.q;

    if (nextCategory) params.set("categoria", nextCategory);
    if (nextFinish) params.set("acabado", nextFinish);
    if (nextQuery) params.set("q", nextQuery);

    const query = params.toString();
    return query ? `/catalogo?${query}` : "/catalogo";
  }

  const hasFilters = Boolean(categoria || acabado || q);

  return (
    <section className="mx-auto max-w-6xl px-6 pt-16 sm:px-10">
      <p className="text-[0.62rem] uppercase tracking-[0.4em] text-espresso/50">
        Catálogo
      </p>
      <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
        <h1 className="font-display text-5xl uppercase tracking-[0.02em] text-espresso sm:text-6xl">
          Muebles
        </h1>
        <p className="text-sm text-espresso/55">
          {filtered.length} {filtered.length === 1 ? "pieza" : "piezas"}
        </p>
      </div>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-espresso/60">
        Todo en pino, con acabados y medidas a tu gusto.
      </p>

      <form
        action="/catalogo"
        method="get"
        className="mt-8 flex items-center gap-2"
      >
        {categoria && <input type="hidden" name="categoria" value={categoria} />}
        {acabado && <input type="hidden" name="acabado" value={acabado} />}
        <input
          type="search"
          name="q"
          defaultValue={q}
          placeholder="Buscar por nombre..."
          className="w-full rounded-full border border-espresso/20 bg-paper/60 px-5 py-3 text-sm text-espresso placeholder:text-espresso/35 focus:border-espresso/50 focus:outline-none"
        />
        <button
          type="submit"
          className="shrink-0 rounded-full bg-espresso px-5 py-3 text-[0.68rem] uppercase tracking-[0.16em] text-cream transition-transform hover:-translate-y-0.5 active:translate-y-0"
        >
          Buscar
        </button>
      </form>

      <div className="mt-6 space-y-4 border-y border-espresso/15 py-5">
        <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-3">
          <span className="shrink-0 text-[0.56rem] uppercase tracking-[0.28em] text-espresso/40 sm:w-16">
            Categoría
          </span>
          <div className="flex flex-wrap gap-2">
            <Link
              href={buildHref({ categoria: null })}
              className={`${pillBase} ${!categoria ? pillActive : pillIdle}`}
            >
              Todas
            </Link>
            {categories.map((category) => (
              <Link
                key={category.slug}
                href={buildHref({
                  categoria: categoria === category.slug ? null : category.slug,
                })}
                className={`${pillBase} ${
                  categoria === category.slug ? pillActive : pillIdle
                }`}
              >
                {category.name}
              </Link>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-x-3">
          <span className="shrink-0 text-[0.56rem] uppercase tracking-[0.28em] text-espresso/40 sm:w-16">
            Acabado
          </span>
          <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
            <Link
              href={buildHref({ acabado: null })}
              className={`${pillBase} ${!acabado ? pillActive : pillIdle}`}
            >
              Todos
            </Link>
            {finishes.map((finish) => (
              <Link
                key={finish.slug}
                href={buildHref({
                  acabado: finish.slug === acabado ? null : finish.slug,
                })}
                className={`${pillBase} ${
                  finish.slug === acabado ? pillActive : pillIdle
                }`}
              >
                <span
                  className="mr-1.5 inline-block h-2 w-2 rounded-full border border-espresso/20 align-middle"
                  style={{ backgroundColor: finish.hex }}
                />
                {finish.name}
              </Link>
            ))}
          </div>
        </div>

        {hasFilters && (
          <div className="flex flex-wrap items-center gap-3 pt-1 text-[0.68rem] text-espresso/50">
            <span>
              Filtros:{" "}
              {[activeCategory?.name, activeFinish?.name, q && `"${q}"`]
                .filter(Boolean)
                .join(" · ")}
            </span>
            <Link
              href="/catalogo"
              className="uppercase tracking-[0.16em] text-espresso underline decoration-espresso/30 underline-offset-4"
            >
              Limpiar
            </Link>
          </div>
        )}
      </div>

      {filtered.length === 0 ? (
        <div className="mt-14 rounded-3xl border border-espresso/15 bg-paper/50 p-10 text-center">
          <p className="font-display text-2xl uppercase tracking-[0.04em] text-espresso">
            Sin resultados
          </p>
          <p className="mt-2 text-sm text-espresso/55">
            No encontramos muebles con esos filtros.
          </p>
          <Link
            href="/catalogo"
            className="mt-6 inline-flex rounded-full bg-espresso px-6 py-3 text-sm text-cream"
          >
            Ver todo el catálogo
          </Link>
        </div>
      ) : (
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      )}

      <div className="h-20" />
    </section>
  );
}

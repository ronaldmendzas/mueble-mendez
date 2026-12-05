import Link from "next/link";
import { FurnitureArt } from "./FurnitureArt";
import {
  formatDimensions,
  formatPrice,
  getCategory,
  getFinish,
  type Product,
} from "@/lib/data";

export function ProductCard({ product }: { product: Product }) {
  const category = getCategory(product.categorySlug);
  const finishDots = product.finishes
    .map((slug) => getFinish(slug))
    .filter((finish) => finish !== undefined)
    .slice(0, 4);

  return (
    <Link
      href={`/producto/${product.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-espresso/10 bg-paper/55 transition-colors hover:border-espresso/25"
    >
      <div className="flex aspect-[5/4] items-center justify-center bg-cream/35 p-6 text-espresso/60">
        <FurnitureArt
          category={product.categorySlug}
          className="h-full w-full transition-transform duration-300 group-hover:-translate-y-1"
        />
      </div>
      <div className="flex flex-1 flex-col p-5">
        {product.badge && (
          <span className="mb-2 text-[0.58rem] uppercase tracking-[0.3em] text-bark/70">
            {product.badge}
          </span>
        )}
        <h3 className="font-display text-lg uppercase tracking-[0.06em] text-espresso">
          {product.name}
        </h3>
        <p className="mt-1 text-[0.62rem] uppercase tracking-[0.22em] text-espresso/45">
          {category?.name}
        </p>
        <p className="mt-3 text-sm text-espresso/60">{product.tagline}</p>
        <p className="mt-1 text-xs text-espresso/45">
          {formatDimensions(product.dimensions)}
        </p>

        <div className="mt-auto flex items-center justify-between pt-5">
          <span className="text-sm font-medium text-espresso">
            {formatPrice(product.price)}
          </span>
          <div className="flex items-center gap-1.5">
            {finishDots.map((finish) => (
              <span
                key={finish.slug}
                title={finish.name}
                aria-label={finish.name}
                className="h-3 w-3 rounded-full border border-espresso/15"
                style={{ backgroundColor: finish.hex }}
              />
            ))}
          </div>
        </div>
      </div>
    </Link>
  );
}

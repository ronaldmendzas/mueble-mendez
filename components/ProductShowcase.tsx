"use client";

import { useState } from "react";
import { FurnitureArt } from "./FurnitureArt";
import { formatDimensions, type Finish, type Product } from "@/lib/data";
import { waLink, waMessages } from "@/lib/site";

function contrastFor(hex: string): string {
  const clean = hex.replace("#", "");
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  const luminance = 0.299 * r + 0.587 * g + 0.114 * b;
  return luminance > 150 ? "#3b2a20" : "#f7efe0";
}

type ProductShowcaseProps = {
  product: Product;
  finishes: Finish[];
  whatsapp: string;
};

export function ProductShowcase({
  product,
  finishes,
  whatsapp,
}: ProductShowcaseProps) {
  const [selected, setSelected] = useState(finishes[0]);
  const [activeImage, setActiveImage] = useState(0);

  const color = selected?.hex ?? "#9A7448";
  const contrast = contrastFor(color);
  const dimensions = formatDimensions(product.dimensions);
  const images = product.images ?? [];
  const image = images[activeImage];

  return (
    <div>
      <div className="overflow-hidden rounded-3xl border border-espresso/10 shadow-[0_30px_60px_-45px_rgba(47,33,24,0.9)]">
        {image ? (
          <div className="relative aspect-[4/3]">
            <img
              src={image.url}
              alt={image.alt}
              className="h-full w-full object-cover"
            />
          </div>
        ) : (
          <div className="relative">
            <div
              className="absolute inset-0 transition-colors duration-300"
              style={{ backgroundColor: color }}
            />
            <div
              className="relative flex aspect-[4/3] items-center justify-center p-10 transition-colors duration-300"
              style={{ color: contrast }}
            >
              <FurnitureArt
                category={product.categorySlug}
                className="h-full w-full"
              />
            </div>
          </div>
        )}
      </div>

      {images.length > 1 && (
        <div className="mt-3 flex gap-2 overflow-x-auto">
          {images.map((item, index) => (
            <button
              key={item.url}
              type="button"
              onClick={() => setActiveImage(index)}
              aria-label={`Foto ${index + 1}`}
              className={`h-16 w-16 shrink-0 overflow-hidden rounded-xl border transition-colors ${
                index === activeImage
                  ? "border-espresso"
                  : "border-espresso/15 hover:border-espresso/40"
              }`}
            >
              <img
                src={item.url}
                alt={item.alt}
                className="h-full w-full object-cover"
              />
            </button>
          ))}
        </div>
      )}

      <div className="mt-5">
        <p className="text-[0.56rem] uppercase tracking-[0.3em] text-espresso/45">
          Acabado
        </p>
        <p className="mt-1 text-sm font-medium text-espresso">
          {selected?.name ?? "Envejecido"}
        </p>
        <div className="mt-3 flex flex-wrap gap-2.5">
          {finishes.map((finish) => {
            const active = finish.slug === selected?.slug;
            return (
              <button
                key={finish.slug}
                type="button"
                onClick={() => setSelected(finish)}
                aria-label={finish.name}
                aria-pressed={active}
                title={finish.name}
                className={`flex h-9 w-9 items-center justify-center rounded-full border transition-transform ${
                  active
                    ? "scale-110 border-espresso"
                    : "border-espresso/20 hover:scale-105"
                }`}
              >
                <span
                  className="h-6 w-6 rounded-full border border-espresso/10"
                  style={{ backgroundColor: finish.hex }}
                />
              </button>
            );
          })}
        </div>
      </div>

      <a
        href={waLink(
          waMessages.product(product.name, selected?.name, dimensions),
          whatsapp,
        )}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-espresso px-7 py-4 text-sm font-medium text-cream transition-transform hover:-translate-y-0.5 active:translate-y-0"
      >
        Me interesa
      </a>
      <p className="mt-3 text-center text-[0.6rem] uppercase tracking-[0.2em] text-espresso/40">
        Consulta por WhatsApp · {dimensions}
      </p>
    </div>
  );
}

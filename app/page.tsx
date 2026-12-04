import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { waLink, waMessages } from "@/lib/site";

const categories = [
  "Roperos",
  "Cómodas",
  "Peinadores",
  "Camas",
  "Veladores",
  "Vitrinas",
];

export default function HomePage() {
  return (
    <div>
      <section className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-6xl flex-col justify-center px-6 py-20 sm:px-10">
        <Reveal>
          <p className="text-[0.68rem] uppercase tracking-[0.5em] text-espresso/55">
            Mueblería artesanal · Pino
          </p>
          <h1 className="mt-6 max-w-4xl font-display text-[3.3rem] leading-[0.94] text-balance text-espresso sm:text-[6rem]">
            Muebles de pino, hechos para durar.
          </h1>
          <p className="mt-7 max-w-lg text-base leading-relaxed text-espresso/70 sm:text-lg">
            Roperos, cómodas, camas y más. Piezas artesanales con acabado
            rústico y medidas a tu espacio.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              href="/catalogo"
              className="rounded-full bg-espresso px-7 py-3.5 text-sm font-semibold text-cream transition-transform hover:-translate-y-0.5 active:translate-y-0"
            >
              Ver catálogo
            </Link>
            <a
              href={waLink(waMessages.general)}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-espresso/30 px-7 py-3.5 text-sm font-medium text-espresso transition-colors hover:border-espresso"
            >
              WhatsApp
            </a>
          </div>
        </Reveal>

        <Reveal delay={150}>
          <div className="mt-16 flex flex-wrap gap-x-8 gap-y-3 border-t border-espresso/15 pt-6 text-[0.62rem] uppercase tracking-[0.3em] text-espresso/55">
            {categories.map((category) => (
              <span key={category}>{category}</span>
            ))}
          </div>
        </Reveal>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-20 sm:px-10">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-espresso/10 shadow-[0_30px_60px_-40px_rgba(47,33,24,0.8)]">
            <div className="pine-forest-band h-[280px] sm:h-[360px]" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#140d09]/85 via-[#140d09]/25 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-9">
              <p className="text-[0.62rem] uppercase tracking-[0.4em] text-cream/70">
                Del bosque
              </p>
              <h2 className="mt-2 max-w-xl font-display text-3xl leading-tight text-cream sm:text-4xl">
                Madera de pino, elegida a mano.
              </h2>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}

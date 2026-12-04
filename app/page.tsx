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
    <section className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-6xl flex-col justify-center px-6 py-20 sm:px-10">
      <Reveal>
        <p className="text-[0.68rem] uppercase tracking-[0.5em] text-cream/45">
          Mueblería artesanal · Pino
        </p>
        <h1 className="mt-6 max-w-4xl font-display text-[3.3rem] leading-[0.94] text-balance text-cream sm:text-[6rem]">
          Muebles de pino, hechos para durar.
        </h1>
        <p className="mt-7 max-w-lg text-base leading-relaxed text-cream/65 sm:text-lg">
          Roperos, cómodas, camas y más. Piezas artesanales con acabado rústico
          y medidas a tu espacio.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <Link
            href="/catalogo"
            className="rounded-full bg-cream px-7 py-3.5 text-sm font-semibold text-espresso transition-transform hover:-translate-y-0.5 active:translate-y-0"
          >
            Ver catálogo
          </Link>
          <a
            href={waLink(waMessages.general)}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-cream/25 px-7 py-3.5 text-sm font-medium text-cream transition-colors hover:border-cream/60"
          >
            WhatsApp
          </a>
        </div>
      </Reveal>

      <Reveal delay={150}>
        <div className="mt-16 flex flex-wrap gap-x-8 gap-y-3 border-t border-cream/10 pt-6 text-[0.62rem] uppercase tracking-[0.3em] text-cream/35">
          {categories.map((category) => (
            <span key={category}>{category}</span>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

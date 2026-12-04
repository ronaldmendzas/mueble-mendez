import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { WhatsAppIcon } from "@/components/icons";
import { waLink, waMessages } from "@/lib/site";

export default function HomePage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-8 sm:py-12">
      <Reveal>
        <div className="wood-surface carved-border relative overflow-hidden rounded-3xl p-6 text-cream shadow-carved sm:p-10">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_0%,rgba(255,255,255,0.25),transparent_55%)]" />
          <div className="relative max-w-2xl">
            <p className="text-[0.7rem] uppercase tracking-[0.4em] text-cream/80">
              Mueblería artesanal
            </p>
            <h1 className="mt-3 font-display text-4xl leading-[1.05] text-balance sm:text-6xl">
              Muebles de pino con alma rústica
            </h1>
            <p className="mt-4 max-w-xl text-sm text-cream/90 sm:text-base">
              Roperos, cómodas, camas y más. Hechos a mano y con acabados a tu
              gusto.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/catalogo"
                className="rounded-full bg-espresso px-6 py-3 text-sm font-semibold text-cream shadow-soft transition-transform hover:-translate-y-0.5 active:translate-y-0"
              >
                Ver catálogo
              </Link>
              <a
                href={waLink(waMessages.general)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-cream/50 bg-cream/10 px-6 py-3 text-sm font-semibold text-cream transition-colors hover:bg-cream/20"
              >
                <WhatsAppIcon className="h-4 w-4" />
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </Reveal>

      <p className="mt-6 text-center text-sm text-bark">
        Catálogo completo en construcción…
      </p>
    </section>
  );
}

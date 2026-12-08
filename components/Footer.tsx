import Link from "next/link";
import { getCategories } from "@/lib/catalog";
import { site, waLink, waMessages } from "@/lib/site";

const eyebrow =
  "text-[0.6rem] uppercase tracking-[0.32em] text-espresso/45";

export async function Footer({ whatsapp }: { whatsapp: string }) {
  const categories = await getCategories();

  return (
    <footer className="mt-20 border-t border-espresso/15 bg-[#f7efe0]/55 pb-28 md:pb-0">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 sm:px-10 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="font-display text-2xl uppercase tracking-[0.14em] text-espresso">
            {site.name}
          </p>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-espresso/55">
            Muebles de pino hechos a mano, con medidas y acabados a tu gusto.
          </p>
        </div>

        <div>
          <p className={eyebrow}>Catálogo</p>
          <ul className="mt-4 space-y-2">
            {categories.map((category) => (
              <li key={category.slug}>
                <Link
                  href={`/catalogo?categoria=${category.slug}`}
                  className="text-sm text-espresso/65 transition-colors hover:text-espresso"
                >
                  {category.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className={eyebrow}>Contacto</p>
          <p className="mt-4 text-sm text-espresso/65">{site.hours}</p>
          <p className="mt-1 text-sm text-espresso/65">{site.city}</p>
          <a
            href={waLink(waMessages.general, whatsapp)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex rounded-full border border-espresso/25 px-5 py-2.5 text-sm text-espresso transition-colors hover:border-espresso"
          >
            Escribir por WhatsApp
          </a>
        </div>
      </div>

      <div className="border-t border-espresso/10 px-6 py-6 text-center text-[0.58rem] uppercase tracking-[0.3em] text-espresso/35">
        © {new Date().getFullYear()} {site.name} · Bolivia
      </div>
    </footer>
  );
}

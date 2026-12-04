import type { Metadata } from "next";

export const metadata: Metadata = { title: "Catálogo" };

export default function CatalogoPage() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24 sm:px-10">
      <p className="text-[0.68rem] uppercase tracking-[0.5em] text-cream/45">
        Catálogo
      </p>
      <h1 className="mt-5 font-display text-5xl text-cream sm:text-6xl">
        Próximamente
      </h1>
      <p className="mt-4 max-w-md text-cream/60">
        Aquí verás todos los muebles disponibles, con sus acabados y medidas.
      </p>
    </section>
  );
}

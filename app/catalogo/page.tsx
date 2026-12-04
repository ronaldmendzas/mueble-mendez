import type { Metadata } from "next";

export const metadata: Metadata = { title: "Catálogo" };

export default function CatalogoPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 text-center">
      <h1 className="font-display text-3xl text-espresso sm:text-4xl">
        Catálogo
      </h1>
      <p className="mt-2 text-bark">
        Pronto verás aquí todos los muebles disponibles.
      </p>
    </section>
  );
}

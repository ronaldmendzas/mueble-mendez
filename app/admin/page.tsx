import type { Metadata } from "next";

export const metadata: Metadata = { title: "Administración" };

export default function AdminPage() {
  return (
    <section className="mx-auto max-w-3xl px-6 py-24 sm:px-10">
      <p className="text-[0.68rem] uppercase tracking-[0.5em] text-cream/45">
        Administración
      </p>
      <h1 className="mt-5 font-display text-5xl text-cream sm:text-6xl">
        Panel
      </h1>
      <p className="mt-4 max-w-md text-cream/60">
        Aquí podrás cargar muebles, medidas y acabados disponibles.
      </p>
    </section>
  );
}

import type { Metadata } from "next";

export const metadata: Metadata = { title: "Administración" };

export default function AdminPage() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-16">
      <h1 className="font-display text-3xl text-espresso sm:text-4xl">
        Panel de administración
      </h1>
      <p className="mt-2 text-bark">
        Aquí podrás cargar muebles, medidas y acabados disponibles.
      </p>
    </section>
  );
}

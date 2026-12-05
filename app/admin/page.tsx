const sections = [
  { title: "Productos", detail: "Cargar muebles, fotos y medidas." },
  { title: "Categorías", detail: "Roperos, camas, cómodas y más." },
  { title: "Acabados", detail: "Tintes disponibles sobre pino." },
  { title: "WhatsApp", detail: "Número y mensajes del sitio." },
];

export default function AdminPage() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
      <p className="text-[0.64rem] uppercase tracking-[0.4em] text-cream/45">
        Administración
      </p>
      <h1 className="mt-4 font-display text-4xl uppercase tracking-[0.02em] sm:text-5xl">
        Catálogo
      </h1>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-cream/55">
        Desde aquí se administra todo lo que se ve en el catálogo.
      </p>

      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        {sections.map((section) => (
          <div
            key={section.title}
            className="rounded-2xl border border-cream/10 bg-cream/[0.03] p-6"
          >
            <h2 className="font-display text-lg uppercase tracking-[0.1em]">
              {section.title}
            </h2>
            <p className="mt-2 text-sm text-cream/50">{section.detail}</p>
            <p className="mt-6 text-[0.6rem] uppercase tracking-[0.3em] text-cream/30">
              Próximamente
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

import Link from "next/link";
import { supabase } from "@/lib/supabase";
import { getAdminClient } from "@/lib/supabase-admin";

const sections = [
  {
    href: "/admin/productos",
    title: "Productos",
    detail: "Muebles, medidas, precio, acabados y fotos.",
  },
  {
    href: "/admin/categorias",
    title: "Categorías",
    detail: "Roperos, camas, cómodas y las que agregues.",
  },
  {
    href: "/admin/acabados",
    title: "Acabados",
    detail: "Tintes disponibles sobre pino.",
  },
  {
    href: "/admin/configuracion",
    title: "Configuración",
    detail: "WhatsApp, horarios y datos del negocio.",
  },
];

async function countRows(table: string): Promise<number> {
  const { count } = await supabase
    .from(table)
    .select("*", { count: "exact", head: true });
  return count ?? 0;
}

export default async function AdminHomePage() {
  const [categories, finishes, products] = await Promise.all([
    countRows("categories"),
    countRows("finishes"),
    countRows("products"),
  ]);
  const canWrite = Boolean(getAdminClient());

  return (
    <section className="mx-auto max-w-6xl px-5 py-10 sm:px-8">
      <p className="text-[0.6rem] uppercase tracking-[0.4em] text-cream/45">
        Panel
      </p>
      <h1 className="mt-3 font-display text-4xl uppercase tracking-[0.02em]">
        Catálogo
      </h1>
      <p className="mt-3 max-w-md text-sm text-cream/55">
        Administra lo que se ve en el catálogo público.
      </p>

      {!canWrite && (
        <div className="mt-6 rounded-2xl border border-amber-300/30 bg-amber-300/10 p-4 text-sm text-amber-100">
          Falta <code>SUPABASE_SECRET_KEY</code> en el servidor. Podrás ver los
          datos, pero no guardar cambios.
        </div>
      )}

      <div className="mt-8 grid grid-cols-3 gap-3">
        <div className="rounded-2xl border border-cream/10 bg-cream/[0.03] p-4">
          <p className="font-display text-3xl">{products}</p>
          <p className="mt-1 text-[0.56rem] uppercase tracking-[0.24em] text-cream/40">
            Productos
          </p>
        </div>
        <div className="rounded-2xl border border-cream/10 bg-cream/[0.03] p-4">
          <p className="font-display text-3xl">{categories}</p>
          <p className="mt-1 text-[0.56rem] uppercase tracking-[0.24em] text-cream/40">
            Categorías
          </p>
        </div>
        <div className="rounded-2xl border border-cream/10 bg-cream/[0.03] p-4">
          <p className="font-display text-3xl">{finishes}</p>
          <p className="mt-1 text-[0.56rem] uppercase tracking-[0.24em] text-cream/40">
            Acabados
          </p>
        </div>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {sections.map((section) => (
          <Link
            key={section.href}
            href={section.href}
            className="rounded-2xl border border-cream/10 bg-cream/[0.03] p-6 transition-colors hover:border-cream/30"
          >
            <h2 className="font-display text-lg uppercase tracking-[0.1em]">
              {section.title}
            </h2>
            <p className="mt-2 text-sm text-cream/50">{section.detail}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}

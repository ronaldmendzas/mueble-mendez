import Link from "next/link";
import { supabase } from "@/lib/supabase";
import { getAdminClient } from "@/lib/supabase-admin";
import { deleteCategory, saveCategory } from "../../actions";

type CategoryRow = {
  id: string;
  name: string;
  slug: string;
  tagline: string | null;
  sort_order: number;
  is_active: boolean;
};

const input =
  "w-full rounded-xl border border-cream/15 bg-cream/5 px-4 py-2.5 text-sm text-cream placeholder:text-cream/30 focus:border-cream/40 focus:outline-none";
const label =
  "text-[0.56rem] uppercase tracking-[0.24em] text-cream/40";
const button =
  "rounded-full bg-cream px-5 py-2.5 text-sm font-medium text-[#1f1712] transition-opacity hover:opacity-90";
const danger =
  "text-[0.6rem] uppercase tracking-[0.2em] text-red-300/80 transition-colors hover:text-red-200";

export default async function AdminCategoriesPage({
  searchParams,
}: {
  searchParams: Promise<{ edit?: string; error?: string; ok?: string }>;
}) {
  const params = await searchParams;
  const client = getAdminClient() ?? supabase;
  const { data } = await client
    .from("categories")
    .select("*")
    .order("sort_order");
  const categories = (data ?? []) as CategoryRow[];
  const editing = params.edit
    ? categories.find((category) => category.id === params.edit)
    : undefined;

  return (
    <section className="mx-auto max-w-6xl px-5 py-10 sm:px-8">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-[0.6rem] uppercase tracking-[0.4em] text-cream/45">
            Categorías
          </p>
          <h1 className="mt-2 font-display text-3xl uppercase tracking-[0.02em]">
            {editing ? "Editar categoría" : "Nueva categoría"}
          </h1>
        </div>
        {editing && (
          <Link
            href="/admin/categorias"
            className="text-[0.62rem] uppercase tracking-[0.2em] text-cream/50 hover:text-cream"
          >
            Cancelar edición
          </Link>
        )}
      </div>

      {params.error && (
        <p className="mt-4 rounded-xl border border-red-300/30 bg-red-300/10 p-3 text-sm text-red-200">
          {params.error}
        </p>
      )}
      {params.ok && (
        <p className="mt-4 rounded-xl border border-emerald-300/30 bg-emerald-300/10 p-3 text-sm text-emerald-200">
          Guardado.
        </p>
      )}

      <form action={saveCategory} className="mt-6 grid gap-4 sm:grid-cols-2">
        {editing && <input type="hidden" name="id" value={editing.id} />}
        <div>
          <label className={label}>Nombre</label>
          <input
            name="name"
            required
            defaultValue={editing?.name ?? ""}
            className={`${input} mt-1`}
          />
        </div>
        <div>
          <label className={label}>Slug</label>
          <input
            name="slug"
            required
            defaultValue={editing?.slug ?? ""}
            placeholder="roperos"
            className={`${input} mt-1`}
          />
        </div>
        <div className="sm:col-span-2">
          <label className={label}>Descripción corta</label>
          <input
            name="tagline"
            defaultValue={editing?.tagline ?? ""}
            className={`${input} mt-1`}
          />
        </div>
        <div>
          <label className={label}>Orden</label>
          <input
            name="sort_order"
            type="number"
            defaultValue={editing?.sort_order ?? 0}
            className={`${input} mt-1`}
          />
        </div>
        <label className="flex items-center gap-2 self-end pb-2 text-sm text-cream/65">
          <input
            type="checkbox"
            name="is_active"
            defaultChecked={editing ? editing.is_active : true}
            className="h-4 w-4 accent-cream"
          />
          Activa
        </label>
        <div className="sm:col-span-2">
          <button type="submit" className={button}>
            {editing ? "Guardar cambios" : "Crear categoría"}
          </button>
        </div>
      </form>

      <div className="mt-12 overflow-x-auto">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead>
            <tr className="border-b border-cream/10 text-[0.56rem] uppercase tracking-[0.24em] text-cream/40">
              <th className="py-2 pr-4 font-normal">Nombre</th>
              <th className="py-2 pr-4 font-normal">Slug</th>
              <th className="py-2 pr-4 font-normal">Orden</th>
              <th className="py-2 pr-4 font-normal">Activa</th>
              <th className="py-2 font-normal">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {categories.map((category) => (
              <tr key={category.id} className="border-b border-cream/5">
                <td className="py-3 pr-4">{category.name}</td>
                <td className="py-3 pr-4 text-cream/50">{category.slug}</td>
                <td className="py-3 pr-4 text-cream/50">
                  {category.sort_order}
                </td>
                <td className="py-3 pr-4 text-cream/50">
                  {category.is_active ? "Sí" : "No"}
                </td>
                <td className="py-3">
                  <div className="flex items-center gap-4">
                    <Link
                      href={`/admin/categorias?edit=${category.id}`}
                      className="text-[0.6rem] uppercase tracking-[0.2em] text-cream/60 hover:text-cream"
                    >
                      Editar
                    </Link>
                    <form action={deleteCategory}>
                      <input type="hidden" name="id" value={category.id} />
                      <button type="submit" className={danger}>
                        Eliminar
                      </button>
                    </form>
                  </div>
                </td>
              </tr>
            ))}
            {categories.length === 0 && (
              <tr>
                <td colSpan={5} className="py-6 text-cream/40">
                  Todavía no hay categorías.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}

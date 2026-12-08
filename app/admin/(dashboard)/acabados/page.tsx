import Link from "next/link";
import { supabase } from "@/lib/supabase";
import { getAdminClient } from "@/lib/supabase-admin";
import { deleteFinish, saveFinish } from "../../actions";

type FinishRow = {
  id: string;
  name: string;
  slug: string;
  hex: string;
  description: string | null;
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

export default async function AdminFinishesPage({
  searchParams,
}: {
  searchParams: Promise<{ edit?: string; error?: string; ok?: string }>;
}) {
  const params = await searchParams;
  const client = getAdminClient() ?? supabase;
  const { data } = await client.from("finishes").select("*").order("sort_order");
  const finishes = (data ?? []) as FinishRow[];
  const editing = params.edit
    ? finishes.find((finish) => finish.id === params.edit)
    : undefined;

  return (
    <section className="mx-auto max-w-6xl px-5 py-10 sm:px-8">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-[0.6rem] uppercase tracking-[0.4em] text-cream/45">
            Acabados
          </p>
          <h1 className="mt-2 font-display text-3xl uppercase tracking-[0.02em]">
            {editing ? "Editar acabado" : "Nuevo acabado"}
          </h1>
        </div>
        {editing && (
          <Link
            href="/admin/acabados"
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

      <form action={saveFinish} className="mt-6 grid gap-4 sm:grid-cols-2">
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
            placeholder="envejecido"
            className={`${input} mt-1`}
          />
        </div>
        <div>
          <label className={label}>Color</label>
          <div className="mt-1 flex items-center gap-3">
            <input
              type="color"
              name="hex"
              defaultValue={editing?.hex ?? "#9A7448"}
              className="h-11 w-16 rounded-xl border border-cream/15 bg-cream/5"
            />
            <span className="text-sm text-cream/50">
              {editing?.hex ?? "Tinte sobre pino"}
            </span>
          </div>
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
        <div className="sm:col-span-2">
          <label className={label}>Descripción</label>
          <input
            name="description"
            defaultValue={editing?.description ?? ""}
            className={`${input} mt-1`}
          />
        </div>
        <label className="flex items-center gap-2 text-sm text-cream/65">
          <input
            type="checkbox"
            name="is_active"
            defaultChecked={editing ? editing.is_active : true}
            className="h-4 w-4 accent-cream"
          />
          Activo
        </label>
        <div className="sm:col-span-2">
          <button type="submit" className={button}>
            {editing ? "Guardar cambios" : "Crear acabado"}
          </button>
        </div>
      </form>

      <div className="mt-12 overflow-x-auto">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead>
            <tr className="border-b border-cream/10 text-[0.56rem] uppercase tracking-[0.24em] text-cream/40">
              <th className="py-2 pr-4 font-normal">Color</th>
              <th className="py-2 pr-4 font-normal">Nombre</th>
              <th className="py-2 pr-4 font-normal">Slug</th>
              <th className="py-2 pr-4 font-normal">Activo</th>
              <th className="py-2 font-normal">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {finishes.map((finish) => (
              <tr key={finish.id} className="border-b border-cream/5">
                <td className="py-3 pr-4">
                  <span
                    className="inline-block h-6 w-6 rounded-full border border-cream/20"
                    style={{ backgroundColor: finish.hex }}
                  />
                </td>
                <td className="py-3 pr-4">{finish.name}</td>
                <td className="py-3 pr-4 text-cream/50">{finish.slug}</td>
                <td className="py-3 pr-4 text-cream/50">
                  {finish.is_active ? "Sí" : "No"}
                </td>
                <td className="py-3">
                  <div className="flex items-center gap-4">
                    <Link
                      href={`/admin/acabados?edit=${finish.id}`}
                      className="text-[0.6rem] uppercase tracking-[0.2em] text-cream/60 hover:text-cream"
                    >
                      Editar
                    </Link>
                    <form action={deleteFinish}>
                      <input type="hidden" name="id" value={finish.id} />
                      <button type="submit" className={danger}>
                        Eliminar
                      </button>
                    </form>
                  </div>
                </td>
              </tr>
            ))}
            {finishes.length === 0 && (
              <tr>
                <td colSpan={5} className="py-6 text-cream/40">
                  Todavía no hay acabados.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}

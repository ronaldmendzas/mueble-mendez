import Link from "next/link";
import { supabase } from "@/lib/supabase";
import { getAdminClient } from "@/lib/supabase-admin";
import {
  deleteProduct,
  deleteProductImage,
  saveProduct,
} from "../../actions";

type CategoryRow = { id: string; name: string };
type FinishRow = { id: string; name: string; hex: string };
type ProductRow = {
  id: string;
  name: string;
  slug: string;
  price: number | null;
  is_published: boolean;
  is_featured: boolean;
  sort_order: number;
  categories: { name: string } | null;
};
type ProductEdit = {
  id: string;
  name: string;
  slug: string;
  category_id: string;
  tagline: string | null;
  description: string | null;
  alto_cm: number | null;
  ancho_cm: number | null;
  profundidad_cm: number | null;
  price: number | null;
  badge: string | null;
  is_featured: boolean;
  is_published: boolean;
  sort_order: number;
  product_finishes: { finish_id: string; is_available: boolean }[];
  product_images: { id: string; storage_path: string; sort_order: number }[];
};

const input =
  "w-full rounded-xl border border-cream/15 bg-cream/5 px-4 py-2.5 text-sm text-cream placeholder:text-cream/30 focus:border-cream/40 focus:outline-none";
const label =
  "text-[0.56rem] uppercase tracking-[0.24em] text-cream/40";
const button =
  "rounded-full bg-cream px-5 py-2.5 text-sm font-medium text-[#1f1712] transition-opacity hover:opacity-90";
const danger =
  "text-[0.6rem] uppercase tracking-[0.2em] text-red-300/80 transition-colors hover:text-red-200";

export default async function AdminProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ edit?: string; error?: string; ok?: string }>;
}) {
  const params = await searchParams;
  const client = getAdminClient() ?? supabase;

  const [{ data: categoryData }, { data: finishData }, { data: productData }] =
    await Promise.all([
      client.from("categories").select("id,name").order("sort_order"),
      client.from("finishes").select("id,name,hex").order("sort_order"),
      client
        .from("products")
        .select("id,name,slug,price,is_published,is_featured,sort_order,categories(name)")
        .order("sort_order"),
    ]);

  const categories = (categoryData ?? []) as CategoryRow[];
  const finishes = (finishData ?? []) as FinishRow[];
  const products = (productData ?? []) as unknown as ProductRow[];

  let editing: ProductEdit | undefined;
  if (params.edit) {
    const { data } = await client
      .from("products")
      .select(
        "id,name,slug,category_id,tagline,description,alto_cm,ancho_cm,profundidad_cm,price,badge,is_featured,is_published,sort_order,product_finishes(finish_id,is_available),product_images(id,storage_path,sort_order)",
      )
      .eq("id", params.edit)
      .maybeSingle();
    editing = (data as unknown as ProductEdit | null) ?? undefined;
  }

  const selectedFinishes = new Set(
    (editing?.product_finishes ?? [])
      .filter((item) => item.is_available)
      .map((item) => item.finish_id),
  );
  const existingImages = (editing?.product_images ?? [])
    .slice()
    .sort((a, b) => a.sort_order - b.sort_order);
  const imageUrl = (path: string) =>
    path.startsWith("http")
      ? path
      : client.storage.from("productos").getPublicUrl(path).data.publicUrl;

  return (
    <section className="mx-auto max-w-6xl px-5 py-10 sm:px-8">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-[0.6rem] uppercase tracking-[0.4em] text-cream/45">
            Productos
          </p>
          <h1 className="mt-2 font-display text-3xl uppercase tracking-[0.02em]">
            {editing ? "Editar producto" : "Nuevo producto"}
          </h1>
        </div>
        {editing && (
          <Link
            href="/admin/productos"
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

      {categories.length === 0 ? (
        <p className="mt-6 text-sm text-cream/55">
          Primero crea una categoría en{" "}
          <Link href="/admin/categorias" className="underline">
            Categorías
          </Link>
          .
        </p>
      ) : (
        <form action={saveProduct} className="mt-6 grid gap-4 sm:grid-cols-2">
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
              placeholder="ropero-aurora"
              className={`${input} mt-1`}
            />
          </div>
          <div>
            <label className={label}>Categoría</label>
            <select
              name="category_id"
              required
              defaultValue={editing?.category_id ?? categories[0]?.id ?? ""}
              className={`${input} mt-1`}
            >
              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className={label}>Etiqueta (opcional)</label>
            <input
              name="badge"
              defaultValue={editing?.badge ?? ""}
              placeholder="Más vendido"
              className={`${input} mt-1`}
            />
          </div>
          <div className="sm:col-span-2">
            <label className={label}>Frase corta</label>
            <input
              name="tagline"
              defaultValue={editing?.tagline ?? ""}
              className={`${input} mt-1`}
            />
          </div>
          <div className="sm:col-span-2">
            <label className={label}>Descripción</label>
            <textarea
              name="description"
              rows={3}
              defaultValue={editing?.description ?? ""}
              className={`${input} mt-1`}
            />
          </div>
          <div className="grid grid-cols-3 gap-3 sm:col-span-2">
            <div>
              <label className={label}>Alto (cm)</label>
              <input
                name="alto_cm"
                type="number"
                step="0.1"
                defaultValue={editing?.alto_cm ?? ""}
                className={`${input} mt-1`}
              />
            </div>
            <div>
              <label className={label}>Ancho (cm)</label>
              <input
                name="ancho_cm"
                type="number"
                step="0.1"
                defaultValue={editing?.ancho_cm ?? ""}
                className={`${input} mt-1`}
              />
            </div>
            <div>
              <label className={label}>Profundidad (cm)</label>
              <input
                name="profundidad_cm"
                type="number"
                step="0.1"
                defaultValue={editing?.profundidad_cm ?? ""}
                className={`${input} mt-1`}
              />
            </div>
          </div>
          <div>
            <label className={label}>Precio BOB (vacío = consultar)</label>
            <input
              name="price"
              type="number"
              step="0.01"
              defaultValue={editing?.price ?? ""}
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
          <div className="flex flex-wrap gap-5 sm:col-span-2">
            <label className="flex items-center gap-2 text-sm text-cream/65">
              <input
                type="checkbox"
                name="is_featured"
                defaultChecked={editing?.is_featured ?? false}
                className="h-4 w-4 accent-cream"
              />
              Destacado
            </label>
            <label className="flex items-center gap-2 text-sm text-cream/65">
              <input
                type="checkbox"
                name="is_published"
                defaultChecked={editing ? editing.is_published : true}
                className="h-4 w-4 accent-cream"
              />
              Publicado
            </label>
          </div>
          <div className="sm:col-span-2">
            <label className={label}>Acabados disponibles</label>
            <div className="mt-2 flex flex-wrap gap-3">
              {finishes.map((finish) => (
                <label
                  key={finish.id}
                  className="flex items-center gap-2 rounded-full border border-cream/15 px-3 py-1.5 text-sm text-cream/65"
                >
                  <input
                    type="checkbox"
                    name="finishes"
                    value={finish.id}
                    defaultChecked={selectedFinishes.has(finish.id)}
                    className="h-4 w-4 accent-cream"
                  />
                  <span
                    className="h-3 w-3 rounded-full border border-cream/20"
                    style={{ backgroundColor: finish.hex }}
                  />
                  {finish.name}
                </label>
              ))}
            </div>
          </div>
          <div className="sm:col-span-2">
            <label className={label}>Fotos</label>
            <input
              type="file"
              name="photos"
              accept="image/*"
              multiple
              className="mt-1 block w-full cursor-pointer rounded-xl border border-cream/15 bg-cream/5 px-4 py-3 text-sm text-cream/70 file:mr-3 file:rounded-full file:border-0 file:bg-cream file:px-4 file:py-2 file:text-sm file:font-medium file:text-[#1f1712]"
            />
            <p className="mt-1 text-xs text-cream/35">
              Puedes elegir varias fotos desde la galería o la cámara. Máximo
              10 MB por foto.
            </p>
          </div>
          <div className="sm:col-span-2">
            <button type="submit" className={button}>
              {editing ? "Guardar cambios" : "Crear producto"}
            </button>
          </div>
        </form>
      )}

      {editing && existingImages.length > 0 && (
        <div className="mt-8">
          <p className={label}>Fotos actuales</p>
          <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {existingImages.map((image) => (
              <div
                key={image.id}
                className="overflow-hidden rounded-xl border border-cream/10 bg-cream/[0.03]"
              >
                <img
                  src={imageUrl(image.storage_path)}
                  alt=""
                  className="aspect-square w-full object-cover"
                />
                <form action={deleteProductImage} className="p-2">
                  <input type="hidden" name="id" value={image.id} />
                  <input type="hidden" name="product_id" value={editing.id} />
                  <input
                    type="hidden"
                    name="storage_path"
                    value={image.storage_path}
                  />
                  <button
                    type="submit"
                    className="w-full text-[0.6rem] uppercase tracking-[0.2em] text-red-300/80 transition-colors hover:text-red-200"
                  >
                    Eliminar foto
                  </button>
                </form>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="mt-12 overflow-x-auto">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead>
            <tr className="border-b border-cream/10 text-[0.56rem] uppercase tracking-[0.24em] text-cream/40">
              <th className="py-2 pr-4 font-normal">Nombre</th>
              <th className="py-2 pr-4 font-normal">Categoría</th>
              <th className="py-2 pr-4 font-normal">Precio</th>
              <th className="py-2 pr-4 font-normal">Destacado</th>
              <th className="py-2 pr-4 font-normal">Publicado</th>
              <th className="py-2 font-normal">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product.id} className="border-b border-cream/5">
                <td className="py-3 pr-4">{product.name}</td>
                <td className="py-3 pr-4 text-cream/50">
                  {product.categories?.name ?? "—"}
                </td>
                <td className="py-3 pr-4 text-cream/50">
                  {product.price === null
                    ? "Consultar"
                    : `Bs ${product.price}`}
                </td>
                <td className="py-3 pr-4 text-cream/50">
                  {product.is_featured ? "Sí" : "No"}
                </td>
                <td className="py-3 pr-4 text-cream/50">
                  {product.is_published ? "Sí" : "No"}
                </td>
                <td className="py-3">
                  <div className="flex items-center gap-4">
                    <Link
                      href={`/admin/productos?edit=${product.id}`}
                      className="text-[0.6rem] uppercase tracking-[0.2em] text-cream/60 hover:text-cream"
                    >
                      Editar
                    </Link>
                    <form action={deleteProduct}>
                      <input type="hidden" name="id" value={product.id} />
                      <button type="submit" className={danger}>
                        Eliminar
                      </button>
                    </form>
                  </div>
                </td>
              </tr>
            ))}
            {products.length === 0 && (
              <tr>
                <td colSpan={6} className="py-6 text-cream/40">
                  Todavía no hay productos.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}

"use server";

import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { ADMIN_COOKIE, createSessionToken, isAdmin } from "@/lib/auth";
import { getAdminClient } from "@/lib/supabase-admin";

function str(formData: FormData, key: string): string {
  return String(formData.get(key) ?? "").trim();
}

function optional(formData: FormData, key: string): string | null {
  const value = str(formData, key);
  return value.length > 0 ? value : null;
}

function num(formData: FormData, key: string): number | null {
  const value = str(formData, key);
  if (!value) return null;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
}

function bool(formData: FormData, key: string): boolean {
  return formData.get(key) === "on" || formData.get(key) === "true";
}

function imageExtension(name: string, type: string): string {
  const fromName = name.split(".").pop()?.toLowerCase() ?? "";
  if (fromName && fromName.length <= 5) return fromName;
  if (type === "image/png") return "png";
  if (type === "image/webp") return "webp";
  if (type === "image/gif") return "gif";
  if (type === "image/avif") return "avif";
  if (type === "image/heic" || type === "image/heif") return "heic";
  return "jpg";
}

const allowedImageExtensions = [
  "jpg",
  "jpeg",
  "png",
  "webp",
  "gif",
  "avif",
  "heic",
  "heif",
];

function fail(path: string, message: string): never {
  redirect(`${path}?error=${encodeURIComponent(message)}`);
}

async function requireAdmin(): Promise<void> {
  if (!(await isAdmin())) {
    redirect("/admin/login");
  }
}

function adminClientOrRedirect(path: string) {
  const client = getAdminClient();
  if (!client) {
    fail(path, "Falta SUPABASE_SECRET_KEY en el servidor");
  }
  return client;
}

export async function loginAction(formData: FormData) {
  const password = str(formData, "password");
  const expected = process.env.ADMIN_PASSWORD ?? "";

  if (!expected || password !== expected) {
    redirect("/admin/login?error=1");
  }

  const store = await cookies();
  store.set(ADMIN_COOKIE, await createSessionToken(), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/admin",
    maxAge: 60 * 60 * 24 * 7,
  });
  redirect("/admin");
}

export async function logoutAction() {
  const store = await cookies();
  store.set(ADMIN_COOKIE, "", { path: "/admin", maxAge: 0 });
  redirect("/admin/login");
}

export async function saveCategory(formData: FormData) {
  await requireAdmin();
  const client = adminClientOrRedirect("/admin/categorias");
  const id = str(formData, "id");
  const name = str(formData, "name");
  const slug = str(formData, "slug");

  if (!name || !slug) fail("/admin/categorias", "Nombre y slug son obligatorios");

  const payload = {
    name,
    slug,
    tagline: optional(formData, "tagline"),
    sort_order: num(formData, "sort_order") ?? 0,
    is_active: bool(formData, "is_active"),
  };

  const { error } = id
    ? await client.from("categories").update(payload).eq("id", id)
    : await client.from("categories").insert(payload);

  if (error) fail("/admin/categorias", error.message);

  revalidatePath("/admin/categorias");
  revalidatePath("/");
  redirect("/admin/categorias?ok=1");
}

export async function deleteCategory(formData: FormData) {
  await requireAdmin();
  const client = adminClientOrRedirect("/admin/categorias");
  const id = str(formData, "id");
  if (!id) fail("/admin/categorias", "Categoría inválida");

  const { error } = await client.from("categories").delete().eq("id", id);
  if (error) fail("/admin/categorias", error.message);

  revalidatePath("/admin/categorias");
  revalidatePath("/");
  redirect("/admin/categorias?ok=1");
}

export async function saveFinish(formData: FormData) {
  await requireAdmin();
  const client = adminClientOrRedirect("/admin/acabados");
  const id = str(formData, "id");
  const name = str(formData, "name");
  const slug = str(formData, "slug");
  const hex = str(formData, "hex");

  if (!name || !slug || !hex) {
    fail("/admin/acabados", "Nombre, slug y color son obligatorios");
  }

  const payload = {
    name,
    slug,
    hex,
    description: optional(formData, "description"),
    sort_order: num(formData, "sort_order") ?? 0,
    is_active: bool(formData, "is_active"),
  };

  const { error } = id
    ? await client.from("finishes").update(payload).eq("id", id)
    : await client.from("finishes").insert(payload);

  if (error) fail("/admin/acabados", error.message);

  revalidatePath("/admin/acabados");
  revalidatePath("/");
  redirect("/admin/acabados?ok=1");
}

export async function deleteFinish(formData: FormData) {
  await requireAdmin();
  const client = adminClientOrRedirect("/admin/acabados");
  const id = str(formData, "id");
  if (!id) fail("/admin/acabados", "Acabado inválido");

  const { error } = await client.from("finishes").delete().eq("id", id);
  if (error) fail("/admin/acabados", error.message);

  revalidatePath("/admin/acabados");
  revalidatePath("/");
  redirect("/admin/acabados?ok=1");
}

export async function saveProduct(formData: FormData) {
  await requireAdmin();
  const client = adminClientOrRedirect("/admin/productos");
  const id = str(formData, "id");
  const name = str(formData, "name");
  const slug = str(formData, "slug");
  const categoryId = str(formData, "category_id");

  if (!name || !slug || !categoryId) {
    fail("/admin/productos", "Nombre, slug y categoría son obligatorios");
  }

  const payload = {
    name,
    slug,
    category_id: categoryId,
    tagline: optional(formData, "tagline"),
    description: optional(formData, "description"),
    alto_cm: num(formData, "alto_cm"),
    ancho_cm: num(formData, "ancho_cm"),
    profundidad_cm: num(formData, "profundidad_cm"),
    price: num(formData, "price"),
    badge: optional(formData, "badge"),
    is_featured: bool(formData, "is_featured"),
    is_published: bool(formData, "is_published"),
    sort_order: num(formData, "sort_order") ?? 0,
  };

  let productId = id;

  if (id) {
    const { error } = await client.from("products").update(payload).eq("id", id);
    if (error) fail("/admin/productos", error.message);
  } else {
    const { data, error } = await client
      .from("products")
      .insert(payload)
      .select("id")
      .single();
    if (error || !data) {
      fail("/admin/productos", error?.message ?? "No se pudo crear el producto");
    }
    productId = (data as { id: string }).id;
  }

  if (!productId) fail("/admin/productos", "Producto inválido");

  const finishIds = formData.getAll("finishes").map(String).filter(Boolean);
  await client.from("product_finishes").delete().eq("product_id", productId);
  if (finishIds.length > 0) {
    const { error } = await client.from("product_finishes").insert(
      finishIds.map((finishId) => ({
        product_id: productId,
        finish_id: finishId,
        is_available: true,
      })),
    );
    if (error) fail("/admin/productos", error.message);
  }

  const files = formData
    .getAll("photos")
    .filter((entry): entry is File => entry instanceof File && entry.size > 0);

  if (files.length > 0) {
    const { count } = await client
      .from("product_images")
      .select("*", { count: "exact", head: true })
      .eq("product_id", productId);
    let sortOrder = count ?? 0;

    for (const [index, file] of files.entries()) {
      if (file.type && !file.type.startsWith("image/")) {
        fail("/admin/productos", `El archivo ${file.name} no es una imagen`);
      }
      if (file.size > 10 * 1024 * 1024) {
        fail("/admin/productos", `La foto ${file.name} supera los 10 MB`);
      }

      const extension = imageExtension(file.name, file.type);
      if (!allowedImageExtensions.includes(extension)) {
        fail("/admin/productos", `Formato no permitido: ${file.name}`);
      }

      const path = `${productId}/${Date.now()}-${index}-${crypto
        .randomUUID()
        .slice(0, 8)}.${extension}`;
      const buffer = await file.arrayBuffer();
      const { error: uploadError } = await client.storage
        .from("productos")
        .upload(path, buffer, {
          contentType: file.type || "image/jpeg",
          upsert: false,
        });
      if (uploadError) fail("/admin/productos", uploadError.message);

      const { error: imageError } = await client
        .from("product_images")
        .insert({
          product_id: productId,
          storage_path: path,
          alt: name,
          sort_order: sortOrder,
        });
      if (imageError) fail("/admin/productos", imageError.message);
      sortOrder += 1;
    }
  }

  revalidatePath("/admin/productos");
  revalidatePath("/");
  revalidatePath("/catalogo");
  redirect(`/admin/productos?edit=${productId}&ok=1`);
}

export async function deleteProduct(formData: FormData) {
  await requireAdmin();
  const client = adminClientOrRedirect("/admin/productos");
  const id = str(formData, "id");
  if (!id) fail("/admin/productos", "Producto inválido");

  const { error } = await client.from("products").delete().eq("id", id);
  if (error) fail("/admin/productos", error.message);

  revalidatePath("/admin/productos");
  revalidatePath("/");
  revalidatePath("/catalogo");
  redirect("/admin/productos?ok=1");
}

export async function deleteProductImage(formData: FormData) {
  await requireAdmin();
  const client = adminClientOrRedirect("/admin/productos");
  const id = str(formData, "id");
  const productId = str(formData, "product_id");
  const storagePath = str(formData, "storage_path");

  if (!id || !productId) {
    redirect("/admin/productos?error=" + encodeURIComponent("Imagen inválida"));
  }

  if (storagePath && !storagePath.startsWith("http")) {
    await client.storage.from("productos").remove([storagePath]);
  }

  const { error } = await client.from("product_images").delete().eq("id", id);
  if (error) {
    redirect("/admin/productos?error=" + encodeURIComponent(error.message));
  }

  revalidatePath("/admin/productos");
  revalidatePath("/");
  redirect(`/admin/productos?edit=${productId}&ok=1`);
}

export async function saveSettings(formData: FormData) {
  await requireAdmin();
  const client = adminClientOrRedirect("/admin/configuracion");

  const payload = {
    id: 1,
    business_name: str(formData, "business_name"),
    whatsapp_number: str(formData, "whatsapp_number"),
    tagline: optional(formData, "tagline"),
    hero_title: optional(formData, "hero_title"),
    hero_subtitle: optional(formData, "hero_subtitle"),
    address: optional(formData, "address"),
    hours: optional(formData, "hours"),
    instagram: optional(formData, "instagram"),
    facebook: optional(formData, "facebook"),
    updated_at: new Date().toISOString(),
  };

  const { error } = await client
    .from("site_settings")
    .upsert(payload, { onConflict: "id" });

  if (error) fail("/admin/configuracion", error.message);

  revalidatePath("/admin/configuracion");
  revalidatePath("/");
  redirect("/admin/configuracion?ok=1");
}

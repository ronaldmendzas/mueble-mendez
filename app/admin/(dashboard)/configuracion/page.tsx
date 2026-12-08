import { supabase } from "@/lib/supabase";
import { getAdminClient } from "@/lib/supabase-admin";
import { saveSettings } from "../../actions";

type SettingsRow = {
  business_name: string | null;
  whatsapp_number: string | null;
  tagline: string | null;
  hero_title: string | null;
  hero_subtitle: string | null;
  address: string | null;
  hours: string | null;
  instagram: string | null;
  facebook: string | null;
};

const input =
  "w-full rounded-xl border border-cream/15 bg-cream/5 px-4 py-2.5 text-sm text-cream placeholder:text-cream/30 focus:border-cream/40 focus:outline-none";
const label =
  "text-[0.56rem] uppercase tracking-[0.24em] text-cream/40";
const button =
  "rounded-full bg-cream px-5 py-2.5 text-sm font-medium text-[#1f1712] transition-opacity hover:opacity-90";

export default async function AdminSettingsPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; ok?: string }>;
}) {
  const params = await searchParams;
  const client = getAdminClient() ?? supabase;
  const { data } = await client
    .from("site_settings")
    .select("*")
    .eq("id", 1)
    .maybeSingle();
  const settings = (data ?? {}) as SettingsRow;

  return (
    <section className="mx-auto max-w-3xl px-5 py-10 sm:px-8">
      <p className="text-[0.6rem] uppercase tracking-[0.4em] text-cream/45">
        Configuración
      </p>
      <h1 className="mt-2 font-display text-3xl uppercase tracking-[0.02em]">
        Datos del negocio
      </h1>
      <p className="mt-3 text-sm text-cream/55">
        Este número es el que abre WhatsApp desde el catálogo.
      </p>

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

      <form action={saveSettings} className="mt-6 grid gap-4 sm:grid-cols-2">
        <div>
          <label className={label}>Nombre del negocio</label>
          <input
            name="business_name"
            defaultValue={settings.business_name ?? "Mueblería Méndez"}
            className={`${input} mt-1`}
          />
        </div>
        <div>
          <label className={label}>WhatsApp (solo números)</label>
          <input
            name="whatsapp_number"
            defaultValue={settings.whatsapp_number ?? ""}
            placeholder="59170000000"
            className={`${input} mt-1`}
          />
        </div>
        <div className="sm:col-span-2">
          <label className={label}>Frase de la marca</label>
          <input
            name="tagline"
            defaultValue={settings.tagline ?? ""}
            className={`${input} mt-1`}
          />
        </div>
        <div>
          <label className={label}>Título del hero</label>
          <input
            name="hero_title"
            defaultValue={settings.hero_title ?? ""}
            className={`${input} mt-1`}
          />
        </div>
        <div>
          <label className={label}>Subtítulo del hero</label>
          <input
            name="hero_subtitle"
            defaultValue={settings.hero_subtitle ?? ""}
            className={`${input} mt-1`}
          />
        </div>
        <div>
          <label className={label}>Dirección</label>
          <input
            name="address"
            defaultValue={settings.address ?? ""}
            className={`${input} mt-1`}
          />
        </div>
        <div>
          <label className={label}>Horarios</label>
          <input
            name="hours"
            defaultValue={settings.hours ?? ""}
            className={`${input} mt-1`}
          />
        </div>
        <div>
          <label className={label}>Instagram (URL)</label>
          <input
            name="instagram"
            defaultValue={settings.instagram ?? ""}
            className={`${input} mt-1`}
          />
        </div>
        <div>
          <label className={label}>Facebook (URL)</label>
          <input
            name="facebook"
            defaultValue={settings.facebook ?? ""}
            className={`${input} mt-1`}
          />
        </div>
        <div className="sm:col-span-2">
          <button type="submit" className={button}>
            Guardar configuración
          </button>
        </div>
      </form>
    </section>
  );
}

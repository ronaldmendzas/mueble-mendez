import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/auth";
import { loginAction } from "../actions";

export const metadata: Metadata = { title: "Entrar" };

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  if (await isAdmin()) {
    redirect("/admin");
  }

  const { error } = await searchParams;

  return (
    <div className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-md flex-col justify-center px-5 py-12">
      <p className="text-[0.6rem] uppercase tracking-[0.4em] text-cream/45">
        Acceso
      </p>
      <h1 className="mt-3 font-display text-4xl uppercase tracking-[0.02em]">
        Entrar
      </h1>
      <p className="mt-3 text-sm text-cream/55">
        Ingresa la contraseña del panel.
      </p>

      <form action={loginAction} className="mt-8 space-y-4">
        <input
          type="password"
          name="password"
          required
          autoFocus
          placeholder="Contraseña"
          className="w-full rounded-full border border-cream/20 bg-cream/5 px-5 py-3 text-sm text-cream placeholder:text-cream/30 focus:border-cream/50 focus:outline-none"
        />
        {error && (
          <p className="text-sm text-red-300">Contraseña incorrecta.</p>
        )}
        <button
          type="submit"
          className="w-full rounded-full bg-cream px-6 py-3 text-sm font-medium text-[#1f1712] transition-opacity hover:opacity-90"
        >
          Entrar
        </button>
      </form>
    </div>
  );
}

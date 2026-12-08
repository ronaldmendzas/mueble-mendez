import type { ReactNode } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/auth";
import { logoutAction } from "../actions";

const links = [
  { href: "/admin", label: "Inicio" },
  { href: "/admin/productos", label: "Productos" },
  { href: "/admin/categorias", label: "Categorías" },
  { href: "/admin/acabados", label: "Acabados" },
  { href: "/admin/configuracion", label: "Configuración" },
];

export default async function DashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  if (!(await isAdmin())) {
    redirect("/admin/login");
  }

  return (
    <div>
      <div className="border-b border-cream/10 bg-cream/[0.02]">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-3 sm:px-8">
          <nav className="flex flex-wrap gap-x-5 gap-y-2">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-[0.62rem] uppercase tracking-[0.2em] text-cream/55 transition-colors hover:text-cream"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <form action={logoutAction}>
            <button
              type="submit"
              className="text-[0.62rem] uppercase tracking-[0.2em] text-cream/40 transition-colors hover:text-cream"
            >
              Salir
            </button>
          </form>
        </div>
      </div>
      {children}
    </div>
  );
}

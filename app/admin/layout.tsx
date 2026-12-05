import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    default: "Panel",
    template: `%s · Panel ${site.name}`,
  },
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-[#1f1712] text-cream">
      <header className="border-b border-cream/10">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-cream/25 font-display text-base leading-none">
              M
            </span>
            <div className="leading-tight">
              <p className="font-display text-sm uppercase tracking-[0.16em]">
                {site.name}
              </p>
              <p className="text-[0.6rem] uppercase tracking-[0.3em] text-cream/45">
                Panel de administración
              </p>
            </div>
          </div>
          <Link
            href="/"
            className="text-[0.64rem] uppercase tracking-[0.2em] text-cream/50 transition-colors hover:text-cream"
          >
            Ver catálogo
          </Link>
        </div>
      </header>
      <main>{children}</main>
    </div>
  );
}

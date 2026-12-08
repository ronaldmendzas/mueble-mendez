"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { GridIcon, HomeIcon, WhatsAppIcon } from "./icons";
import { waLink, waMessages } from "@/lib/site";

export function BottomNav({ whatsapp }: { whatsapp: string }) {
  const pathname = usePathname();
  const items = [
    { href: "/", label: "Inicio", Icon: HomeIcon, external: false },
    { href: "/catalogo", label: "Catálogo", Icon: GridIcon, external: false },
    {
      href: waLink(waMessages.general, whatsapp),
      label: "WhatsApp",
      Icon: WhatsAppIcon,
      external: true,
    },
  ] as const;

  const base =
    "flex items-center justify-center gap-2 py-3.5 text-[0.64rem] uppercase tracking-[0.16em] transition-colors";

  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-40 md:hidden"
      aria-label="Navegación principal"
    >
      <div className="safe-bottom mx-4 mb-4 rounded-full border border-espresso/10 bg-[#f7efe0]/85 px-2 backdrop-blur-md">
        <ul className="grid grid-cols-3">
          {items.map(({ href, label, Icon, external }) => {
            const active =
              !external &&
              (href === "/" ? pathname === "/" : pathname.startsWith(href));
            const state = active
              ? "text-espresso"
              : "text-espresso/55 hover:text-espresso/85";

            return (
              <li key={label}>
                {external ? (
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${base} ${state}`}
                  >
                    <Icon className="h-4 w-4" />
                    {label}
                  </a>
                ) : (
                  <Link
                    href={href}
                    aria-current={active ? "page" : undefined}
                    className={`${base} ${state}`}
                  >
                    <Icon className="h-4 w-4" />
                    {label}
                  </Link>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}

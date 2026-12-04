"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { GridIcon, HomeIcon, WhatsAppIcon } from "./icons";
import { waLink, waMessages } from "@/lib/site";

const items = [
  { href: "/", label: "Inicio", Icon: HomeIcon, external: false },
  { href: "/catalogo", label: "Catálogo", Icon: GridIcon, external: false },
  {
    href: waLink(waMessages.general),
    label: "WhatsApp",
    Icon: WhatsAppIcon,
    external: true,
  },
] as const;

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 md:hidden" aria-label="Navegación principal">
      <div className="safe-bottom mx-3 mb-3 rounded-2xl border border-bark/20 bg-paper/95 shadow-carved backdrop-blur">
        <ul className="grid grid-cols-3">
          {items.map(({ href, label, Icon, external }) => {
            const active =
              !external &&
              (href === "/" ? pathname === "/" : pathname.startsWith(href));

            const content = (
              <>
                <Icon className="h-5 w-5" />
                <span className="text-[0.68rem] font-medium tracking-wide">
                  {label}
                </span>
              </>
            );

            const className = `flex flex-col items-center gap-1 rounded-xl px-2 py-2.5 transition-colors ${
              active
                ? "text-espresso"
                : "text-bark/70 hover:text-espresso"
            }`;

            return (
              <li key={label} className="p-1">
                {external ? (
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={className}
                  >
                    {content}
                  </a>
                ) : (
                  <Link
                    href={href}
                    aria-current={active ? "page" : undefined}
                    className={className}
                  >
                    {content}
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

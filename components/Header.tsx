import Link from "next/link";
import { Logo } from "./Logo";
import { WhatsAppIcon } from "./icons";
import { waLink, waMessages } from "@/lib/site";

const links = [
  { href: "/", label: "Inicio" },
  { href: "/catalogo", label: "Catálogo" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-bark/20 bg-cream/85 backdrop-blur supports-[backdrop-filter]:bg-cream/70">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4">
        <Logo />

        <nav className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-full px-4 py-2 text-sm font-medium text-bark transition-colors hover:bg-bark/10 hover:text-espresso"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/admin"
            className="rounded-full px-4 py-2 text-sm font-medium text-bark/70 transition-colors hover:bg-bark/10 hover:text-espresso"
          >
            Admin
          </Link>
        </nav>

        <a
          href={waLink(waMessages.general)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-espresso px-4 py-2 text-sm font-semibold text-cream shadow-soft transition-transform hover:-translate-y-0.5 active:translate-y-0"
        >
          <WhatsAppIcon className="h-4 w-4" />
          <span className="hidden sm:inline">WhatsApp</span>
          <span className="sm:hidden">Contacto</span>
        </a>
      </div>
    </header>
  );
}

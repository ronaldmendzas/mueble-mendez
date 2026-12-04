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
    <header className="sticky top-0 z-40 border-b border-cream/10 bg-[#140d09]/55 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <Logo />

        <nav className="hidden items-center gap-7 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-[0.68rem] uppercase tracking-[0.22em] text-cream/55 transition-colors hover:text-cream"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/admin"
            className="text-[0.68rem] uppercase tracking-[0.22em] text-cream/25 transition-colors hover:text-cream/60"
          >
            Admin
          </Link>
        </nav>

        <a
          href={waLink(waMessages.general)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-wa/40 px-3.5 py-1.5 text-[0.66rem] uppercase tracking-[0.18em] text-wa transition-colors hover:bg-wa hover:text-[#08150d]"
        >
          <WhatsAppIcon className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">WhatsApp</span>
        </a>
      </div>
    </header>
  );
}

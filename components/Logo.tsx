import Link from "next/link";

export function Logo() {
  return (
    <Link
      href="/"
      className="flex items-center gap-3"
      aria-label="Mueblería Méndez — Inicio"
    >
      <span className="flex h-9 w-9 items-center justify-center rounded-full border border-espresso/30 font-display text-base leading-none text-espresso">
        M
      </span>
      <span className="font-display text-base uppercase tracking-[0.14em] text-espresso">
        Mueblería Méndez
      </span>
    </Link>
  );
}

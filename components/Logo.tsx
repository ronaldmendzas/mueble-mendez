import Link from "next/link";

export function Logo() {
  return (
    <Link
      href="/"
      className="flex items-center gap-3"
      aria-label="Mueblería Méndez — Inicio"
    >
      <span className="flex h-9 w-9 items-center justify-center rounded-full border border-cream/35 font-display text-base leading-none text-cream">
        M
      </span>
      <span className="font-display text-lg tracking-wide text-cream">
        Mueblería Méndez
      </span>
    </Link>
  );
}

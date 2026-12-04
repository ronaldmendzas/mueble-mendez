import Link from "next/link";

export function Logo() {
  return (
    <Link
      href="/"
      className="flex items-center gap-2.5"
      aria-label="Mueblería Méndez — Inicio"
    >
      <span className="wood-surface relative grid h-10 w-10 place-items-center rounded-md text-cream shadow-carved">
        <span className="font-display text-xl leading-none">M</span>
        <span className="pointer-events-none absolute inset-1 rounded-[3px] border border-cream/30" />
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-display text-lg font-semibold tracking-wide text-espresso">
          Mueblería
        </span>
        <span className="text-[0.62rem] uppercase tracking-[0.35em] text-bark">
          Méndez
        </span>
      </span>
    </Link>
  );
}

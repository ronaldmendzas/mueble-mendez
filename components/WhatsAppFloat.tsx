import { WhatsAppIcon } from "./icons";
import { waLink, waMessages } from "@/lib/site";

export function WhatsAppFloat() {
  return (
    <a
      href={waLink(waMessages.general)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escribir por WhatsApp"
      className="group fixed bottom-24 right-4 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-wa text-white shadow-[0_14px_30px_-10px_rgba(37,211,102,0.85)] transition-transform hover:scale-105 active:scale-95 md:bottom-6"
    >
      <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-wa/40 [animation-duration:2.5s]" />
      <WhatsAppIcon className="h-7 w-7" />
      <span className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-lg bg-espresso px-3 py-1.5 text-xs font-medium text-cream opacity-0 shadow-soft transition-opacity group-hover:opacity-100 md:block">
        Escríbenos
      </span>
    </a>
  );
}

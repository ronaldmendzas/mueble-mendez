import { WhatsAppIcon } from "./icons";
import { waLink, waMessages } from "@/lib/site";

export function WhatsAppFloat({ whatsapp }: { whatsapp: string }) {
  return (
    <a
      href={waLink(waMessages.general, whatsapp)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escribir por WhatsApp"
      className="fixed bottom-24 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-wa text-[#08150d] shadow-[0_18px_34px_-14px_rgba(0,0,0,0.95)] transition-transform hover:scale-105 active:scale-95 md:bottom-7"
    >
      <WhatsAppIcon className="h-6 w-6" />
    </a>
  );
}

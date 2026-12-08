import type { ReactNode } from "react";
import { Header } from "@/components/Header";
import { BottomNav } from "@/components/BottomNav";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { getSiteSettings } from "@/lib/catalog";

export default async function SiteLayout({ children }: { children: ReactNode }) {
  const settings = await getSiteSettings();
  const whatsapp = settings.whatsappNumber;

  return (
    <>
      <Header whatsapp={whatsapp} />
      <main className="relative z-10">{children}</main>
      <Footer whatsapp={whatsapp} />
      <BottomNav whatsapp={whatsapp} />
      <WhatsAppFloat whatsapp={whatsapp} />
    </>
  );
}

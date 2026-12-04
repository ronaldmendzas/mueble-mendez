import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import localFont from "next/font/local";
import "./globals.css";
import { Header } from "@/components/Header";
import { BottomNav } from "@/components/BottomNav";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { site } from "@/lib/site";

const display = localFont({
  src: "./fonts/DMSerifDisplay-Regular.woff2",
  variable: "--font-display",
  display: "swap",
  weight: "400",
});

const body = localFont({
  src: [
    { path: "./fonts/Manrope-Regular.woff2", weight: "400", style: "normal" },
    { path: "./fonts/Manrope-Medium.woff2", weight: "500", style: "normal" },
    { path: "./fonts/Manrope-Bold.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${site.name} — ${site.tagline}`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  openGraph: {
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
    type: "website",
    locale: "es_BO",
    siteName: site.name,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#140d09",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es" className={`${display.variable} ${body.variable}`}>
      <body>
        <Header />
        <main className="relative z-10 pb-28 md:pb-0">{children}</main>
        <BottomNav />
        <WhatsAppFloat />
      </body>
    </html>
  );
}

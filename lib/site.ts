export const site = {
  name: "Mueblería Méndez",
  shortName: "Mueblería Méndez",
  tagline: "Muebles de pino con alma rústica",
  description:
    "Catálogo de muebles artesanales de madera de pino: roperos, cómodas, peinadores, camas, veladores y vitrinas. Acabados a tu gusto.",
  whatsapp: "59170000000",
  city: "Bolivia",
  address: "",
  hours: "Lun a Sáb · 9:00 a 19:00",
  instagram: "",
  facebook: "",
} as const;

export function waLink(
  message?: string,
  number: string = site.whatsapp,
): string {
  const base = `https://wa.me/${number}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const waMessages = {
  general:
    "Hola Mueblería Méndez! Vi su catálogo y quisiera más información sobre sus muebles.",
  product: (name: string, finish?: string, dimensions?: string): string => {
    const lines = [`Hola Mueblería Méndez! Me interesa el *${name}*.`];
    if (finish) lines.push(`Acabado: ${finish}.`);
    if (dimensions) lines.push(`Medidas: ${dimensions}.`);
    lines.push("Quisiera consultar precio y disponibilidad.");
    return lines.join("\n");
  },
} as const;

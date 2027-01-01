import { EkosistemContent } from "@/components/EkosistemContent";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Ruang Tumbuh Teras Makna",
  description:
    "Enam ruang pertumbuhan yang saling terhubung, peta jejaring makna 7 sudut pandang, dan rencana wadah digital Teras Makna.",
  path: "/ekosistem/",
  ogTitle: "Ruang Tumbuh & Peta Jejaring Makna · Teras Makna",
  ogDescription:
    "Jelajahi 6 ruang tumbuh, peta keterhubungan 7 sudut pandang (termasuk ilmu jiwa, TRE & letting-in), dan wadah digital Ruang Tulis, Ruang Pulih, serta Ruang Karya.",
});

export default function EkosistemPage() {
  return <EkosistemContent />;
}

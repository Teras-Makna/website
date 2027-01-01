import { BergabungContent } from "@/components/BergabungContent";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Mari Bergabung",
  description:
    "Bergabung bersama Teras Makna di grup Telegram, dapatkan alamat surel namamu@terasmakna.id, dan ikuti kabar pembukaan ruang digital kami.",
  path: "/bergabung/",
  ogTitle: "Mari Bergabung · Teras Makna Indonesia",
  ogDescription:
    "Gabung grup Telegram resmi Teras Makna untuk obrolan harian, kabar kopdar, dan alamat surel @terasmakna.id.",
});

export default function BergabungPage() {
  return <BergabungContent />;
}

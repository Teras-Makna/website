import { TentangContent } from "@/components/TentangContent";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Tentang Teras Makna",
  description:
    "Sebuah gagasan tentang manusia, pertumbuhan, arti di balik nama Teras Makna, lima pijakan utama, tujuh tujuan, dan empat jejak kebaikan bagi kehidupan.",
  path: "/tentang/",
  ogTitle: "Tentang Teras Makna Indonesia",
  ogDescription:
    "Arti nama, lima pijakan utama, tujuh tujuan, dan empat jejak kebaikan Teras Makna Indonesia.",
});

export default function TentangPage() {
  return <TentangContent />;
}

import { NilaiContent } from "@/components/NilaiContent";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Nilai & Prinsip",
  description:
    "Delapan prinsip fondasi dan tujuh nilai kebersamaan Teras Makna Indonesia untuk merawat ruang yang aman, jernih, terbuka, dan bermartabat.",
  path: "/nilai/",
  ogTitle: "Nilai & Prinsip · Teras Makna Indonesia",
  ogDescription:
    "Pegangan budaya dan etika perjumpaan Teras Makna untuk merawat ruang belajar yang aman dan setara.",
});

export default function NilaiPage() {
  return <NilaiContent />;
}

import { KomunitasContent } from "@/components/KomunitasContent";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Paguyuban Teras Makna",
  description:
    "Tidak harus hebat untuk bisa menjadi bagian dari Teras Makna. Kenali siapa yang tepat berada di sini, pintu masuk, manfaat, dan budaya paguyuban kami.",
  path: "/komunitas/",
  ogTitle: "Paguyuban Teras Makna Indonesia",
  ogDescription:
    "Ruang perjumpaan setara tanpa jarak gelar maupun usia untuk belajar, berbagi, berkarya, dan bertumbuh bersama.",
});

export default function KomunitasPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Beranda", path: "/" },
    { name: "Paguyuban", path: "/komunitas/" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <KomunitasContent />
    </>
  );
}

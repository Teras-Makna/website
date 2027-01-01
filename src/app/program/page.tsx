import { ProgramContent } from "@/components/ProgramContent";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Agenda & Kegiatan",
  description:
    "Tujuh ragam kegiatan Teras Makna: belajar bersama, perenungan diri, bengkel karya, kopdar warga, pendampingan, pameran karya, dan aksi sosial gotong royong.",
  path: "/program/",
  ogTitle: "Agenda & Kegiatan · Teras Makna Indonesia",
  ogDescription:
    "Tujuh ragam kegiatan dan kopdar tatap muka lintas bidang di Teras Makna Indonesia.",
});

export default function ProgramPage() {
  return <ProgramContent />;
}

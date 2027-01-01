import { PerjalananContent } from "@/components/PerjalananContent";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Akar & Perjalanan · Berawal dari Bojonegoro",
  description:
    "Berawal dari Bojonegoro, bertumbuh bersama manusia, bergerak menuju kehidupan yang lebih bermakna.",
  path: "/perjalanan/",
  ogTitle: "Akar & Perjalanan dari Bojonegoro · Teras Makna",
  ogDescription:
    "Kisah asal-usul Teras Makna dari Bojonegoro dan enam tahap perjalanan bertumbuh menuju kehidupan bermakna.",
});

export default function PerjalananPage() {
  return <PerjalananContent />;
}

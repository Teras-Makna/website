import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

interface PageMetadataOptions {
  title: string;
  description: string;
  path: string;
  ogTitle?: string;
  ogDescription?: string;
  image?: string;
}

export function buildPageMetadata({
  title,
  description,
  path,
  ogTitle,
  ogDescription,
  image = "/images/og-image.jpg",
}: PageMetadataOptions): Metadata {
  const normalizedPath = path.endsWith("/") ? path : `${path}/`;
  const resolvedOgTitle = ogTitle ?? `${title} · ${siteConfig.name}`;
  const resolvedOgDescription = ogDescription ?? description;

  return {
    title,
    description,
    alternates: {
      canonical: normalizedPath,
    },
    openGraph: {
      title: resolvedOgTitle,
      description: resolvedOgDescription,
      url: normalizedPath,
      siteName: siteConfig.fullName,
      locale: "id_ID",
      type: "website",
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: resolvedOgTitle,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: resolvedOgTitle,
      description: resolvedOgDescription,
      images: [image],
    },
  };
}

export function buildBreadcrumbJsonLd(
  items: { name: string; path: string }[],
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${siteConfig.url}${item.path.endsWith("/") ? item.path : `${item.path}/`}`,
    })),
  };
}

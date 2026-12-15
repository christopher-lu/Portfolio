import type { Metadata } from "next";

import { siteConfig } from "@/data/siteConfig";

interface PageSeoOptions {
  path: string;
  title: string;
  description: string;
}

/** Complete per-route metadata; root Open Graph fields are shallowly replaced. */
export function pageSeoMetadata({
  path,
  title,
  description,
}: PageSeoOptions): Metadata {
  const url = `${siteConfig.url}${path === "/" ? "" : path}`;
  const completeTitle = `${title} | ${siteConfig.name}`;
  const image = new URL(siteConfig.socialImage, siteConfig.url).toString();

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: siteConfig.locale,
      siteName: siteConfig.name,
      url,
      title: completeTitle,
      description,
      images: [{ url: image, width: 1200, height: 630, alt: siteConfig.name }],
    },
    twitter: {
      card: "summary_large_image",
      title: completeTitle,
      description,
      images: [image],
    },
  };
}

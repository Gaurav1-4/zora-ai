import type { Metadata } from "next";
import { SITE_NAME, SITE_URL } from "@/lib/constants/site";

type BuildMetadataInput = {
  title?: string;
  description?: string;
  ogImage?: string;
  canonical?: string;
  noIndex?: boolean;
};

export function buildMetadata({
  title,
  description,
  ogImage = "/og-default.png",
  canonical,
  noIndex = false,
}: BuildMetadataInput): Metadata {
  const fullTitle = title ? `${title} | ${SITE_NAME}` : SITE_NAME;
  const url = canonical ? `${SITE_URL}${canonical}` : SITE_URL;

  return {
    title: fullTitle,
    description,
    metadataBase: new URL(SITE_URL),
    alternates: canonical ? { canonical: url } : undefined,
    robots: noIndex ? { index: false, follow: false } : undefined,
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: SITE_NAME,
      images: [{ url: ogImage }],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [ogImage],
    },
  };
}

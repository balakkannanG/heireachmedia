import type { Metadata } from "next";

export const SITE_NAME = "Heireach Media";
export const SITE_URL = "https://www.heireachmedia.com";

interface PageMetadataInput {
  title: string;
  description: string;
  path: string;
}

export function createPageMetadata({
  title,
  description,
  path,
}: PageMetadataInput): Metadata {
  const url = new URL(path, SITE_URL).toString();
  const brandedTitle = `${title} | ${SITE_NAME}`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "en_IN",
      url,
      title: brandedTitle,
      description,
      siteName: SITE_NAME,
    },
    twitter: {
      card: "summary",
      title: brandedTitle,
      description,
    },
  };
}

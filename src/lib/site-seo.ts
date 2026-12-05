import type { Metadata } from "next";

const configuredSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://cartscout.co.za";
export const siteOrigin = new URL(configuredSiteUrl).origin;
export const shouldIndex = process.env.NODE_ENV === "production";

type PageMetadataInput = {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  imageAlt?: string;
  publishedTime?: string;
  modifiedTime?: string;
};

export function createPageMetadata({
  title,
  description,
  path,
  type = "website",
  imageAlt,
  publishedTime,
  modifiedTime,
}: PageMetadataInput): Metadata {
  const canonicalUrl = new URL(path, siteOrigin).toString();
  const socialTitle = `${title} | CartScout`;
  const socialImageUrl = new URL("/api/social-image", siteOrigin);
  socialImageUrl.searchParams.set("title", socialTitle.slice(0, 100));
  socialImageUrl.searchParams.set("description", description.slice(0, 180));
  const socialImage = socialImageUrl.toString();
  const socialImageAlt = imageAlt ?? `${title} - CartScout`;

  return {
    title,
    description,
    alternates: { canonical: canonicalUrl },
    openGraph: {
      title: socialTitle,
      description,
      type,
      locale: "en_ZA",
      siteName: "CartScout",
      url: canonicalUrl,
      ...(type === "article"
        ? {
            ...(publishedTime ? { publishedTime } : {}),
            ...(modifiedTime ? { modifiedTime } : {}),
          }
        : {}),
      images: [
        {
          url: socialImage,
          secureUrl: socialImage,
          type: "image/png",
          width: 1200,
          height: 630,
          alt: socialImageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [{
        url: socialImage,
        type: "image/png",
        width: 1200,
        height: 630,
        alt: socialImageAlt,
      }],
    },
    robots: {
      index: shouldIndex,
      follow: shouldIndex,
      googleBot: {
        index: shouldIndex,
        follow: shouldIndex,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
  };
}

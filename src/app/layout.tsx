import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import Script from "next/script";
import { FloatingContactLinks, SiteFooter, SiteHeader } from "@/components/site-chrome";
import { StructuredData } from "@/components/structured-data";
import { getPublicContactSettings } from "@/lib/cms";
import { shouldIndex, siteOrigin } from "@/lib/site-seo";
import "./globals.css";

const defaultDescription =
  "Find golf carts for sale and hire in South Africa. Compare electric carts by passenger capacity, make and listed features, then confirm pricing and delivery with CartScout.";
const defaultSocialImageUrl = new URL("/api/social-image", siteOrigin);
defaultSocialImageUrl.searchParams.set("title", "Golf Carts for Sale & Hire in South Africa | CartScout");
defaultSocialImageUrl.searchParams.set("description", defaultDescription);

export const viewport: Viewport = {
  colorScheme: "light",
  themeColor: "#244b3b",
};

export const metadata: Metadata = {
  metadataBase: siteOrigin ? new URL(siteOrigin) : undefined,
  title: {
    default: "Golf Carts for Sale & Hire in South Africa | CartScout",
    template: "%s | CartScout",
  },
  description: defaultDescription,
  applicationName: "CartScout",
  authors: [{ name: "CartScout" }],
  publisher: "CartScout",
  category: "shopping",
  referrer: "origin-when-cross-origin",
  formatDetection: {
    address: false,
    email: false,
    telephone: false,
  },
  verification: {
    google: "OKxaELeZaGUynPYyXe9fyaB1CyA1J4rR5RH6Y2ahJDo",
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
  openGraph: {
    type: "website",
    locale: "en_ZA",
    siteName: "CartScout",
    title: "Golf Carts for Sale & Hire in South Africa | CartScout",
    description: defaultDescription,
    ...(siteOrigin
      ? {
          url: siteOrigin,
          images: [{
            url: defaultSocialImageUrl.toString(),
            width: 1200,
            height: 630,
            alt: "Golf carts for sale and hire in South Africa from CartScout",
          }],
        }
      : {}),
  },
  twitter: {
    card: siteOrigin ? "summary_large_image" : "summary",
    title: "Golf Carts for Sale & Hire in South Africa | CartScout",
    description: defaultDescription,
    ...(siteOrigin
      ? { images: [defaultSocialImageUrl.toString()] }
      : {}),
  },
};

async function PublicStructuredData() {
  const contact = await getPublicContactSettings();
  return <StructuredData email={contact.email} phone={contact.phone} address={contact.address} />;
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-ZA">
      <body>
        <a className="skip-link" href="#main-content">Skip to main content</a>
        <Suspense fallback={null}>
          <PublicStructuredData />
        </Suspense>
        <Suspense fallback={<div className="site-header-skeleton" aria-hidden="true" />}>
          <SiteHeader />
        </Suspense>
        <div id="main-content">{children}</div>
        <Suspense fallback={null}><SiteFooter /></Suspense>
        <Suspense fallback={null}><FloatingContactLinks /></Suspense>
        <Script id="google-tag-manager" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!=='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-P6745HM3');`}
        </Script>
      </body>
    </html>
  );
}

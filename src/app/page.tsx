import { Suspense } from "react";
import { createPageMetadata } from "@/lib/site-seo";
import HomePage from "@/components/home-page";
import { getPublicProducts } from "@/lib/cms";

export const metadata = createPageMetadata({
  title: "Golf Carts for Sale & Hire in South Africa",
  description:
    "Shop electric golf carts for sale in South Africa or request a rental. Compare carts by passenger capacity, make and listed features, then confirm pricing and delivery with CartScout.",
  path: "/",
});

async function HomeContent() {
  const products = await getPublicProducts();
  return <HomePage products={products} />;
}

export default function Home() {
  return (
    <Suspense
      fallback={
        <main className="home-page-loading route-loading" role="status">
          <span>Loading CartScout...</span>
        </main>
      }
    >
      <HomeContent />
    </Suspense>
  );
}

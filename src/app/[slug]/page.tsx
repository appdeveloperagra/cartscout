import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound, permanentRedirect } from "next/navigation";
import { Suspense } from "react";
import ProductGallery from "@/components/product-gallery";
import { getPublicContactSettings, getPublicProduct, getPublicProducts } from "@/lib/cms";
import { formatZar, getCatalogPriceZar } from "@/lib/pricing";
import {
  getCatalogBatteryType,
  getCatalogPassengerCapacity,
  getCatalogPowertrain,
  getProductMake,
} from "@/lib/products";
import { createPageMetadata, siteOrigin } from "@/lib/site-seo";
import type { CatalogProduct } from "@/lib/products";

type ProductPageProps = {
  params: Promise<{ slug: string }>;
};

function getRelatedProducts(product: CatalogProduct, products: CatalogProduct[]) {
  const make = getProductMake(product.name);
  const capacity = getCatalogPassengerCapacity(product);

  return products
    .filter((candidate) => candidate.id !== product.id)
    .map((candidate) => ({
      product: candidate,
      relevance:
        (make && getProductMake(candidate.name)?.toLowerCase() === make.toLowerCase() ? 2 : 0) +
        (capacity && getCatalogPassengerCapacity(candidate) === capacity ? 1 : 0),
    }))
    .sort((a, b) => b.relevance - a.relevance)
    .slice(0, 4)
    .map(({ product: candidate }) => candidate);
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await getPublicProduct(slug);
  if (!product) return {};

  const description =
    product.seoDescription?.trim() ||
    product.description?.trim() ||
    `${product.name} available from CartScout. Contact us to confirm current availability, pricing, and delivery arrangements.`;

  return createPageMetadata({
    title: product.seoTitle?.trim() || product.name,
    description,
    path: `/${product.slug}`,
    imageAlt: `${product.name} golf cart listing from CartScout`,
  });
}

async function ProductContent({ params }: ProductPageProps) {
  const { slug } = await params;
  const [product, contact, products] = await Promise.all([
    getPublicProduct(slug),
    getPublicContactSettings(),
    getPublicProducts(),
  ]);
  if (!product) notFound();
  if (product.slug && product.slug !== slug) permanentRedirect(`/${product.slug}`);

  const images = [...new Set([product.imageUrl, ...(product.imageGallery ?? [])].filter(
    (image): image is string => Boolean(image),
  ))];
  const capacity = getCatalogPassengerCapacity(product);
  const powertrain = getCatalogPowertrain(product);
  const batteryType = getCatalogBatteryType(product);
  const productBrand = getProductMake(product.name);
  const priceZar = getCatalogPriceZar(product.price, product.currency);
  const attributes = [
    ...(capacity ? [["Passenger capacity", `${capacity} passengers`] as const] : []),
    ...(powertrain ? [["Powertrain", powertrain === "other" ? "Other / not specified" : powertrain] as const] : []),
    ...(batteryType ? [["Battery type", batteryType === "other" ? "Other / not specified" : batteryType] as const] : []),
    ...Object.entries(product.attributes ?? {}).filter(
      ([key]) => !["passenger_capacity", "powertrain", "battery_type"].includes(key),
    ),
  ];
  const relatedProducts = getRelatedProducts(product, products);
  const imageUrls = images.map((image) => new URL(image, siteOrigin).toString());
  const message = encodeURIComponent(
    `Hi CartScout, I am interested in ${product.name}. Please confirm its current availability, condition, included equipment, final price, and delivery arrangements for my location.`,
  );
  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    ...(product.slug && siteOrigin ? { "@id": new URL(`/${product.slug}`, siteOrigin).toString(), url: new URL(`/${product.slug}`, siteOrigin).toString() } : {}),
    ...(product.description?.trim() ? { description: product.description.trim() } : {}),
    ...(imageUrls.length ? { image: imageUrls } : {}),
    ...(productBrand ? { brand: { "@type": "Brand", name: productBrand } } : {}),
  };

  return (
    <main className="content-page product-detail-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(productJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <ol>
          <li><Link href="/">Home</Link></li>
          <li><Link href="/shop">Shop</Link></li>
          <li aria-current="page">{product.name}</li>
        </ol>
      </nav>
      <div className="product-detail-grid">
        <ProductGallery images={images} productName={product.name} />
        <section className="product-detail-copy">
          <div className="eyebrow"><span /> CARTSCOUT COLLECTION</div>
          <h1>{product.name}</h1>
          <div className="product-detail-meta">
            {capacity ? <span>{capacity}-seater</span> : <span>Golf cart</span>}
            {powertrain && <span>{powertrain === "other" ? "Other powertrain" : powertrain}</span>}
            {batteryType && <span>{batteryType === "other" ? "Other battery" : `${batteryType} battery`}</span>}
            <span>{product.inStock ? "Ask about availability" : "Ask about this cart"}</span>
          </div>
          <p className="product-detail-price">Indicative estimate: {formatZar(priceZar)}</p>
          <div className="page-actions">
            <a className="button button-dark" href={`${contact.whatsapp_href}?text=${message}`} rel="noreferrer" target="_blank">
              Enquire on WhatsApp <span aria-hidden="true">→</span>
            </a>
            <a className="text-link" href={contact.phone_href}>Call {contact.phone_display}</a>
          </div>
        </section>
      </div>
      <section className="product-detail-information">
        <div className="product-section-heading">
          <div className="eyebrow"><span /> PRODUCT OVERVIEW</div>
          <h2>Get to know this golf cart.</h2>
        </div>
        {product.description && <p className="product-detail-description">{product.description}</p>}
        {attributes.length > 0 && (
          <div className="product-specs-section">
            <h3>Key details</h3>
            <dl className="product-specs">
              {attributes.map(([label, value]) => (
                <div key={label}>
                  <dt>{label.replaceAll("_", " ")}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        )}
      </section>
      <section className="product-enquiry-section" aria-labelledby="product-enquiry-heading">
        <div className="product-enquiry-copy">
          <div className="eyebrow"><span /> BEFORE YOU DECIDE</div>
          <h2 id="product-enquiry-heading">Get the details before you decide.</h2>
          <p>
            Interested in the {product.name}? Our team can help confirm the cart&apos;s condition,
            what&apos;s included, current availability, final price, and delivery arrangements for
            your location.
          </p>
          <div className="product-enquiry-actions">
            <a className="button button-dark" href={`${contact.whatsapp_href}?text=${message}`} rel="noreferrer" target="_blank">
              Enquire about this cart <span aria-hidden="true">→</span>
            </a>
            <a className="text-link" href={contact.phone_href}>Call {contact.phone_display}</a>
          </div>
        </div>
        <ol className="product-enquiry-steps">
          <li>
            <span aria-hidden="true">01</span>
            <strong>Confirm the listing</strong>
            <p>Ask about condition, specifications, and included equipment.</p>
          </li>
          <li>
            <span aria-hidden="true">02</span>
            <strong>Understand the price</strong>
            <p>Get the current final price and any applicable delivery costs.</p>
          </li>
          <li>
            <span aria-hidden="true">03</span>
            <strong>Plan delivery</strong>
            <p>Discuss availability and delivery arrangements for your area.</p>
          </li>
        </ol>
        <p className="product-enquiry-disclaimer">
          An enquiry does not reserve a cart or confirm its availability or final price.
        </p>
      </section>
      {relatedProducts.length > 0 && (
        <section className="product-related-section">
          <div className="product-section-heading">
            <div className="eyebrow"><span /> KEEP EXPLORING</div>
            <h2>More carts you may like.</h2>
          </div>
          <div className="product-grid">
            {relatedProducts.map((related) => (
              <article className="product-card" key={related.id}>
                <Link className="product-related-image" href={`/${related.slug}`}>
                  {related.imageUrl ? (
                    <Image
                      alt={related.name}
                      fill
                      sizes="(max-width: 700px) 90vw, (max-width: 1050px) 45vw, 25vw"
                      src={related.imageUrl}
                    />
                  ) : <span className="product-image-empty" aria-hidden="true" />}
                </Link>
                <div className="product-info">
                  <div className="product-meta">
                    <span>{getProductMake(related.name) ?? "GOLF CART"}</span>
                    <span>{getCatalogPassengerCapacity(related) ? `${getCatalogPassengerCapacity(related)} PASSENGER` : "OUR COLLECTION"}</span>
                  </div>
                  <h3><Link href={`/${related.slug}`}>{related.name}</Link></h3>
                  <div className="product-footer">
                    <div>
                      <span className="price-label">INDICATIVE ZAR ESTIMATE</span>
                      <strong>{formatZar(getCatalogPriceZar(related.price, related.currency))}</strong>
                    </div>
                    <Link className="product-related-link" href={`/${related.slug}`}>View details <span aria-hidden="true">→</span></Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}

export default function ProductPage({ params }: ProductPageProps) {
  return (
    <Suspense fallback={<main className="content-page product-detail-page" role="status">Loading product details...</main>}>
      <ProductContent params={params} />
    </Suspense>
  );
}

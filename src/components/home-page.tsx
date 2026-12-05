import Image from "next/image";
import Link from "next/link";
import {
  getCatalogPassengerCapacity,
  getCatalogPowertrain,
  getProductMake,
  type CatalogProduct,
} from "@/lib/products";
import { HomeFaq } from "@/components/home-faq";
import { PriceGuide } from "@/components/price-guide";
import { formatZar, getCatalogPriceZar } from "@/lib/pricing";

type HomePageProps = {
  products: CatalogProduct[];
};

export default function HomePage({ products }: HomePageProps) {
  const electricProducts = products.filter((product) => getCatalogPowertrain(product) === "electric");
  const heroProduct = electricProducts[0] ?? products[0];
  const featuredProducts = (electricProducts.length ? electricProducts : products).slice(1, 7);

  return (
    <main>
      <div className="announcement">
        <span className="announcement-dot" />
        Golf cart sales and rental enquiries.
        <Link href="/shop">Shop carts <span aria-hidden="true">→</span></Link>
      </div>

      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow"><span /> ELECTRIC GOLF CARTS · SOUTH AFRICA</div>
          <h1>Electric golf carts.<br /><em>Made for your kind of journey.</em></h1>
          <p>Explore carts by passenger capacity, make and listed features. Shortlist a favourite, then ask CartScout to confirm its details and help with your next step.</p>
          <div className="hero-actions">
            <Link className="button button-dark" href="/shop/electric-golf-carts">Explore electric carts <span aria-hidden="true">→</span></Link>
            <Link className="text-link" href="/rent">Plan a rental <span aria-hidden="true">↗</span></Link>
          </div>
          <div className="hero-proof">
            <span className="proof-stars" aria-hidden="true">✓</span>
            <span>Personal help before you commit</span>
          </div>
        </div>
        <div className="hero-art" aria-label="Featured golf cart">
          <div className="hero-sticker"><span>YOUR NEXT</span><strong>ADVENTURE</strong><span>Starts with a ride.</span></div>
          <div className="hero-image-frame">
            {heroProduct?.imageUrl ? (
              <Image
                src={heroProduct.imageUrl}
                alt={heroProduct.name}
                fill
                loading="eager"
                sizes="(max-width: 760px) 90vw, 48vw"
                className="hero-image"
              />
            ) : <div className="product-image-empty" aria-hidden="true" />}
          </div>
          <div className="hero-caption"><span>TAKE A CLOSER LOOK</span><span>{heroProduct?.name}</span></div>
          <span className="hero-sun" aria-hidden="true" />
          <span className="hero-leaf leaf-one" aria-hidden="true">✳</span>
          <span className="hero-leaf leaf-two" aria-hidden="true">✳</span>
        </div>
      </section>

      <section className="home-pathways" aria-labelledby="home-pathways-title">
        <div className="home-pathways-heading">
          <div className="eyebrow"><span /> START WITH YOUR PLAN</div>
          <h2 id="home-pathways-title">What brings you here?</h2>
        </div>
        <div className="home-pathways-grid">
          <Link className="home-pathway home-pathway-buy" href="/shop/electric-golf-carts">
            <span className="home-pathway-index">01 / SHOP</span>
            <strong>Find your cart.</strong>
            <span className="home-pathway-copy">Explore electric carts by size, make and features.</span>
            <span className="home-pathway-arrow" aria-hidden="true">↗</span>
          </Link>
          <Link className="home-pathway home-pathway-rent" href="/rent">
            <span className="home-pathway-index">02 / RENT</span>
            <strong>Make it a getaway.</strong>
            <span className="home-pathway-copy">Tell us when and where you need a cart.</span>
            <span className="home-pathway-arrow" aria-hidden="true">↗</span>
          </Link>
          <Link className="home-pathway home-pathway-guide" href="/guides">
            <span className="home-pathway-index">03 / GET INSPIRED</span>
            <strong>Not sure where to start?</strong>
            <span className="home-pathway-copy">Get practical help choosing the right ride.</span>
            <span className="home-pathway-arrow" aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>

      <section className="home-featured">
        <div className="section-heading">
          <div>
            <div className="eyebrow"><span /> A FEW FROM THE COLLECTION</div>
            <h2>Find a cart that fits <em>your day.</em></h2>
          </div>
          <p>Explore a few listings from our collection. Ask us to confirm the details and availability for the cart you like.</p>
        </div>
        <div className="product-grid">
          {featuredProducts.map((product) => (
            <article className="product-card" key={product.id}>
              <div className="product-image">
                {product.imageUrl ? (
                  <Image
                    src={product.imageUrl}
                    alt={product.name}
                    fill
                    sizes="(max-width: 680px) 90vw, (max-width: 1050px) 45vw, 30vw"
                  />
                ) : <div className="product-image-empty" aria-hidden="true" />}
                <span className="product-tag">{product.inStock ? "AVAILABLE - CONFIRM FIRST" : "ENQUIRE ABOUT AVAILABILITY"}</span>
              </div>
              <div className="product-info">
                <div className="product-meta">
                  <span>{getProductMake(product.name) ?? "GOLF CART"}</span>
                  <span>
                    {getCatalogPassengerCapacity(product)
                      ? `${getCatalogPassengerCapacity(product)} PASSENGER`
                      : "OUR COLLECTION"}
                  </span>
                </div>
                <h3>
                  {product.slug ? (
                    <Link href={`/${product.slug}`}>{product.name}</Link>
                  ) : product.name}
                </h3>
                <div className="product-footer">
                  <div>
                    <span className="price-label">INDICATIVE ZAR ESTIMATE</span>
                    <strong>{formatZar(getCatalogPriceZar(product.price, product.currency))}</strong>
                  </div>
                  <Link
                    className="featured-enquire-link"
                    href={product.slug ? `/${product.slug}` : "/shop"}
                  >
                    {product.slug ? "Ask about this cart" : "View inventory"}
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
        <div className="featured-cta">
          <Link className="button button-dark" href="/shop">Explore all carts <span aria-hidden="true">→</span></Link>
        </div>
      </section>

      <section className="home-browse" aria-labelledby="home-browse-title">
        <div className="eyebrow"><span /> MAKE IT YOURS</div>
        <h2 id="home-browse-title">Explore what matters to you.</h2>
        <div className="home-browse-group">
          <h3>Choose by passenger capacity</h3>
          <div className="seat-category-grid">
            <Link className="seat-category" href="/shop/2-seater-golf-carts">
              <span className="seat-category-count">02</span>
              <strong>2 passengers</strong>
              <span>Browse compact carts <span aria-hidden="true">→</span></span>
            </Link>
            <Link className="seat-category" href="/shop/4-seater-golf-carts">
              <span className="seat-category-count">04</span>
              <strong>4 passengers</strong>
              <span>Find room for more <span aria-hidden="true">→</span></span>
            </Link>
            <Link className="seat-category" href="/shop/6-seater-golf-carts">
              <span className="seat-category-count">06</span>
              <strong>6 passengers</strong>
              <span>Explore group carts <span aria-hidden="true">→</span></span>
            </Link>
          </div>
        </div>
        <div className="home-browse-group">
          <h3>Browse popular makes</h3>
          <div className="seat-category-grid">
            <Link className="seat-category" href="/shop/club-car"><span className="seat-category-count">01</span><strong>Club Car</strong><span>Explore Club Car carts <span aria-hidden="true">→</span></span></Link>
            <Link className="seat-category" href="/shop/e-z-go"><span className="seat-category-count">02</span><strong>E-Z-GO</strong><span>Explore E-Z-GO carts <span aria-hidden="true">→</span></span></Link>
            <Link className="seat-category" href="/shop/yamaha"><span className="seat-category-count">03</span><strong>Yamaha</strong><span>Explore Yamaha carts <span aria-hidden="true">→</span></span></Link>
          </div>
        </div>
      </section>

      <PriceGuide products={products} />

      <section className="purchase-steps" id="how-it-works">
        <div className="section-heading">
          <div>
            <div className="eyebrow"><span /> SIMPLE FROM START TO FINISH</div>
            <h2>Pick your cart. <em>We&apos;ll take it from here.</em></h2>
          </div>
        </div>
        <div className="steps-grid">
          <article><span>01</span><h3>Explore your options</h3><p>Browse carts by brand and passenger capacity to find options that suit your plans.</p></article>
          <article><span>02</span><h3>Tell us what you need</h3><p>Enquire about a cart or share your dates and location for a rental request.</p></article>
          <article><span>03</span><h3>Plan the next step</h3><p>We&apos;ll help confirm the details, availability and arrangements for your request.</p></article>
        </div>
      </section>

      <section className="home-final-cta" aria-labelledby="home-final-cta-title">
        <div>
          <div className="eyebrow"><span /> YOUR NEXT JOURNEY STARTS HERE</div>
          <h2 id="home-final-cta-title">Let&apos;s find the right ride for you.</h2>
          <p>Whether you&apos;re buying or planning a rental, CartScout can help you take the next step.</p>
        </div>
        <div className="home-final-cta-actions">
          <Link className="button button-light" href="/shop">Explore carts <span aria-hidden="true">→</span></Link>
          <Link className="home-final-cta-link" href="/rent">Plan a rental <span aria-hidden="true">↗</span></Link>
        </div>
      </section>
      <HomeFaq />
    </main>
  );
}

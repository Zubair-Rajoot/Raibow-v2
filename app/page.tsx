import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { HeroBanner } from "@/components/home/hero-banner"
import { CategoryStrip } from "@/components/home/category-strip"
import { ProductSection } from "@/components/home/product-section"
import { TopBrands } from "@/components/home/top-brands"
import { Newsletter } from "@/components/home/newsletter"
import { products } from "@/lib/products"

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        <HeroBanner />
        <CategoryStrip />
        <TopBrands />
        <ProductSection title="Featured" products={products.slice(0, 4)} />
        <ProductSection title="Sale" products={products.filter((p) => p.badge === "Sale")} />
        <ProductSection title="Best Selling" products={products.slice(6, 10)} />
        <ProductSection title="Top Rated" products={products.filter((p) => p.rating && p.rating >= 4.5)} />
        <Newsletter />
      </main>
      <SiteFooter />
    </div>
  )
}

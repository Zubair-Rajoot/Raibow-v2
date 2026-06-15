import { notFound } from "next/navigation"
import Link from "next/link"
import { ChevronRight } from "lucide-react"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { ProductDetail, RelatedProducts } from "@/components/products/product-detail"
import { getProduct, products } from "@/lib/products"

export function generateStaticParams() {
  return products.map((p) => ({ id: p.id }))
}

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const product = getProduct(id)
  if (!product) notFound()

  const related = products.filter((p) => p.id !== product.id && p.category === product.category).slice(0, 4)
  const fallback = products.filter((p) => p.id !== product.id).slice(0, 4)

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        <div className="mx-auto max-w-7xl px-4 py-6">
          <nav className="mb-6 flex items-center gap-1 text-sm text-muted-foreground">
            <Link href="/" className="hover:text-primary">
              Home
            </Link>
            <ChevronRight size={14} />
            <Link href="/products" className="hover:text-primary">
              {product.category}
            </Link>
            <ChevronRight size={14} />
            <span className="line-clamp-1 font-medium text-foreground">{product.name}</span>
          </nav>

          <ProductDetail product={product} />
          <RelatedProducts products={related.length ? related : fallback} />
        </div>
      </main>
      <SiteFooter />
    </div>
  )
}

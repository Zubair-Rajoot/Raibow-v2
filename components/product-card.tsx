"use client"

import Image from "next/image"
import Link from "next/link"
import { Heart, ShoppingCart } from "lucide-react"
import { StarRating } from "@/components/star-rating"
import { useCart } from "@/components/cart-provider"
import { formatPrice, type Product } from "@/lib/products"

const badgeStyles: Record<string, string> = {
  Sale: "bg-destructive text-white",
  New: "bg-success text-white",
  Hot: "bg-primary text-primary-foreground",
}

export function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart()

  const discountPercent = product.oldPrice
    ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
    : 0

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-transform hover:-translate-y-1 hover:shadow-2xl">
      <div className="relative overflow-hidden p-4">
        <div className="relative aspect-square overflow-hidden rounded-xl bg-gradient-to-b from-white/60 to-secondary/5 p-6 shadow-inner">
          {product.badge && (
            <span
              className={`absolute left-3 top-3 z-10 rounded-full px-3 py-1 text-[11px] font-semibold ${badgeStyles[product.badge]}`}
            >
              {product.badge}
            </span>
          )}

          {discountPercent > 0 && (
            <span className="absolute right-3 top-3 z-10 grid h-9 w-9 place-items-center rounded-full bg-primary text-xs font-semibold text-white shadow">
              {discountPercent}%
            </span>
          )}

          <button
            type="button"
            aria-label="Add to wishlist"
            className="absolute left-3 top-3 z-10 grid h-8 w-8 place-items-center rounded-full bg-white text-muted-foreground shadow-sm transition-colors hover:text-primary"
          >
            <Heart size={16} />
          </button>

          <Link href={`/product/${product.id}`} className="block size-full">
            <Image
              src={product.image || "/placeholder.svg"}
              alt={product.name}
              fill
              sizes="(max-width: 768px) 50vw, 25vw"
              className="object-contain transition-transform duration-300 group-hover:scale-105"
            />
          </Link>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          {product.brand}
        </p>
        <Link
          href={`/product/${product.id}`}
          className="mt-2 line-clamp-2 font-semibold text-foreground hover:text-primary"
        >
          {product.name}
        </Link>
        <div className="mt-2">
          <StarRating rating={product.rating} reviews={product.reviews} />
        </div>

        <div className="mt-auto flex items-end justify-between pt-4">
          <div>
            <p className="text-lg font-bold text-foreground">{formatPrice(product.price)}</p>
            {product.oldPrice && (
              <p className="text-sm text-destructive line-through">{formatPrice(product.oldPrice)}</p>
            )}
          </div>
          <button
            type="button"
            onClick={() => addItem(product)}
            className="grid h-10 w-10 place-items-center rounded-full bg-primary text-primary-foreground transition-transform hover:scale-105 active:scale-95"
            aria-label={`Add ${product.name} to cart`}
          >
            <ShoppingCart size={18} />
          </button>
        </div>
        {product.oldPrice && (
          <div className="mt-3 flex items-center gap-2">
            <span className="rounded-md bg-muted/10 px-2 py-1 text-xs font-medium text-muted-foreground">You Save!</span>
            <span className="ml-auto rounded-md bg-green-50 px-2 py-1 text-xs font-semibold text-green-700">{formatPrice(product.oldPrice - product.price)}</span>
          </div>
        )}
      </div>

      <span className="absolute right-3 bottom-3 rounded-md bg-red-50 px-3 py-1 text-xs font-semibold text-red-600">Week</span>
    </div>
  )
}

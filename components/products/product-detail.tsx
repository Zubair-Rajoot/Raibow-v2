"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Check, Heart, Minus, Plus, Shield, Truck, Undo2 } from "lucide-react"
import { StarRating } from "@/components/star-rating"
import { useCart } from "@/components/cart-provider"
import { formatPrice, type Product } from "@/lib/products"

export function ProductDetail({ product }: { product: Product }) {
  const { addItem } = useCart()
  const router = useRouter()
  const [qty, setQty] = useState(1)
  const [color, setColor] = useState(product.colors?.[0])
  const [activeImg, setActiveImg] = useState(0)
  const gallery = [product.image, product.image, product.image, product.image]

  return (
    <div className="grid gap-10 lg:grid-cols-2">
      {/* Gallery */}
      <div className="flex flex-col-reverse gap-4 sm:flex-row">
        <div className="flex gap-3 sm:flex-col">
          {gallery.map((img, i) => (
            <button
              key={i}
              onClick={() => setActiveImg(i)}
              className={`relative size-20 overflow-hidden rounded-xl border bg-secondary/40 p-2 ${
                activeImg === i ? "border-primary" : "border-border"
              }`}
            >
              <Image src={img || "/placeholder.svg"} alt="" fill className="object-contain p-1" />
            </button>
          ))}
        </div>
        <div className="relative aspect-square flex-1 overflow-hidden rounded-3xl border border-border bg-secondary/40 p-8">
          <Image
            src={gallery[activeImg] || "/placeholder.svg"}
            alt={product.name}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-contain"
            priority
          />
        </div>
      </div>

      {/* Info */}
      <div>
        <p className="text-sm font-medium uppercase tracking-wide text-primary">{product.brand}</p>
        <h1 className="font-heading mt-1 text-3xl font-bold text-foreground text-balance">
          {product.name}
        </h1>
        <div className="mt-3 flex items-center gap-3">
          <StarRating rating={product.rating} reviews={product.reviews} size={16} />
          <span className="text-sm text-success">In stock</span>
        </div>

        <div className="mt-5 flex items-end gap-3">
          <span className="text-3xl font-bold text-foreground">{formatPrice(product.price)}</span>
          {product.oldPrice && (
            <span className="text-lg text-muted-foreground line-through">
              {formatPrice(product.oldPrice)}
            </span>
          )}
          {product.discount && (
            <span className="rounded-full bg-destructive/10 px-2.5 py-1 text-sm font-semibold text-destructive">
              -{product.discount}%
            </span>
          )}
        </div>

        <p className="mt-5 leading-relaxed text-muted-foreground">
          The {product.name} delivers exceptional performance with a stunning display, all-day
          battery life and a premium design. Built to keep up with everything you do, every day.
        </p>

        {product.colors && (
          <div className="mt-6">
            <p className="mb-2 text-sm font-medium text-foreground">Color</p>
            <div className="flex gap-2.5">
              {product.colors.map((c) => (
                <button
                  key={c}
                  onClick={() => setColor(c)}
                  aria-label="Select color"
                  className={`grid size-9 place-items-center rounded-full border-2 transition-transform hover:scale-110 ${
                    color === c ? "border-primary" : "border-border"
                  }`}
                  style={{ backgroundColor: c }}
                >
                  {color === c && <Check size={16} className="text-white mix-blend-difference" />}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="mt-7 flex flex-wrap items-center gap-4">
          <div className="flex items-center rounded-full border border-border">
            <button
              onClick={() => setQty((q) => Math.max(1, q - 1))}
              className="grid size-11 place-items-center text-foreground"
              aria-label="Decrease quantity"
            >
              <Minus size={16} />
            </button>
            <span className="w-10 text-center font-medium">{qty}</span>
            <button
              onClick={() => setQty((q) => q + 1)}
              className="grid size-11 place-items-center text-foreground"
              aria-label="Increase quantity"
            >
              <Plus size={16} />
            </button>
          </div>

          <button
            onClick={() => addItem(product, qty)}
            className="h-11 flex-1 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.02] sm:flex-none sm:px-10"
          >
            Add to cart
          </button>
          <button
            onClick={() => {
              addItem(product, qty)
              router.push("/checkout")
            }}
            className="h-11 flex-1 rounded-full border border-primary px-6 text-sm font-semibold text-primary transition-colors hover:bg-accent sm:flex-none sm:px-10"
          >
            Buy now
          </button>
          <button
            className="grid size-11 place-items-center rounded-full border border-border text-muted-foreground hover:text-primary"
            aria-label="Add to wishlist"
          >
            <Heart size={18} />
          </button>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {[
            { icon: Truck, label: "Free delivery", sub: "Orders over $50" },
            { icon: Undo2, label: "30-day returns", sub: "Hassle free" },
            { icon: Shield, label: "2-year warranty", sub: "Full coverage" },
          ].map((f) => (
            <div
              key={f.label}
              className="flex items-center gap-3 rounded-xl border border-border bg-card p-3"
            >
              <f.icon size={20} className="text-primary" />
              <div>
                <p className="text-sm font-medium text-foreground">{f.label}</p>
                <p className="text-xs text-muted-foreground">{f.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export function RelatedProducts({ products }: { products: Product[] }) {
  return (
    <section className="mt-16">
      <div className="mb-5 flex items-center justify-between">
        <h2 className="font-heading text-xl font-bold text-foreground">Related products</h2>
        <Link href="/products" className="text-sm font-medium text-primary hover:underline">
          See more
        </Link>
      </div>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {products.map((p) => (
          <RelatedCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  )
}

function RelatedCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/product/${product.id}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card"
    >
      <div className="relative aspect-square bg-secondary/40 p-5">
        <Image
          src={product.image || "/placeholder.svg"}
          alt={product.name}
          fill
          sizes="25vw"
          className="object-contain transition-transform group-hover:scale-105"
        />
      </div>
      <div className="p-4">
        <p className="line-clamp-1 font-medium text-foreground">{product.name}</p>
        <p className="mt-1 font-bold text-primary">{formatPrice(product.price)}</p>
      </div>
    </Link>
  )
}

"use client"

import Link from "next/link"
import { useRef } from "react"
import { ProductCard } from "@/components/product-card"
import type { Product } from "@/lib/products"

export function ProductSection({
  title,
  products,
  href = "/products",
}: {
  title: string
  products: Product[]
  href?: string
}) {
  const ref = useRef<HTMLDivElement | null>(null)

  function scroll(dir: "left" | "right") {
    if (!ref.current) return
    const amount = ref.current.clientWidth * 0.9
    ref.current.scrollBy({ left: dir === "left" ? -amount : amount, behavior: "smooth" })
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-8">
      <div className="mb-5 flex items-center justify-between">
        <h2 className="font-heading text-xl font-bold text-foreground">{title}</h2>
        <Link href={href} className="text-sm font-medium text-primary hover:underline">
          View All
        </Link>
      </div>

      <div className="relative">
        <button
          aria-label="scroll left"
          onClick={() => scroll("left")}
          className="absolute left-0 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/80 p-3 shadow hover:bg-white"
        >
          ‹
        </button>

        <div ref={ref} className="no-scrollbar flex gap-4 overflow-x-auto px-8 py-2">
          {products.map((p) => (
            <div key={p.id} className="min-w-[210px] max-w-[210px]">
              <ProductCard product={p} />
            </div>
          ))}
        </div>

        <button
          aria-label="scroll right"
          onClick={() => scroll("right")}
          className="absolute right-0 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/80 p-3 shadow hover:bg-white"
        >
          ›
        </button>
      </div>
    </section>
  )
}

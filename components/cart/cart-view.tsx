"use client"

import Image from "next/image"
import Link from "next/link"
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react"
import { useCart } from "@/components/cart-provider"
import { formatPrice } from "@/lib/products"

export function CartView() {
  const { items, subtotal, updateQuantity, removeItem } = useCart()
  const shipping = subtotal > 50 || subtotal === 0 ? 0 : 9.99
  const tax = subtotal * 0.08
  const total = subtotal + shipping + tax

  if (items.length === 0) {
    return (
      <div className="mx-auto flex max-w-md flex-col items-center gap-4 py-24 text-center">
        <div className="grid size-16 place-items-center rounded-full bg-secondary text-primary">
          <ShoppingBag size={28} />
        </div>
        <h1 className="font-heading text-2xl font-bold text-foreground">Your cart is empty</h1>
        <p className="text-muted-foreground">Looks like you haven&apos;t added anything yet.</p>
        <Link
          href="/products"
          className="mt-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground"
        >
          Continue shopping
        </Link>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <h1 className="font-heading text-2xl font-bold text-foreground">Shopping Cart</h1>
      <p className="text-sm text-muted-foreground">{items.length} items in your cart</p>

      <div className="mt-6 grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <div className="overflow-hidden rounded-2xl border border-border bg-card">
            <div className="hidden grid-cols-[2fr_1fr_1fr_auto] gap-4 border-b border-border px-5 py-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground sm:grid">
              <span>Product</span>
              <span className="text-center">Quantity</span>
              <span className="text-right">Subtotal</span>
              <span className="w-8" />
            </div>
            {items.map(({ product, quantity }) => (
              <div
                key={product.id}
                className="grid grid-cols-[1fr_auto] items-center gap-4 border-b border-border px-5 py-4 last:border-0 sm:grid-cols-[2fr_1fr_1fr_auto]"
              >
                <div className="flex items-center gap-4">
                  <div className="relative size-16 shrink-0 overflow-hidden rounded-xl bg-secondary/50 p-1.5">
                    <Image
                      src={product.image || "/placeholder.svg"}
                      alt={product.name}
                      fill
                      className="object-contain"
                    />
                  </div>
                  <div>
                    <Link
                      href={`/product/${product.id}`}
                      className="line-clamp-1 font-medium text-foreground hover:text-primary"
                    >
                      {product.name}
                    </Link>
                    <p className="text-sm text-muted-foreground">{formatPrice(product.price)}</p>
                  </div>
                </div>

                <div className="col-start-1 flex items-center sm:col-auto sm:justify-center">
                  <div className="flex items-center rounded-full border border-border">
                    <button
                      onClick={() => updateQuantity(product.id, quantity - 1)}
                      className="grid size-9 place-items-center"
                      aria-label="Decrease"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="w-8 text-center text-sm font-medium">{quantity}</span>
                    <button
                      onClick={() => updateQuantity(product.id, quantity + 1)}
                      className="grid size-9 place-items-center"
                      aria-label="Increase"
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                </div>

                <p className="text-right font-semibold text-foreground sm:text-right">
                  {formatPrice(product.price * quantity)}
                </p>

                <button
                  onClick={() => removeItem(product.id)}
                  className="grid size-8 place-items-center justify-self-end rounded-full text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
                  aria-label="Remove item"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            ))}
          </div>

          <Link
            href="/products"
            className="mt-4 inline-block text-sm font-medium text-primary hover:underline"
          >
            ← Continue shopping
          </Link>
        </div>

        {/* Summary */}
        <div>
          <div className="sticky top-28 rounded-2xl border border-border bg-card p-6">
            <h2 className="font-heading text-lg font-bold text-foreground">Order summary</h2>
            <dl className="mt-4 space-y-3 text-sm">
              <div className="flex justify-between">
                <dt className="text-muted-foreground">Subtotal</dt>
                <dd className="font-medium text-foreground">{formatPrice(subtotal)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted-foreground">Shipping</dt>
                <dd className="font-medium text-foreground">
                  {shipping === 0 ? "Free" : formatPrice(shipping)}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted-foreground">Tax (8%)</dt>
                <dd className="font-medium text-foreground">{formatPrice(tax)}</dd>
              </div>
              <div className="flex justify-between border-t border-border pt-3 text-base">
                <dt className="font-semibold text-foreground">Total</dt>
                <dd className="font-bold text-foreground">{formatPrice(total)}</dd>
              </div>
            </dl>

            <div className="mt-5 flex gap-2">
              <input
                placeholder="Promo code"
                className="h-11 flex-1 rounded-full border border-border bg-secondary/50 px-4 text-sm outline-none focus:border-primary"
              />
              <button className="h-11 rounded-full border border-border px-4 text-sm font-medium hover:border-primary">
                Apply
              </button>
            </div>

            <Link
              href="/checkout"
              className="mt-4 block rounded-full bg-primary py-3 text-center text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.02]"
            >
              Proceed to checkout
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

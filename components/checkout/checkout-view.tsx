"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { CheckCircle2, CreditCard, Lock } from "lucide-react"
import { useCart } from "@/components/cart-provider"
import { formatPrice } from "@/lib/products"

function Field({
  label,
  className = "",
  ...props
}: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-1.5 block text-sm font-medium text-foreground">{label}</span>
      <input
        {...props}
        className="h-11 w-full rounded-xl border border-border bg-card px-4 text-sm outline-none focus:border-primary"
      />
    </label>
  )
}

function Section({
  step,
  title,
  children,
}: {
  step: number
  title: string
  children: React.ReactNode
}) {
  return (
    <div className="rounded-2xl border border-border bg-card p-6">
      <div className="mb-4 flex items-center gap-3">
        <span className="grid size-7 place-items-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
          {step}
        </span>
        <h2 className="font-heading text-lg font-bold text-foreground">{title}</h2>
      </div>
      {children}
    </div>
  )
}

export function CheckoutView() {
  const { items, subtotal } = useCart()
  const [placed, setPlaced] = useState(false)
  const [method, setMethod] = useState("card")
  const shipping = subtotal > 50 ? 0 : 9.99
  const tax = subtotal * 0.08
  const total = subtotal + shipping + tax

  if (placed) {
    return (
      <div className="mx-auto flex max-w-md flex-col items-center gap-4 py-24 text-center">
        <CheckCircle2 size={56} className="text-success" />
        <h1 className="font-heading text-2xl font-bold text-foreground">Order confirmed!</h1>
        <p className="text-muted-foreground">
          Thank you for your purchase. A confirmation has been sent to your email.
        </p>
        <Link
          href="/"
          className="mt-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground"
        >
          Back to home
        </Link>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <h1 className="font-heading text-2xl font-bold text-foreground">Checkout</h1>

      <form
        onSubmit={(e) => {
          e.preventDefault()
          setPlaced(true)
        }}
        className="mt-6 grid gap-8 lg:grid-cols-3"
      >
        <div className="space-y-5 lg:col-span-2">
          <Section step={1} title="Contact information">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Full name" placeholder="John Doe" required />
              <Field label="Email address" type="email" placeholder="john@example.com" required />
              <Field label="Phone number" placeholder="+1 (555) 000-0000" required />
            </div>
          </Section>

          <Section step={2} title="Delivery address">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Street address" placeholder="123 Main St" className="sm:col-span-2" required />
              <Field label="City" placeholder="New York" required />
              <Field label="State / Region" placeholder="NY" required />
              <Field label="ZIP code" placeholder="10001" required />
              <Field label="Country" placeholder="United States" required />
            </div>
          </Section>

          <Section step={3} title="Payment">
            <div className="mb-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {[
                { id: "card", label: "Credit card" },
                { id: "paypal", label: "PayPal" },
                { id: "cod", label: "Cash on delivery" },
              ].map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setMethod(m.id)}
                  className={`rounded-xl border px-4 py-3 text-sm font-medium transition-colors ${
                    method === m.id
                      ? "border-primary bg-accent text-primary"
                      : "border-border text-foreground"
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
            {method === "card" && (
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Card number" placeholder="0000 0000 0000 0000" className="sm:col-span-2" />
                <Field label="Expiry date" placeholder="MM / YY" />
                <Field label="CVC" placeholder="123" />
              </div>
            )}
          </Section>
        </div>

        {/* Summary */}
        <div>
          <div className="sticky top-28 rounded-2xl border border-border bg-card p-6">
            <h2 className="font-heading text-lg font-bold text-foreground">Your order</h2>
            <ul className="mt-4 space-y-3">
              {items.map(({ product, quantity }) => (
                <li key={product.id} className="flex items-center gap-3">
                  <div className="relative size-12 shrink-0 overflow-hidden rounded-lg bg-secondary/50 p-1">
                    <Image
                      src={product.image || "/placeholder.svg"}
                      alt={product.name}
                      fill
                      className="object-contain"
                    />
                    <span className="absolute -right-1 -top-1 grid size-5 place-items-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
                      {quantity}
                    </span>
                  </div>
                  <span className="line-clamp-1 flex-1 text-sm text-foreground">{product.name}</span>
                  <span className="text-sm font-medium text-foreground">
                    {formatPrice(product.price * quantity)}
                  </span>
                </li>
              ))}
            </ul>

            <dl className="mt-5 space-y-2.5 border-t border-border pt-4 text-sm">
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
                <dt className="text-muted-foreground">Tax</dt>
                <dd className="font-medium text-foreground">{formatPrice(tax)}</dd>
              </div>
              <div className="flex justify-between border-t border-border pt-2.5 text-base">
                <dt className="font-semibold text-foreground">Total</dt>
                <dd className="font-bold text-foreground">{formatPrice(total)}</dd>
              </div>
            </dl>

            <button
              type="submit"
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-primary py-3 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.02]"
            >
              <CreditCard size={16} />
              Place order
            </button>
            <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
              <Lock size={12} />
              Secure encrypted payment
            </p>
          </div>
        </div>
      </form>
    </div>
  )
}

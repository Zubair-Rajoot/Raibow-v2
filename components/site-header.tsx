"use client"

import Link from "next/link"
import { useState } from "react"
import { Heart, Menu, Search, ShoppingCart, User, X } from "lucide-react"
import { Logo } from "@/components/logo"
import { useCart } from "@/components/cart-provider"
import { categories } from "@/lib/products"

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/products" },
  { label: "Deals", href: "/products" },
  { label: "Messages", href: "/messages" },
]

export function SiteHeader() {
  const { count } = useCart()
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Promo strip */}
      <div className="bg-primary text-primary-foreground">
        <div className="mx-auto flex h-9 max-w-7xl items-center justify-between px-4 text-xs">
          <p className="hidden sm:block">Free shipping on orders over $50 — Shop now</p>
          <div className="flex items-center gap-4">
            <Link href="/messages" className="hover:underline">
              Support
            </Link>
            <Link href="/login" className="hover:underline">
              Track order
            </Link>
          </div>
        </div>
      </div>

      {/* Main bar */}
      <div className="border-b border-border bg-card">
        <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4">
          <button
            type="button"
            className="grid size-9 place-items-center rounded-md border border-border lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>

          <Logo />

          <div className="relative ml-2 hidden flex-1 md:block">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
            />
            <input
              type="search"
              placeholder="Search for products, brands and more..."
              className="h-11 w-full rounded-full border border-border bg-secondary/60 pl-10 pr-4 text-sm outline-none focus:border-primary focus:bg-card"
            />
          </div>

          <nav className="ml-auto flex items-center gap-1">
            <Link
              href="/login"
              className="hidden items-center gap-2 rounded-full px-3 py-2 text-sm font-medium text-foreground hover:bg-secondary sm:flex"
            >
              <User size={20} />
              <span className="hidden lg:inline">Account</span>
            </Link>
            <Link
              href="/products"
              className="hidden size-10 place-items-center rounded-full text-foreground hover:bg-secondary sm:grid"
              aria-label="Wishlist"
            >
              <Heart size={20} />
            </Link>
            <Link
              href="/cart"
              className="relative grid size-10 place-items-center rounded-full text-foreground hover:bg-secondary"
              aria-label="Cart"
            >
              <ShoppingCart size={20} />
              {count > 0 && (
                <span className="absolute -right-0.5 -top-0.5 grid size-5 place-items-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
                  {count}
                </span>
              )}
            </Link>
          </nav>
        </div>

        {/* Category nav row */}
        <div className="border-t border-border">
          <div className="mx-auto hidden max-w-7xl items-center gap-6 px-4 lg:flex">
            {navLinks.map((l) => (
              <Link
                key={l.label}
                href={l.href}
                className="border-b-2 border-transparent py-3 text-sm font-medium text-foreground hover:border-primary hover:text-primary"
              >
                {l.label}
              </Link>
            ))}
            <span className="mx-1 h-4 w-px bg-border" />
            {categories.slice(0, 5).map((c) => (
              <Link
                key={c.name}
                href="/products"
                className="py-3 text-sm text-muted-foreground hover:text-primary"
              >
                {c.name}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="border-b border-border bg-card lg:hidden">
          <div className="mx-auto max-w-7xl space-y-1 px-4 py-3">
            <div className="relative mb-3 md:hidden">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
              />
              <input
                type="search"
                placeholder="Search products..."
                className="h-11 w-full rounded-full border border-border bg-secondary/60 pl-10 pr-4 text-sm outline-none"
              />
            </div>
            {[...navLinks, ...categories.map((c) => ({ label: c.name, href: "/products" }))].map(
              (l) => (
                <Link
                  key={l.label}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-md px-3 py-2 text-sm font-medium hover:bg-secondary"
                >
                  {l.label}
                </Link>
              ),
            )}
          </div>
        </div>
      )}
    </header>
  )
}

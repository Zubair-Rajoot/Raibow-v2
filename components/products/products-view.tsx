"use client"

import { useMemo, useState } from "react"
import { ChevronRight, SlidersHorizontal, X } from "lucide-react"
import Link from "next/link"
import { ProductCard } from "@/components/product-card"
import { brands, categories, products } from "@/lib/products"

const colorOptions = [
  { label: "Black", value: "#1d1d1f" },
  { label: "White", value: "#e5e7eb" },
  { label: "Blue", value: "#3b82f6" },
  { label: "Pink", value: "#f7c5cc" },
  { label: "Green", value: "#22c55e" },
]

const sortOptions = ["Popularity", "Price: Low to High", "Price: High to Low", "Newest"]

export function ProductsView() {
  const [selectedBrands, setSelectedBrands] = useState<string[]>([])
  const [selectedCats, setSelectedCats] = useState<string[]>([])
  const [selectedColor, setSelectedColor] = useState<string | null>(null)
  const [maxPrice, setMaxPrice] = useState(2100)
  const [sort, setSort] = useState(sortOptions[0])
  const [showFilters, setShowFilters] = useState(false)

  const toggle = (list: string[], value: string, setter: (v: string[]) => void) =>
    setter(list.includes(value) ? list.filter((v) => v !== value) : [...list, value])

  const filtered = useMemo(() => {
    let list = products.filter((p) => {
      if (selectedBrands.length && !selectedBrands.includes(p.brand)) return false
      if (selectedCats.length && !selectedCats.includes(p.category)) return false
      if (selectedColor && !(p.colors ?? []).includes(selectedColor)) return false
      if (p.price > maxPrice) return false
      return true
    })
    if (sort === "Price: Low to High") list = [...list].sort((a, b) => a.price - b.price)
    if (sort === "Price: High to Low") list = [...list].sort((a, b) => b.price - a.price)
    if (sort === "Newest")
      list = [...list].sort((a, b) => (b.badge === "New" ? 1 : 0) - (a.badge === "New" ? 1 : 0))
    return list
  }, [selectedBrands, selectedCats, selectedColor, maxPrice, sort])

  const clearAll = () => {
    setSelectedBrands([])
    setSelectedCats([])
    setSelectedColor(null)
    setMaxPrice(2100)
  }

  const sidebar = (
    <div className="space-y-7">
      <div>
        <div className="flex items-center justify-between">
          <h3 className="font-heading font-semibold text-foreground">Filters</h3>
          <button onClick={clearAll} className="text-xs font-medium text-primary hover:underline">
            Clear all
          </button>
        </div>
      </div>

      <FilterGroup title="Category">
        {categories.map((c) => (
          <label key={c.name} className="flex cursor-pointer items-center gap-2.5 text-sm">
            <input
              type="checkbox"
              checked={selectedCats.includes(c.name)}
              onChange={() => toggle(selectedCats, c.name, setSelectedCats)}
              className="size-4 accent-[var(--primary)]"
            />
            <span className="text-foreground">{c.name}</span>
          </label>
        ))}
      </FilterGroup>

      <FilterGroup title="Brand">
        {brands.map((b) => (
          <label key={b} className="flex cursor-pointer items-center gap-2.5 text-sm">
            <input
              type="checkbox"
              checked={selectedBrands.includes(b)}
              onChange={() => toggle(selectedBrands, b, setSelectedBrands)}
              className="size-4 accent-[var(--primary)]"
            />
            <span className="text-foreground">{b}</span>
          </label>
        ))}
      </FilterGroup>

      <FilterGroup title="Color">
        <div className="flex flex-wrap gap-2.5">
          {colorOptions.map((c) => (
            <button
              key={c.value}
              onClick={() => setSelectedColor(selectedColor === c.value ? null : c.value)}
              aria-label={c.label}
              className={`size-7 rounded-full border-2 transition-transform hover:scale-110 ${
                selectedColor === c.value ? "border-primary" : "border-border"
              }`}
              style={{ backgroundColor: c.value }}
            />
          ))}
        </div>
      </FilterGroup>

      <FilterGroup title="Price range">
        <input
          type="range"
          min={100}
          max={2100}
          step={50}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="w-full accent-[var(--primary)]"
        />
        <div className="flex justify-between text-xs text-muted-foreground">
          <span>$100</span>
          <span className="font-medium text-foreground">Up to ${maxPrice}</span>
        </div>
      </FilterGroup>
    </div>
  )

  return (
    <div className="mx-auto max-w-7xl px-4 py-6">
      {/* Breadcrumb */}
      <nav className="mb-4 flex items-center gap-1 text-sm text-muted-foreground">
        <Link href="/" className="hover:text-primary">
          Home
        </Link>
        <ChevronRight size={14} />
        <span className="font-medium text-foreground">Electronics</span>
      </nav>

      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl font-bold text-foreground">Electronics</h1>
          <p className="text-sm text-muted-foreground">{filtered.length} products found</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowFilters(true)}
            className="flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-medium lg:hidden"
          >
            <SlidersHorizontal size={16} />
            Filters
          </button>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="rounded-full border border-border bg-card px-4 py-2 text-sm font-medium outline-none focus:border-primary"
          >
            {sortOptions.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex gap-8">
        <aside className="hidden w-60 shrink-0 lg:block">
          <div className="sticky top-28 rounded-2xl border border-border bg-card p-5">{sidebar}</div>
        </aside>

        <div className="flex-1">
          {filtered.length === 0 ? (
            <div className="grid h-64 place-items-center rounded-2xl border border-dashed border-border text-muted-foreground">
              No products match your filters.
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
              {filtered.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}

          {/* Pagination */}
          <div className="mt-10 flex items-center justify-center gap-1.5">
            {[1, 2, 3].map((n) => (
              <button
                key={n}
                className={`size-9 rounded-lg text-sm font-medium ${
                  n === 1
                    ? "bg-primary text-primary-foreground"
                    : "border border-border text-foreground hover:border-primary"
                }`}
              >
                {n}
              </button>
            ))}
            <button className="rounded-lg border border-border px-3 py-2 text-sm font-medium text-foreground hover:border-primary">
              Next
            </button>
          </div>
        </div>
      </div>

      {/* Mobile filter drawer */}
      {showFilters && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-foreground/40" onClick={() => setShowFilters(false)} />
          <div className="absolute left-0 top-0 h-full w-80 max-w-[85%] overflow-y-auto bg-card p-5">
            <div className="mb-4 flex items-center justify-between">
              <span className="font-heading font-semibold">Filters</span>
              <button onClick={() => setShowFilters(false)} aria-label="Close filters">
                <X size={20} />
              </button>
            </div>
            {sidebar}
          </div>
        </div>
      )}
    </div>
  )
}

function FilterGroup({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="border-t border-border pt-5">
      <h4 className="mb-3 text-sm font-semibold text-foreground">{title}</h4>
      <div className="space-y-2.5">{children}</div>
    </div>
  )
}

import Link from "next/link"
import Image from "next/image"

const brands = [
  { name: "iPhone", image: "/products/iphone.png" },
  { name: "Dell", image: "/products/laptop.png" },
  { name: "Realme", image: "/products/galaxy.png" },
]

export function TopBrands() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-8">
      <div className="mb-5 flex items-center justify-between">
        <h2 className="font-heading text-xl font-bold text-foreground">Top Brands</h2>
        <Link href="/products" className="text-sm font-medium text-primary hover:underline">
          View All
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {brands.map((b) => (
          <Link
            key={b.name}
            href="/products"
            className="relative overflow-hidden rounded-2xl border border-border bg-card p-0"
          >
            <div className="relative h-40 w-full">
              <Image src={b.image} alt={b.name} fill className="object-cover" />
            </div>
            <div className="absolute left-4 top-4 rounded-full bg-black/60 px-3 py-1 text-xs font-semibold text-white">{b.name.toUpperCase()}</div>
            <div className="absolute left-4 bottom-4 text-sm font-medium text-white">UP TO 10% OFF</div>
          </Link>
        ))}
      </div>
    </section>
  )
}

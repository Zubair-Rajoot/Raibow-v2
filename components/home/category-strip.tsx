import Link from "next/link"
import Image from "next/image"

const cats = [
  { name: "Electronics", img: "/products/iphone.png" },
  { name: "Groceries", img: "/products/galaxy.png" },
  { name: "Clothing", img: "/products/sneaker.png" },
  { name: "Beauty", img: "/products/galaxy.png" },
  { name: "Furniture", img: "/products/laptop.png" },
  { name: "Sports", img: "/products/headphones.png" },
  { name: "Kids", img: "/products/iphone.png" },
]

export function CategoryStrip() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10">
      <div className="mb-5 flex items-center justify-between">
        <h2 className="font-heading text-xl font-bold text-foreground">Categories</h2>
        <Link href="/products" className="text-sm font-medium text-primary hover:underline">
          View All
        </Link>
      </div>

      <div className="flex items-center gap-6 overflow-x-auto px-2">
        {cats.map((c) => (
          <Link
            key={c.name}
            href="/products"
            className="group flex w-36 flex-col items-center gap-3"
          >
            <div className="relative">
              <div className="absolute -inset-0.5 rounded-full bg-primary/10 blur-sm" />
              <div className="relative z-10 grid h-20 w-20 place-items-center rounded-full border-2 border-primary bg-white">
                <Image src={c.img} alt={c.name} width={64} height={64} className="object-contain p-1" />
              </div>
            </div>
            <span className="text-center text-sm font-medium text-foreground">{c.name}</span>
          </Link>
        ))}
      </div>
    </section>
  )
}

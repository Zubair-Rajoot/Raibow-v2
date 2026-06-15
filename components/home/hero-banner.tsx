import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

export function HeroBanner() {
  return (
    <section className="mx-auto max-w-7xl px-4 pt-6">
      <div className="grid gap-4 lg:grid-cols-3">
        {/* Main hero */}
        <div className="relative overflow-hidden rounded-3xl bg-primary lg:col-span-2">
          <div className="relative z-10 flex h-full flex-col justify-center gap-4 p-8 sm:p-12">
            <span className="w-fit rounded-full bg-primary-foreground/15 px-3 py-1 text-xs font-medium text-primary-foreground">
              Best deals of the season
            </span>
            <h1 className="font-heading text-4xl font-extrabold leading-tight text-primary-foreground text-balance sm:text-6xl">
              LAPTOP SALE
            </h1>
            <p className="max-w-sm uppercase text-sm font-semibold text-primary-foreground/90">
              UP TO 15% OFF ON ELECTRONICS
            </p>
            <Link
              href="/products"
              className="mt-2 inline-flex w-fit items-center gap-2 rounded-full bg-primary-foreground px-6 py-3 text-sm font-semibold text-primary transition-transform hover:scale-105"
            >
              Shop now
              <ArrowRight size={16} />
            </Link>
          </div>
          <div className="pointer-events-none absolute -right-6 bottom-0 h-3/4 w-1/2 sm:right-6">
            <Image
              src="/products/laptop.png"
              alt="Laptop on sale"
              fill
              className="object-contain object-bottom"
              priority
            />
          </div>
        </div>

        {/* Side promos */}
        <div className="grid gap-4">
          <div className="relative flex items-center overflow-hidden rounded-3xl border border-border bg-card p-6">
            <div className="relative z-10">
              <p className="text-xs font-medium text-primary">New arrival</p>
              <h3 className="font-heading mt-1 text-lg font-bold text-foreground">
                Smartwatches
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">From $199</p>
            </div>
            <div className="relative ml-auto size-24">
              <Image src="/products/watch.png" alt="Smartwatch" fill className="object-contain" />
            </div>
          </div>
          <div className="relative flex items-center overflow-hidden rounded-3xl bg-foreground p-6">
            <div className="relative z-10">
              <p className="text-xs font-medium text-background/70">Trending</p>
              <h3 className="font-heading mt-1 text-lg font-bold text-background">
                Headphones
              </h3>
              <p className="mt-1 text-sm text-background/70">Save up to 30%</p>
            </div>
            <div className="relative ml-auto size-24">
              <Image
                src="/products/headphones.png"
                alt="Headphones"
                fill
                className="object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

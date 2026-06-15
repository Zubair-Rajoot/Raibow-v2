import { Send } from "lucide-react"

export function Newsletter() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-12">
      <div className="overflow-hidden rounded-3xl bg-primary px-6 py-10 sm:px-12">
        <div className="flex flex-col items-center gap-6 text-center lg:flex-row lg:text-left">
          <div className="grid size-16 shrink-0 place-items-center rounded-2xl bg-primary-foreground/15 text-primary-foreground">
            <Send size={28} />
          </div>
          <div className="flex-1">
            <h2 className="font-heading text-2xl font-bold text-primary-foreground text-balance">
              Be the first to know about new deals
            </h2>
            <p className="mt-1 text-primary-foreground/80">
              Subscribe to our newsletter and get exclusive offers, discounts and product updates.
            </p>
          </div>
          <form className="flex w-full max-w-md gap-2">
            <input
              type="email"
              required
              placeholder="Enter your email"
              className="h-12 flex-1 rounded-full border-0 bg-primary-foreground px-5 text-sm text-foreground outline-none"
            />
            <button
              type="submit"
              className="h-12 rounded-full bg-foreground px-6 text-sm font-semibold text-background transition-transform hover:scale-105"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}

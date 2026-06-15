import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { CheckoutView } from "@/components/checkout/checkout-view"

export default function CheckoutPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        <CheckoutView />
      </main>
      <SiteFooter />
    </div>
  )
}

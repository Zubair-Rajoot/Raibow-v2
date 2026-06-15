import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { MessagesView } from "@/components/messages/messages-view"

export default function MessagesPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        <MessagesView />
      </main>
      <SiteFooter />
    </div>
  )
}

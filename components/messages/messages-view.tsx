"use client"

import { useState } from "react"
import { Phone, Search, Send, Video } from "lucide-react"

type Message = { id: number; from: "me" | "them"; text: string; time: string }

type Conversation = {
  id: string
  name: string
  avatar: string
  last: string
  time: string
  unread?: number
  online?: boolean
  messages: Message[]
}

const conversations: Conversation[] = [
  {
    id: "support",
    name: "Rainbow Support",
    avatar: "RS",
    last: "Your order has been shipped!",
    time: "now",
    unread: 2,
    online: true,
    messages: [
      { id: 1, from: "them", text: "Hi! Thanks for shopping with Rainbow. How can we help?", time: "10:01" },
      { id: 2, from: "me", text: "Hey, I wanted to check on my iPhone 13 order.", time: "10:02" },
      { id: 3, from: "them", text: "Sure! Your order #RB-2048 is being prepared.", time: "10:03" },
      { id: 4, from: "them", text: "Your order has been shipped! It will arrive in 2 days.", time: "10:05" },
    ],
  },
  {
    id: "sarah",
    name: "Sarah Miller",
    avatar: "SM",
    last: "Is the MacBook still available?",
    time: "9:40",
    online: true,
    messages: [
      { id: 1, from: "them", text: "Is the MacBook still available?", time: "9:40" },
      { id: 2, from: "me", text: "Yes it is! Want me to reserve one?", time: "9:42" },
    ],
  },
  {
    id: "david",
    name: "David Chen",
    avatar: "DC",
    last: "Thanks for the fast delivery 👍",
    time: "Yesterday",
    messages: [{ id: 1, from: "them", text: "Thanks for the fast delivery!", time: "Yesterday" }],
  },
  {
    id: "emma",
    name: "Emma Watson",
    avatar: "EW",
    last: "Do you ship internationally?",
    time: "Mon",
    messages: [{ id: 1, from: "them", text: "Do you ship internationally?", time: "Mon" }],
  },
]

export function MessagesView() {
  const [activeId, setActiveId] = useState(conversations[0].id)
  const [drafts, setDrafts] = useState<Record<string, Message[]>>({})
  const [input, setInput] = useState("")

  const active = conversations.find((c) => c.id === activeId)!
  const messages = [...active.messages, ...(drafts[activeId] ?? [])]

  const send = () => {
    if (!input.trim()) return
    setDrafts((prev) => ({
      ...prev,
      [activeId]: [
        ...(prev[activeId] ?? []),
        {
          id: Date.now(),
          from: "me",
          text: input,
          time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        },
      ],
    }))
    setInput("")
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-6">
      <h1 className="font-heading mb-4 text-2xl font-bold text-foreground">Messages</h1>
      <div className="grid h-[70vh] overflow-hidden rounded-2xl border border-border bg-card md:grid-cols-[320px_1fr]">
        {/* Conversation list */}
        <aside className="hidden flex-col border-r border-border md:flex">
          <div className="border-b border-border p-4">
            <div className="relative">
              <Search
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
              />
              <input
                placeholder="Search conversations"
                className="h-10 w-full rounded-full border border-border bg-secondary/50 pl-9 pr-4 text-sm outline-none focus:border-primary"
              />
            </div>
          </div>
          <div className="flex-1 overflow-y-auto">
            {conversations.map((c) => (
              <button
                key={c.id}
                onClick={() => setActiveId(c.id)}
                className={`flex w-full items-center gap-3 border-b border-border px-4 py-3 text-left transition-colors hover:bg-secondary/50 ${
                  activeId === c.id ? "bg-accent" : ""
                }`}
              >
                <div className="relative">
                  <span className="grid size-11 place-items-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
                    {c.avatar}
                  </span>
                  {c.online && (
                    <span className="absolute bottom-0 right-0 size-3 rounded-full border-2 border-card bg-success" />
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between">
                    <span className="truncate font-medium text-foreground">{c.name}</span>
                    <span className="text-xs text-muted-foreground">{c.time}</span>
                  </div>
                  <p className="truncate text-sm text-muted-foreground">{c.last}</p>
                </div>
                {c.unread && (
                  <span className="grid size-5 place-items-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
                    {c.unread}
                  </span>
                )}
              </button>
            ))}
          </div>
        </aside>

        {/* Chat thread */}
        <section className="flex flex-col">
          <div className="flex items-center justify-between border-b border-border px-5 py-3">
            <div className="flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
                {active.avatar}
              </span>
              <div>
                <p className="font-medium text-foreground">{active.name}</p>
                <p className="text-xs text-success">{active.online ? "Online" : "Offline"}</p>
              </div>
            </div>
            <div className="flex items-center gap-1 text-muted-foreground">
              <button className="grid size-9 place-items-center rounded-full hover:bg-secondary" aria-label="Call">
                <Phone size={18} />
              </button>
              <button className="grid size-9 place-items-center rounded-full hover:bg-secondary" aria-label="Video">
                <Video size={18} />
              </button>
            </div>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto bg-secondary/30 p-5">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex ${m.from === "me" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[75%] rounded-2xl px-4 py-2.5 text-sm ${
                    m.from === "me"
                      ? "rounded-br-sm bg-primary text-primary-foreground"
                      : "rounded-bl-sm bg-card text-foreground"
                  }`}
                >
                  <p>{m.text}</p>
                  <span
                    className={`mt-1 block text-[10px] ${
                      m.from === "me" ? "text-primary-foreground/70" : "text-muted-foreground"
                    }`}
                  >
                    {m.time}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="border-t border-border p-3">
            <form
              onSubmit={(e) => {
                e.preventDefault()
                send()
              }}
              className="flex items-center gap-2"
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type a message..."
                className="h-11 flex-1 rounded-full border border-border bg-secondary/50 px-4 text-sm outline-none focus:border-primary"
              />
              <button
                type="submit"
                className="grid size-11 place-items-center rounded-full bg-primary text-primary-foreground transition-transform hover:scale-105"
                aria-label="Send message"
              >
                <Send size={18} />
              </button>
            </form>
          </div>
        </section>
      </div>
    </div>
  )
}

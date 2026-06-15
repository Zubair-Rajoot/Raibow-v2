import Link from "next/link"

export function Logo({ className = "", invert = false }: { className?: string; invert?: boolean }) {
  return (
    <Link href="/" className={`flex items-center gap-2 ${className}`}>
      <span
        className={`grid size-8 place-items-center rounded-lg ${
          invert ? "bg-primary-foreground" : "bg-primary"
        }`}
      >
        <span
          className={`size-4 rounded-full ${invert ? "bg-primary" : "bg-primary-foreground"}`}
          style={{
            background: invert
              ? "conic-gradient(#ef4444,#f59e0b,#22c55e,#3b82f6,#a855f7,#ef4444)"
              : "conic-gradient(#fca5a5,#fde68a,#86efac,#93c5fd,#d8b4fe,#fca5a5)",
          }}
        />
      </span>
      <span
        className={`font-heading text-xl font-extrabold tracking-tight ${
          invert ? "text-primary-foreground" : "text-foreground"
        }`}
      >
        Rainbow
      </span>
    </Link>
  )
}

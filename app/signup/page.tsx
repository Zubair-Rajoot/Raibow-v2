"use client"

import Link from "next/link"
import { Eye, Mail, Lock, User, UserPlus } from "lucide-react"
import { Logo } from "@/components/logo"

export default function SignupPage() {
  return (
    <main className="grid min-h-screen lg:grid-cols-2">
      {/* Blue panel */}
      <div className="relative order-first hidden items-center justify-center overflow-hidden bg-primary p-12 lg:flex">
        <div className="relative z-10 max-w-sm text-center text-primary-foreground">
          <span className="mx-auto grid size-20 place-items-center rounded-3xl bg-primary-foreground/15">
            <UserPlus size={40} />
          </span>
          <h2 className="font-heading mt-6 text-3xl font-bold text-balance">Come join us!</h2>
          <p className="mt-3 text-primary-foreground/80">
            Create an account to enjoy faster checkout, order tracking and members-only offers.
          </p>
        </div>
        <div className="absolute -right-16 -top-16 size-64 rounded-full bg-primary-foreground/10" />
        <div className="absolute -bottom-20 -left-10 size-72 rounded-full bg-primary-foreground/10" />
      </div>

      {/* Form */}
      <div className="flex flex-col px-6 py-8 sm:px-12 lg:px-20">
        <Logo />
        <div className="flex flex-1 flex-col justify-center py-10">
          <div className="mx-auto w-full max-w-sm">
            <h1 className="font-heading text-3xl font-bold text-foreground">Sign up</h1>
            <p className="mt-2 text-muted-foreground">
              Create your free Rainbow account in seconds.
            </p>

            <form
              className="mt-8 space-y-4"
              onSubmit={(e) => {
                e.preventDefault()
              }}
            >
              <label className="block">
                <span className="mb-1.5 block text-sm font-medium text-foreground">Full name</span>
                <div className="relative">
                  <User
                    size={18}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground"
                  />
                  <input
                    required
                    placeholder="John Doe"
                    className="h-12 w-full rounded-xl border border-border bg-card pl-11 pr-4 text-sm outline-none focus:border-primary"
                  />
                </div>
              </label>

              <label className="block">
                <span className="mb-1.5 block text-sm font-medium text-foreground">Email</span>
                <div className="relative">
                  <Mail
                    size={18}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground"
                  />
                  <input
                    type="email"
                    required
                    placeholder="you@example.com"
                    className="h-12 w-full rounded-xl border border-border bg-card pl-11 pr-4 text-sm outline-none focus:border-primary"
                  />
                </div>
              </label>

              <label className="block">
                <span className="mb-1.5 block text-sm font-medium text-foreground">Password</span>
                <div className="relative">
                  <Lock
                    size={18}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground"
                  />
                  <input
                    type="password"
                    required
                    placeholder="Create a password"
                    className="h-12 w-full rounded-xl border border-border bg-card pl-11 pr-11 text-sm outline-none focus:border-primary"
                  />
                  <Eye
                    size={18}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground"
                  />
                </div>
              </label>

              <label className="flex items-start gap-2 text-sm text-muted-foreground">
                <input type="checkbox" required className="mt-0.5 size-4 accent-[var(--primary)]" />
                <span>
                  I agree to the{" "}
                  <Link href="#" className="font-medium text-primary hover:underline">
                    Terms
                  </Link>{" "}
                  and{" "}
                  <Link href="#" className="font-medium text-primary hover:underline">
                    Privacy Policy
                  </Link>
                </span>
              </label>

              <button
                type="submit"
                className="h-12 w-full rounded-xl bg-primary text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.01]"
              >
                Create account
              </button>
            </form>

            <p className="mt-6 text-center text-sm text-muted-foreground">
              Already have an account?{" "}
              <Link href="/login" className="font-semibold text-primary hover:underline">
                Login
              </Link>
            </p>
          </div>
        </div>
      </div>
    </main>
  )
}

"use client"

import Link from "next/link"
import { Eye, Mail, Lock, Sparkles } from "lucide-react"
import { Logo } from "@/components/logo"

export default function LoginPage() {
  return (
    <main className="grid min-h-screen lg:grid-cols-2">
      {/* Form */}
      <div className="flex flex-col px-6 py-8 sm:px-12 lg:px-20">
        <Logo />
        <div className="flex flex-1 flex-col justify-center py-10">
          <div className="mx-auto w-full max-w-sm">
            <h1 className="font-heading text-3xl font-bold text-foreground">Login</h1>
            <p className="mt-2 text-muted-foreground">
              Welcome back! Please enter your details to sign in.
            </p>

            <form
              className="mt-8 space-y-4"
              onSubmit={(e) => {
                e.preventDefault()
              }}
            >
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
                    placeholder="••••••••"
                    className="h-12 w-full rounded-xl border border-border bg-card pl-11 pr-11 text-sm outline-none focus:border-primary"
                  />
                  <Eye
                    size={18}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground"
                  />
                </div>
              </label>

              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center gap-2 text-muted-foreground">
                  <input type="checkbox" className="size-4 accent-[var(--primary)]" />
                  Remember me
                </label>
                <Link href="#" className="font-medium text-primary hover:underline">
                  Forgot password?
                </Link>
              </div>

              <button
                type="submit"
                className="h-12 w-full rounded-xl bg-primary text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.01]"
              >
                Sign in
              </button>
            </form>

            <p className="mt-6 text-center text-sm text-muted-foreground">
              Don&apos;t have an account?{" "}
              <Link href="/signup" className="font-semibold text-primary hover:underline">
                Sign up
              </Link>
            </p>
          </div>
        </div>
      </div>

      {/* Blue welcome panel */}
      <div className="relative hidden items-center justify-center overflow-hidden bg-primary p-12 lg:flex">
        <div className="relative z-10 max-w-sm text-center text-primary-foreground">
          <span className="mx-auto grid size-20 place-items-center rounded-3xl bg-primary-foreground/15">
            <Sparkles size={40} />
          </span>
          <h2 className="font-heading mt-6 text-3xl font-bold text-balance">Welcome Back!</h2>
          <p className="mt-3 text-primary-foreground/80">
            Sign in to access your orders, wishlist and exclusive member deals at Rainbow.
          </p>
        </div>
        <div className="absolute -left-16 -top-16 size-64 rounded-full bg-primary-foreground/10" />
        <div className="absolute -bottom-20 -right-10 size-72 rounded-full bg-primary-foreground/10" />
      </div>
    </main>
  )
}

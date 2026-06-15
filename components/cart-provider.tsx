"use client"

import { createContext, useContext, useMemo, useState, type ReactNode } from "react"
import { products, type Product } from "@/lib/products"

export type CartItem = {
  product: Product
  quantity: number
}

type CartContextValue = {
  items: CartItem[]
  count: number
  subtotal: number
  addItem: (product: Product, quantity?: number) => void
  removeItem: (id: string) => void
  updateQuantity: (id: string, quantity: number) => void
  clear: () => void
}

const CartContext = createContext<CartContextValue | null>(null)

const seedFrom = (product: Product, quantity: number): CartItem => ({ product, quantity })

const defaultSeed: CartItem[] = [
  { product: products[0], quantity: 1 },
  { product: products[4], quantity: 2 },
]

export function CartProvider({
  children,
  seed = defaultSeed,
}: {
  children: ReactNode
  seed?: CartItem[]
}) {
  const [items, setItems] = useState<CartItem[]>(seed)

  const addItem = (product: Product, quantity = 1) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.product.id === product.id)
      if (existing) {
        return prev.map((i) =>
          i.product.id === product.id ? { ...i, quantity: i.quantity + quantity } : i,
        )
      }
      return [...prev, seedFrom(product, quantity)]
    })
  }

  const removeItem = (id: string) =>
    setItems((prev) => prev.filter((i) => i.product.id !== id))

  const updateQuantity = (id: string, quantity: number) =>
    setItems((prev) =>
      prev.map((i) => (i.product.id === id ? { ...i, quantity: Math.max(1, quantity) } : i)),
    )

  const clear = () => setItems([])

  const value = useMemo<CartContextValue>(() => {
    const count = items.reduce((sum, i) => sum + i.quantity, 0)
    const subtotal = items.reduce((sum, i) => sum + i.product.price * i.quantity, 0)
    return { items, count, subtotal, addItem, removeItem, updateQuantity, clear }
  }, [items])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error("useCart must be used within a CartProvider")
  return ctx
}

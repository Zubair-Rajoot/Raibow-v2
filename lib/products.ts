export type Product = {
  id: string
  name: string
  brand: string
  category: string
  price: number
  oldPrice?: number
  discount?: number
  rating: number
  reviews: number
  image: string
  colors?: string[]
  badge?: "Sale" | "New" | "Hot"
}

export const categories = [
  { name: "Phones", icon: "Smartphone" },
  { name: "Laptops", icon: "Laptop" },
  { name: "Watches", icon: "Watch" },
  { name: "Cameras", icon: "Camera" },
  { name: "Headphones", icon: "Headphones" },
  { name: "Gaming", icon: "Gamepad2" },
  { name: "TV & Audio", icon: "Tv" },
  { name: "Accessories", icon: "Mouse" },
]

export const products: Product[] = [
  {
    id: "iphone-13-128gb",
    name: "Apple iPhone 13 - 128GB",
    brand: "Apple",
    category: "Phones",
    price: 799,
    oldPrice: 899,
    discount: 11,
    rating: 4.8,
    reviews: 320,
    image: "/products/iphone.png",
    colors: ["#f7c5cc", "#1d1d1f", "#3b82f6", "#e5e7eb"],
    badge: "Hot",
  },
  {
    id: "galaxy-s22-ultra",
    name: "Samsung Galaxy S22 Ultra",
    brand: "Samsung",
    category: "Phones",
    price: 999,
    oldPrice: 1199,
    discount: 17,
    rating: 4.7,
    reviews: 210,
    image: "/products/galaxy.png",
    colors: ["#1d1d1f", "#3b82f6", "#22c55e"],
    badge: "Sale",
  },
  {
    id: "macbook-pro-14",
    name: "MacBook Pro 14-inch M3",
    brand: "Apple",
    category: "Laptops",
    price: 1899,
    oldPrice: 2099,
    discount: 10,
    rating: 4.9,
    reviews: 158,
    image: "/products/laptop.png",
    colors: ["#9ca3af", "#1d1d1f"],
    badge: "New",
  },
  {
    id: "galaxy-watch-5",
    name: "Samsung Galaxy Watch 5",
    brand: "Samsung",
    category: "Watches",
    price: 279,
    oldPrice: 329,
    discount: 15,
    rating: 4.6,
    reviews: 96,
    image: "/products/watch.png",
    colors: ["#1d1d1f", "#f59e0b"],
    badge: "Sale",
  },
  {
    id: "sony-wh-1000xm5",
    name: "Sony WH-1000XM5 Headphones",
    brand: "Sony",
    category: "Headphones",
    price: 349,
    oldPrice: 399,
    discount: 13,
    rating: 4.8,
    reviews: 412,
    image: "/products/headphones.png",
    colors: ["#1d1d1f", "#e5e7eb"],
    badge: "Hot",
  },
  {
    id: "nike-air-runner",
    name: "Nike Air Runner Sneakers",
    brand: "Nike",
    category: "Accessories",
    price: 129,
    oldPrice: 169,
    discount: 24,
    rating: 4.5,
    reviews: 73,
    image: "/products/sneaker.png",
    colors: ["#1d1d1f", "#e5e7eb"],
    badge: "Sale",
  },
  {
    id: "iphone-14-pro",
    name: "Apple iPhone 14 Pro - 256GB",
    brand: "Apple",
    category: "Phones",
    price: 1099,
    oldPrice: 1199,
    discount: 8,
    rating: 4.9,
    reviews: 540,
    image: "/products/iphone.png",
    colors: ["#1d1d1f", "#f7c5cc", "#a78bfa"],
    badge: "New",
  },
  {
    id: "dell-xps-15",
    name: "Dell XPS 15 Laptop",
    brand: "Dell",
    category: "Laptops",
    price: 1499,
    oldPrice: 1699,
    discount: 12,
    rating: 4.6,
    reviews: 88,
    image: "/products/laptop.png",
    colors: ["#9ca3af", "#1d1d1f"],
    badge: "Sale",
  },
  {
    id: "apple-watch-9",
    name: "Apple Watch Series 9",
    brand: "Apple",
    category: "Watches",
    price: 429,
    oldPrice: 459,
    discount: 7,
    rating: 4.8,
    reviews: 265,
    image: "/products/watch.png",
    colors: ["#1d1d1f", "#ef4444", "#3b82f6"],
    badge: "Hot",
  },
  {
    id: "bose-quietcomfort",
    name: "Bose QuietComfort Ultra",
    brand: "Bose",
    category: "Headphones",
    price: 299,
    oldPrice: 379,
    discount: 21,
    rating: 4.7,
    reviews: 134,
    image: "/products/headphones.png",
    colors: ["#1d1d1f", "#e5e7eb"],
    badge: "Sale",
  },
  {
    id: "galaxy-a53",
    name: "Samsung Galaxy A53 5G",
    brand: "Samsung",
    category: "Phones",
    price: 449,
    oldPrice: 499,
    discount: 10,
    rating: 4.4,
    reviews: 61,
    image: "/products/galaxy.png",
    colors: ["#1d1d1f", "#3b82f6"],
  },
  {
    id: "adidas-ultraboost",
    name: "Adidas Ultraboost Light",
    brand: "Adidas",
    category: "Accessories",
    price: 159,
    oldPrice: 189,
    discount: 16,
    rating: 4.6,
    reviews: 49,
    image: "/products/sneaker.png",
    colors: ["#1d1d1f", "#e5e7eb"],
    badge: "New",
  },
]

export const brands = ["Apple", "Samsung", "Dell", "Sony", "Bose", "Nike", "Adidas"]

export function getProduct(id: string) {
  return products.find((p) => p.id === id)
}

export function formatPrice(value: number) {
  return `$${value.toLocaleString("en-US", { minimumFractionDigits: 0 })}`
}

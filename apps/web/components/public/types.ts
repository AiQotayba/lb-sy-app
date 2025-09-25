export interface Product {
  id: string
  name: string | { en: string; ar: string }
  description: string | { en: string; ar: string }
  price: number
  image?: string
  images?: string[]
  category: any
  isNew?: boolean
  isFeatured?: boolean
  rating?: number
  inStock?: boolean
  updatedAt?: string
}

export interface Category {
  id: string
  name: {
    en: string
    ar: string
  }
  slug: string
  image?: string
  productCount: number
} 
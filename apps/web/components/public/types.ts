export interface Product {
  id: string
  name: string
  description: string
  price: number
  image: string
  category: any
}

export interface Category {
  id: string
  name: string
  slug: string
  image?: string
  productCount: number
} 
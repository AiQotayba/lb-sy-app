import { Category, Product } from "@/components/public/types"

const BASE_API = process.env.NEXT_PUBLIC_BASE_API

export interface ProductsResponse {
  success: boolean
  data: Product[]
  message?: string
  status: number
}

export interface CategoriesResponse {
  success: boolean
  data: Category[]
  message?: string
  status: number
}

export const publicApi = {
  // جلب المنتجات المميزة
  getFeaturedProducts: async (limit: number = 6): Promise<ProductsResponse> => {
    const response = await fetch(`${BASE_API}/public/products?limit=${limit}&viewHome=true`)
    if (!response.ok) {
      throw new Error('فشل في تحميل المنتجات')
    }
    return response.json()
  },

  // جلب الفئات
  getCategories: async (limit: number = 4): Promise<CategoriesResponse> => {
    const response = await fetch(`${BASE_API}/public/categories?limit=${limit}`)
    if (!response.ok) {
      throw new Error('فشل في تحميل الفئات')
    }
    return response.json()
  }
} 
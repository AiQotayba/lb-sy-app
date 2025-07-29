"use client"

import { publicApi } from "@/lib/api/public"
import { useQuery } from "@tanstack/react-query"

export const usePublicData = () => {
  // جلب المنتجات المميزة
  const {
    data: productsData,
    isLoading: productsLoading,
    error: productsError,
    refetch: refetchProducts
  } = useQuery({
    queryKey: ['featured-products'],
    queryFn: () => publicApi.getFeaturedProducts(6),
    staleTime: 5 * 60 * 1000, // 5 دقائق
    retry: 2,
    refetchOnWindowFocus: false
  })

  // جلب الفئات
  const {
    data: categoriesData,
    isLoading: categoriesLoading,
    error: categoriesError,
    refetch: refetchCategories
  } = useQuery({
    queryKey: ['categories'],
    queryFn: () => publicApi.getCategories(100),
    staleTime: 10 * 60 * 1000, // 10 دقائق
    retry: 2,
    refetchOnWindowFocus: false
  })

  return {
    // المنتجات
    products: productsData?.data || [],
    productsLoading,
    productsError: productsError as Error | null,
    refetchProducts,
    
    // الفئات
    categories: categoriesData?.data || [],
    categoriesLoading,
    categoriesError: categoriesError as Error | null,
    refetchCategories,
    
    // حالة التحميل العامة
    isLoading: productsLoading || categoriesLoading,
    
    // إعادة تحميل جميع البيانات
    refetchAll: () => {
      refetchProducts()
      refetchCategories()
    }
  }
} 
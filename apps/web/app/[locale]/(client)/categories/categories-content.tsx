"use client"

import CategoryCard from "@/components/public/category-card";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useInfiniteQuery } from "@tanstack/react-query";
import { ArrowLeft, FolderOpen, Loader2, Package, Search } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

function CategoryCardSkeleton() {
  return (
    <div className="bg-white rounded-3xl p-8 text-center animate-pulse">
      <div className="relative mb-6">
        <div className="w-36 h-36 bg-gray-200 rounded-full mx-auto"></div>
      </div>
      <div className="space-y-3">
        <div className="h-6 bg-gray-200 rounded w-3/4 mx-auto"></div>
        <div className="h-4 bg-gray-200 rounded w-1/2 mx-auto"></div>
        <div className="flex justify-center mt-4">
          <div className="w-8 h-8 bg-gray-200 rounded-full"></div>
        </div>
      </div>
    </div>
  )
}

interface Category {
  id: string
  name: {
    en: string
    ar: string
  }
  slug: string
  image?: string
  productCount: number
  createdAt: string
  updatedAt: string
}

interface CategoriesResponse {
  data: Category[]
  meta: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
  message: string
  success: boolean
}

export default function CategoriesContent() {
  const [searchTerm, setSearchTerm] = useState("")
  const itemsPerPage = 12
  const t = useTranslations('categories')
  const tProductDetail = useTranslations('productDetail')
  const locale = useLocale()
  const { data, isLoading, error, fetchNextPage, hasNextPage, isFetchingNextPage } = useInfiniteQuery({
    queryKey: ['categories', searchTerm],
    queryFn: async ({ pageParam = 1 }) => {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_BASE_API}/public/categories?page=${pageParam}&limit=${itemsPerPage}&lang=ar${searchTerm ? `&search=${searchTerm}` : ''}`
      )
      if (!res.ok) {
        throw new Error('Failed to fetch categories')
      }
      const response = await res.json()
      return response as CategoriesResponse
    },
    getNextPageParam: (lastPage) => {
      if (!lastPage?.meta) return undefined
      if (lastPage.meta.page < lastPage.meta.totalPages) {
        return lastPage.meta.page + 1
      }
      return undefined
    },
    initialPageParam: 1,
  })

  const observerRef = useRef<HTMLDivElement | null>(null)
  const intersectionObserver = useRef<IntersectionObserver | null>(null)

  useEffect(() => {
    if (intersectionObserver.current) {
      intersectionObserver.current.disconnect()
    }

    intersectionObserver.current = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasNextPage && !isFetchingNextPage) {
          fetchNextPage()
        }
      },
      { threshold: 0.1 },
    )

    if (observerRef.current) {
      intersectionObserver.current.observe(observerRef.current)
    }

    return () => {
      if (intersectionObserver.current) {
        intersectionObserver.current.disconnect()
      }
    }
  }, [hasNextPage, isFetchingNextPage, fetchNextPage])

  const categories = data?.pages.flatMap(page => page.data) ?? []

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-red-50">
      <div className="container mx-auto px-4 py-12 max-w-7xl">
        {/* Header Section */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-[#E53935] to-[#b71c1c] text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg mb-6">
            <Package className="w-4 h-4" />
            <span>{t('title')}</span>
          </div>

          <h1 className="text-4xl md:text-5xl font-extrabold text-black mb-6"
            style={{ fontFamily: 'Tajawal, Cairo, sans-serif' }}>
            {t('title')}
          </h1>
          <p className="text-gray-700 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
            {t('description')}
          </p>
        </div>

        {/* Search Section */}
        <Card className="mb-12 bg-white/80 backdrop-blur-sm border-2 border-[#E53935]/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-[#E53935]">
              <Search className="h-5 w-5" />
              {t('search')}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="relative max-w-md mx-auto">
              <Search className="absolute right-3 top-3 h-4 w-4 text-gray-400" />
              <Input
                placeholder={t('searchPlaceholder')}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-4 pr-10 text-start"
                dir={locale === 'ar' ? 'rtl' : 'ltr'}
              />
            </div>
          </CardContent>
        </Card>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {isLoading
            ? Array.from({ length: itemsPerPage }).map((_, i) => <CategoryCardSkeleton key={i} />)
            : categories.map((category) => category.productCount > 0 && (
              <CategoryCard
                key={category.id}
                category={category}
                showBadge={true}
                showArrow={true}
                showProductCount={true}
              />
            ))}
        </div>

        {/* No Results */}
        {!isLoading && categories.length === 0 && (
          <div className="text-center py-16">
            <div className="bg-white rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6 shadow-lg">
              <FolderOpen className="h-10 w-10 text-[#E53935]" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">{t('noCategories')}</h3>
            <p className="text-gray-600 mb-6 max-w-md mx-auto">
              {t('noCategoriesDescription')}
            </p>
            <Button
              onClick={() => setSearchTerm("")}
              className="bg-gradient-to-r from-[#E53935] to-[#b71c1c] hover:from-[#b71c1c] hover:to-[#E53935] text-white font-bold px-6 py-3 rounded-full transition-all duration-300 transform hover:scale-105"
            >
              {t('clearSearch')}
            </Button>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="text-center py-16">
            <div className="bg-red-100 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6">
              <span className="text-3xl">❌</span>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">{t('error')}</h3>
            <p className="text-gray-600 mb-6">
              {t('errorDescription')}
            </p>
            <Button
              onClick={() => window.location.reload()}
              className="bg-gradient-to-r from-[#E53935] to-[#b71c1c] hover:from-[#b71c1c] hover:to-[#E53935] text-white font-bold px-6 py-3 rounded-full transition-all duration-300 transform hover:scale-105"
            >
              {t('retry')}
            </Button>
          </div>
        )}

        {/* Infinite Scroll Sentinel / Loading More */}
        {hasNextPage && (
          <div ref={observerRef} className="text-center mt-12">
            {isFetchingNextPage && (
              <div className="flex items-center justify-center gap-3">
                <Loader2 className="h-6 w-6 animate-spin text-[#E53935]" />
                <span className="text-gray-600">{t('loadingMore')}</span>
              </div>
            )}
          </div>
        )}

        {/* Back to Home */}
        <div className="text-center mt-16">
          <Link
            href="/"
            className="flex rtl:flex-row-reverse w-max mx-auto items-center gap-3 bg-white hover:bg-gray-50 text-[#E53935] font-bold px-6 py-3 rounded-full border-2 border-[#E53935] transition-all duration-300 transform hover:scale-105 shadow-lg"
          >
            <ArrowLeft className="w-5 h-5 rtl:rotate-180" />
            <span>{t('backToHome')}</span>
          </Link>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="fixed top-20 left-10 w-16 h-16 bg-gradient-to-r from-[#E53935] to-[#b71c1c] rounded-full opacity-10 animate-pulse pointer-events-none"></div>
      <div className="fixed bottom-20 right-10 w-12 h-12 bg-gradient-to-r from-[#b71c1c] to-[#E53935] rounded-full opacity-10 animate-pulse pointer-events-none" style={{ animationDelay: '1s' }}></div>
    </div>
  )
}

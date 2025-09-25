"use client"

import ProductCard from "@/components/product/card"
import { BreadcrumbJSONLD } from "@/components/seo"
import { Pagination } from "@/components/shared/pagination"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { useQuery } from "@tanstack/react-query"
import { ArrowLeft, ArrowRight, ChevronLeft, FolderOpen, Home, Package, Search } from "lucide-react"
import { useLocale, useTranslations } from "next-intl"
import Link from "next/link"
import { useEffect, useState } from "react"

interface Product {
  _id: string
  id: string
  name: string
  description: string
  images: string[]
  isFeatured: boolean
  price: number
  category: string
}

interface Category {
  _id: string
  name: {
    en: string
    ar: string
  }
  slug: string
  image: string
  createdAt: string
  updatedAt: string
}

interface CategoryResponse {
  success: boolean
  message: string
  data: {
    category: Category
    products: Product[]
    pagination: {
      page: number
      limit: number
      total: number
      totalPages: number
    }
  }
}

interface CategoryDetailContentProps {
  slug: string
}

export default function CategoryDetailContent({ slug }: CategoryDetailContentProps) {
  const [searchTerm, setSearchTerm] = useState("")
  const [currentPage, setCurrentPage] = useState(1)
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState("")
  const itemsPerPage = 12
  const t = useTranslations('categoryDetail')
  const locale = useLocale()
  // Debounce search term
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm)
      setCurrentPage(1) // Reset page on search
    }, 500)

    return () => clearTimeout(timer)
  }, [searchTerm])

  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ['category', slug, currentPage, debouncedSearchTerm],
    queryFn: async () => {
      // Try to get the current locale from the URL or use Arabic as default
      const currentLocale = typeof window !== 'undefined' ? window.location.pathname.split('/')[1] : 'ar'
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_BASE_API}/public/categories/${slug}?page=${currentPage}&limit=${itemsPerPage}&lang=${currentLocale}${debouncedSearchTerm ? `&search=${debouncedSearchTerm}` : ''}`
      )
      if (!res.ok) {
        throw new Error('Failed to fetch category data')
      }
      const response = await res.json()
      return response as CategoryResponse
    },
    retry: 2,
    staleTime: 5 * 60 * 1000, // 5 minutes
  })

  const handlePageChange = (page: number) => setCurrentPage(page)

  const category = data?.data?.category
  const products = data?.data?.products ?? []
  const totalPages = data?.data?.pagination?.totalPages ?? 1
  const totalProducts = data?.data?.pagination?.total ?? 0

  // Helper function to get category name
  const getCategoryName = (category: Category | undefined) => {
    if (!category) return t('loading')
    // Try to get the current locale from the URL or use Arabic as default
    const currentLocale = typeof window !== 'undefined' ? window.location.pathname.split('/')[1] : 'ar'
    return currentLocale === 'ar' ? (category.name?.ar || category.name?.en || t('category')) : (category.name?.en || category.name?.ar || t('category'))
  }

  const breadcrumbItems = [
    { name: t('home'), url: "/" },
    { name: t('categories'), url: "/categories" },
    { name: getCategoryName(category), url: `/categories/${slug}` }
  ]

  return (
    <>
      {/* JSON-LD Structured Data */}
      <BreadcrumbJSONLD items={breadcrumbItems} />

      <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-red-50">
        <div className="container mx-auto px-4 py-8 max-w-7xl">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm text-gray-600 mb-6" >
            <Link href="/" className="hover:text-[#E53935] flex items-center gap-1 transition-colors">
              <Home className="w-4 h-4" />
              {t('home')}
            </Link>
            <ChevronLeft className="w-4 h-4 ltr:rotate-180" />
            <Link href="/categories" className="hover:text-[#E53935] transition-colors">
              {t('categories')}
            </Link>
            <ChevronLeft className="w-4 h-4 ltr:rotate-180" />
            <span className="text-gray-900 font-medium">{getCategoryName(category)}</span>
          </div>

          {/* Back Button */}
          <Button
            variant="outline"
            className="mb-6 bg-white/80 backdrop-blur-sm border-[#E53935] text-[#E53935] hover:bg-[#E53935] hover:text-white transition-all duration-300"
            asChild
          >
            <Link href="/categories">
              <ArrowRight className="ml-2 h-4 w-4 ltr:rotate-180" />
              {t('backToCategories')}
            </Link>
          </Button>

          {/* Unified Category Card with All Elements */}
          {category && (
            <Card className="mb-8 overflow-hidden border-0 shadow-2xl bg-white/90 backdrop-blur-sm">
              <div className="p-6">
                {/* Header Row with Image and Basic Info */}
                <div className="flex items-center gap-6 mb-6">
                  {/* Image Section - 100px x 100px */}
                  <div className="flex-shrink-0">
                    <div className="relative w-[120px] h-[120px] rounded-xl overflow-hidden shadow-lg">
                      <img
                        src={category.image || "/placeholder.svg"}
                        alt={getCategoryName(category)}
                        className="w-full h-full object-cover"
                        loading="eager"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                    </div>
                  </div>

                  {/* Category Info Column */}
                  <div className="flex-1 min-w-0">
                    {/* Category Badge */}
                    <div className="inline-flex items-center gap-2 bg-gradient-to-r from-[#E53935] to-[#b71c1c] text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg mb-3">
                      <FolderOpen className="w-3 h-3" />
                      <span>{t('productCategory')}</span>
                    </div>

                    {/* Category Title */}
                    <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3 leading-tight"
                      style={{ fontFamily: 'Tajawal, Cairo, sans-serif' }}>
                      {getCategoryName(category)}
                    </h1>

                    {/* Stats Row */}
                    {totalProducts > 0 && (
                      <div className="flex items-center gap-4">
                        <div className="bg-gradient-to-r from-[#E53935]/10 to-[#b71c1c]/10 rounded-lg px-4 py-2 border border-[#E53935]/20">
                          <div className="text-lg font-bold text-[#E53935] text-center">{totalProducts}</div>
                          <div className="text-xs text-gray-600">{t('products')}</div>
                        </div>
                        <div className="bg-gradient-to-r from-[#E53935]/10 to-[#b71c1c]/10 rounded-lg px-4 py-2 border border-[#E53935]/20">
                          <div className="text-lg font-bold text-[#E53935] text-center">{products.filter(p => p.isFeatured).length}</div>
                          <div className="text-xs text-gray-600">{t('featured')}</div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Search Section */}
                <div className="bg-gradient-to-r from-[#E53935]/5 to-[#b71c1c]/5 rounded-xl p-4 border border-[#E53935]/10">
                  <div className="text-center mb-4">
                    <h3 className="flex items-center justify-center gap-2 text-[#E53935] text-lg font-bold mb-2">
                      <Search className="h-5 w-5" />
                      {t('searchIn', { categoryName: getCategoryName(category) })}
                    </h3>
                    <p className="text-gray-600 text-sm">
                      {t('searchDescription')}
                    </p>
                  </div>
                  <div className="relative max-w-md mx-auto">
                    <Search className="absolute right-3 top-3 h-5 w-5 text-gray-400" />
                    <Input
                      placeholder={t('searchPlaceholder')}
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-4 pr-12 text-start h-12 text-lg bg-white/80 backdrop-blur-sm border-[#E53935]/30 focus:border-[#E53935] focus:ring-[#E53935]/20"
                      dir={locale === 'ar' ? 'rtl' : 'ltr'}
                    />
                  </div>
                </div>
              </div>
            </Card>
          )}

          {/* Enhanced Products Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {isLoading ? (
              // Enhanced Loading skeletons
              Array.from({ length: itemsPerPage }).map((_, i) => (
                <Card key={i} className="overflow-hidden bg-white/90 backdrop-blur-sm animate-pulse group">
                  <div className="aspect-square bg-gray-200" />
                  <CardHeader className="p-4">
                    <div className="h-5 bg-gray-200 rounded mb-3" />
                    <div className="h-4 bg-gray-200 rounded w-2/3 mb-2" />
                    <div className="h-4 bg-gray-200 rounded w-1/2" />
                  </CardHeader>
                  <CardContent className="p-4 pt-0">
                    <div className="h-12 bg-gray-200 rounded" />
                  </CardContent>
                </Card>
              ))
            ) : (
              products
                .map((product) => ({ ...product, id: product?._id }))
                .map((product) => <ProductCard key={product._id} product={product} />)
            )}
          </div>

          {/* Enhanced No Results */}
          {!isLoading && products.length === 0 && !error && (
            <div className="text-center py-20">
              <div className="bg-white rounded-full w-24 h-24 flex items-center justify-center mx-auto mb-8 shadow-xl">
                <Package className="h-12 w-12 text-[#E53935]" />
              </div>
              <h3 className="text-3xl font-bold text-gray-900 mb-6">{t('noProductsFound')}</h3>
              <p className="text-gray-600 mb-8 max-w-md mx-auto text-lg">
                {debouncedSearchTerm
                  ? t('tryDifferentSearch')
                  : t('noProductsInCategory')
                }
              </p>
              {debouncedSearchTerm && (
                <Button
                  onClick={() => setSearchTerm("")}
                  className="bg-gradient-to-r from-[#E53935] to-[#b71c1c] hover:from-[#b71c1c] hover:to-[#E53935] text-white font-bold px-8 py-4 rounded-full transition-all duration-300 transform hover:scale-105 text-lg"
                >
                  {t('clearSearch')}
                </Button>
              )}
            </div>
          )}

          {/* Enhanced Error State */}
          {error && (
            <div className="text-center py-20">
              <div className="bg-red-100 rounded-full w-24 h-24 flex items-center justify-center mx-auto mb-8">
                <span className="text-4xl">❌</span>
              </div>
              <h3 className="text-3xl font-bold text-gray-900 mb-6">{t('error')}</h3>
              <p className="text-gray-600 mb-8 text-lg">
                {t('errorMessage')}
              </p>
              <Button
                onClick={() => refetch()}
                className="bg-gradient-to-r from-[#E53935] to-[#b71c1c] hover:from-[#b71c1c] hover:to-[#E53935] text-white font-bold px-8 py-4 rounded-full transition-all duration-300 transform hover:scale-105 text-lg"
              >
                {t('retry')}
              </Button>
            </div>
          )}

          {/* Enhanced Pagination */}
          {totalPages > 1 && !isLoading && !error && (
            <div className="mt-16">
              <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={handlePageChange} />
            </div>
          )}

          {/* Enhanced Back to Categories */}
          <div className="text-center mt-20">
            <Link
              href="/categories"
              className="inline-flex items-center gap-4 bg-white hover:bg-gray-50 text-[#E53935] font-bold px-8 py-4 rounded-full border-2 border-[#E53935] transition-all duration-300 transform hover:scale-105 shadow-xl text-lg"
            >
              <ArrowLeft className="w-6 h-6" />
              <span>{t('backToAllCategories')}</span>
            </Link>
          </div>
        </div>

        {/* Enhanced Decorative Elements */}
        <div className="fixed top-20 left-10 w-20 h-20 bg-gradient-to-r from-[#E53935] to-[#b71c1c] rounded-full opacity-10 animate-pulse pointer-events-none"></div>
        <div className="fixed bottom-20 right-10 w-16 h-16 bg-gradient-to-r from-[#b71c1c] to-[#E53935] rounded-full opacity-10 animate-pulse pointer-events-none" style={{ animationDelay: '1s' }}></div>
        <div className="fixed top-1/2 left-20 w-12 h-12 bg-gradient-to-r from-[#E53935] to-[#b71c1c] rounded-full opacity-5 animate-pulse pointer-events-none" style={{ animationDelay: '2s' }}></div>
      </div>
    </>
  )
}

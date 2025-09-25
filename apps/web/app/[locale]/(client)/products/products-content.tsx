"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { ArrowLeft, ChevronLeft, Filter, Home, Loader2, Package, Search, Sparkles } from "lucide-react"
import Link from "next/link"
import { useCallback, useEffect, useRef, useState } from "react"

import ProductCard from "@/components/product/card"
import { cn } from "@/lib/utils"
import { useLocale, useTranslations } from "next-intl"

interface Category {
  id: string
  name: string
}

interface Product {
  id: string
  name: string
  description: string
  price: number
  image: string
  category: Category
  featured: boolean
}

function ProductCardSkeleton() {
  return (
    <Card className="overflow-hidden bg-white/90 backdrop-blur-sm animate-pulse border-2 border-gray-100 shadow-lg hover:shadow-xl transition-all duration-300">
      <div className="aspect-video bg-gradient-to-br from-gray-200 to-gray-300" />
      <CardHeader className="bg-gradient-to-r from-gray-50 to-white">
        <div className="h-4 bg-gray-200 rounded w-1/2 mb-2" />
        <div className="h-6 bg-gray-200 rounded w-3/4" />
        <div className="h-4 bg-gray-200 rounded w-full" />
      </CardHeader>
      <CardContent className="bg-white">
        <div className="flex flex-wrap gap-1 mb-4">
          <div className="h-5 w-16 bg-gray-200 rounded" />
          <div className="h-5 w-16 bg-gray-200 rounded" />
        </div>
        <div className="h-10 w-full bg-gray-200 rounded" />
      </CardContent>
    </Card>
  )
}

export default function ProductsContent() {
  const [products, setProducts] = useState<Product[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)
  const [loadingMore, setLoadingMore] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [showFeaturedOnly, setShowFeaturedOnly] = useState(false)
  const [sortBy, setSortBy] = useState("name")
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [page, setPage] = useState(1)
  const [hasMore, setHasMore] = useState(true)
  const [isVisible, setIsVisible] = useState(false)
  const itemsPerPage = 12
  const t = useTranslations('products')
  const locale = useLocale()

  const observerRef = useRef<HTMLDivElement | null>(null)
  const intersectionObserver = useRef<IntersectionObserver | null>(null)
  const searchTimeoutRef = useRef<NodeJS.Timeout | null>(null)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const fetchProducts = useCallback(
    async (reset = false) => {
      try {
        if (reset) {
          setLoading(true)
          setProducts([])
          setPage(1)
          setHasMore(true)
        } else {
          setLoadingMore(true)
        }
        setError(null)

        const queryParams = new URLSearchParams({
          page: page.toString(),
          limit: itemsPerPage.toString(),
          lang: 'ar',
          ...(searchTerm && { search: searchTerm }),
          ...(selectedCategory !== 'all' && { category: selectedCategory }),
          ...(showFeaturedOnly && { featured: 'true' }),
          ...(sortBy && { sort: sortBy })
        })

        const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_API}/public/products?${queryParams}`)
        if (!res.ok) {
          throw new Error('Failed to fetch products')
        }

        const { data } = await res.json()
        if (!data) {
          throw new Error('No data received')
        }

        setProducts((prevProducts) => (reset ? data : [...prevProducts, ...data]))
        setHasMore(data.length === itemsPerPage)
        setPage((prevPage) => prevPage + 1)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred while fetching products')
      } finally {
        setLoading(false)
        setLoadingMore(false)
      }
    },
    [page, itemsPerPage, searchTerm, selectedCategory, sortBy, showFeaturedOnly],
  )

  const fetchCategories = useCallback(async () => {
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_API}/public/categories`)
      if (!res.ok) {
        throw new Error('Failed to fetch categories')
      }

      const { data } = await res.json()
      if (!data) {
        throw new Error('No categories data received')
      }

      setCategories(data)
    } catch (err) {
      console.error('Failed to fetch categories:', err)
      setError(err instanceof Error ? err.message : 'Failed to load categories')
    }
  }, [])

  // Debounced search handler
  const handleSearch = useCallback((value: string) => {
    if (searchTimeoutRef.current) {
      clearTimeout(searchTimeoutRef.current)
    }
    searchTimeoutRef.current = setTimeout(() => {
      setSearchTerm(value)
    }, 300)
  }, [])

  useEffect(() => {
    fetchCategories()
    return () => {
      if (searchTimeoutRef.current) {
        clearTimeout(searchTimeoutRef.current)
      }
    }
  }, [])

  useEffect(() => {
    fetchProducts(true)
  }, [searchTerm, selectedCategory, sortBy, showFeaturedOnly])

  useEffect(() => {
    if (intersectionObserver.current) {
      intersectionObserver.current.disconnect()
    }

    intersectionObserver.current = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore && !loading && !loadingMore) {
          fetchProducts()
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
  }, [hasMore, loading, loadingMore, fetchProducts])

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-white to-orange-50 relative overflow-hidden" dir={locale === 'ar' ? 'rtl' : 'ltr'}>
      {/* Background decorative elements */}
      <div className="absolute inset-0 opacity-30" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23E53935' fill-opacity='0.05'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
      }}></div>

      <div className="container mx-auto px-4 py-8 max-w-7xl relative">
        {/* Breadcrumb */}
        <div className={`flex items-center gap-2 text-sm text-gray-600 mb-6 transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'}`} >
          <Link href="/" className="hover:text-[#E53935] flex items-center gap-1 transition-colors">
            <Home className="w-4 h-4" />
            {t('home')}
          </Link>
          <ChevronLeft className="w-4 h-4 ltr:rotate-180" />
          <span className="text-gray-900 font-medium">{t('products')}</span>
        </div>

        {/* Header Section */}
        <div className={`text-center mb-12 transition-all duration-1000 delay-100 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'}`}>
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-red-600/10 to-orange-600/10 rounded-3xl blur-3xl"></div>
            <div className="relative bg-white/80 backdrop-blur-sm rounded-3xl p-8 border border-red-100 shadow-xl">
              <div className="inline-flex items-center gap-2 bg-gradient-to-r from-[#E53935] to-[#b71c1c] text-white px-6 py-3 rounded-full text-sm font-bold shadow-lg mb-6">
                <Package className="w-5 h-5" />
                <Sparkles className="w-4 h-4" />
                <span>{t('products')}</span>
              </div>

              <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6 bg-gradient-to-r from-red-600 to-orange-600 bg-clip-text text-transparent"
                style={{ fontFamily: 'Tajawal, Cairo, sans-serif' }}>
                {t('featuredProducts')}
              </h1>
              <p className="text-gray-700 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
                {t('featuredProductsDescription')}
              </p>
            </div>
          </div>
        </div>

        {/* Filters */}
        <Card className={`mb-8 bg-white/90 backdrop-blur-sm border-2 border-red-100 shadow-xl transition-all duration-1000 delay-200 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'}`}>
          <CardHeader className="bg-gradient-to-r from-red-50 to-orange-50">
            <CardTitle className="flex items-center gap-2 text-[#E53935]">
              <Filter className="h-5 w-5" />
              {t('searchProducts')}
            </CardTitle>
          </CardHeader>
          <CardContent className="bg-white !p-6">
            <div className="flex items-center gap-4">
              {/* Search */}
              <div className="relative flex-1">
                <Search className="absolute right-3 top-3 h-5 w-5 text-gray-400" />
                <Input
                  placeholder={t('searchProductsPlaceholder')}
                  onChange={(e) => handleSearch(e.target.value)}
                  className="pr-12 text-start bg-white/70 border-gray-200 focus:border-red-500 focus:ring-red-500 text-lg py-3"
                  dir={locale === 'ar' ? 'rtl' : 'ltr'}
                />
              </div>

              {/* Results Count */}
              <div className="text-sm text-gray-600 bg-gray-50 px-4 py-2 rounded-full font-medium">
                {products.length} {t('products')}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Products Grid/List */}
        <div className={`${viewMode === "grid"
          ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
          : "space-y-4"
          }`}>
          {loading && products.length === 0
            ? Array.from({ length: itemsPerPage }).map((_, i) => (
              <div key={i} className={`transition-all duration-1000 delay-${i * 100}`}>
                <ProductCardSkeleton />
              </div>
            ))
            : products.map((product, index) => (
              <div key={product.id} className={`transition-all duration-1000 delay-${index * 100}`}>
                <ProductCard product={product} />
              </div>
            ))}
        </div>

        {/* No Results */}
        {!loading && products.length === 0 && (
          <div className={`text-center py-16 transition-all duration-1000 delay-300 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'}`}>
            <div className="bg-gradient-to-br from-red-100 to-orange-100 rounded-full w-24 h-24 flex items-center justify-center mx-auto mb-6 shadow-xl">
              <Package className="h-12 w-12 text-[#E53935]" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">{t('noProducts')}</h3>
            <p className="text-gray-600 mb-6 max-w-md mx-auto">
              {t('tryAdjustingSearchFilters')}
            </p>
            <Button
              onClick={() => {
                setSearchTerm("")
                setSelectedCategory("all")
                setShowFeaturedOnly(false)
              }}
              className="bg-gradient-to-r from-[#E53935] to-[#b71c1c] hover:from-[#b71c1c] hover:to-[#E53935] text-white font-bold px-8 py-4 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              {t('clearFilters')}
            </Button>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className={`text-center py-16 transition-all duration-1000 delay-300 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'}`}>
            <div className="bg-red-100 rounded-full w-24 h-24 flex items-center justify-center mx-auto mb-6 shadow-xl">
              <span className="text-4xl">❌</span>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">{t('error')}</h3>
            <p className="text-gray-600 mb-6">
              {t('failedToLoadProducts')}
            </p>
            <Button
              onClick={() => window.location.reload()}
              className="bg-gradient-to-r from-[#E53935] to-[#b71c1c] hover:from-[#b71c1c] hover:to-[#E53935] text-white font-bold px-8 py-4 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              {t('tryAgain')}
            </Button>
          </div>
        )}

        {/* Infinite Scroll Sentinel / Loading More */}
        {hasMore && (
          <div ref={observerRef} className="text-center mt-12">
            {loadingMore && (
              <div className="flex items-center justify-center gap-3 bg-white/80 backdrop-blur-sm rounded-full px-6 py-4 shadow-lg">
                <Loader2 className="h-6 w-6 animate-spin text-[#E53935]" />
                <span className="text-gray-600">{t('loadingMore')}</span>
              </div>
            )}
          </div>
        )}

        {/* Back to Home */}
        <div className={`text-center mt-16 transition-all duration-1000 delay-400 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'}`}>
          <Link
            href="/"
            className={cn("inline-flex items-center gap-3 bg-white hover:bg-gray-50 text-[#E53935] font-bold px-8 py-4 rounded-full ",
              "border-2 border-[#E53935] transition-all duration-300 transform hover:scale-105 shadow-xl",
              locale === 'en' ? 'flex-row-reverse' : 'flex-row'
            )}
          >
            <ArrowLeft className="w-5 h-5 ltr:rotate-180" />
            <span>{t('returnToHome')}</span>
          </Link>
        </div>
      </div>

      {/* Floating decorative elements */}
      <div className="fixed top-20 left-10 w-16 h-16 bg-gradient-to-r from-[#E53935] to-[#b71c1c] rounded-full opacity-10 animate-pulse pointer-events-none"></div>
      <div className="fixed bottom-20 right-10 w-12 h-12 bg-gradient-to-r from-[#b71c1c] to-[#E53935] rounded-full opacity-10 animate-pulse pointer-events-none" style={{ animationDelay: '1s' }}></div>
      <div className="fixed top-1/2 left-1/4 w-8 h-8 bg-gradient-to-r from-orange-400 to-red-400 rounded-full opacity-20 animate-bounce pointer-events-none" style={{ animationDelay: '2s' }}></div>
    </div>
  )
}

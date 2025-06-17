"use client"

import { useState, useEffect, useCallback } from "react"
import { useParams } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Search, Star, Package, ArrowRight, FolderOpen, Loader2, XCircle } from "lucide-react"
import Link from "next/link"
import { apiGetCategoryBySlug, apiGetProducts } from "@/lib/mock-api-data"
import { Pagination } from "@/components/shared/pagination"

export default function CategoryDetailPage() {
  const params = useParams()
  const categorySlug = params.slug as string
  const [category, setCategory] = useState<any>(null)
  const [products, setProducts] = useState<any[]>([])
  const [loadingCategory, setLoadingCategory] = useState(true)
  const [loadingProducts, setLoadingProducts] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [searchTerm, setSearchTerm] = useState("")
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const itemsPerPage = 9

  const fetchCategory = useCallback(async () => {
    setLoadingCategory(true)
    setError(null)
    const response = await apiGetCategoryBySlug(categorySlug)
    if (response.data) {
      setCategory(response.data)
    } else {
      setError(response.error)
    }
    setLoadingCategory(false)
  }, [categorySlug])

  const fetchProductsInCategory = useCallback(async () => {
    if (!category) return // Wait for category to be fetched
    setLoadingProducts(true)
    setError(null)
    const response = await apiGetProducts(
      currentPage,
      itemsPerPage,
      searchTerm,
      category.id, // Filter by category ID
      "name", // Default sort for products in category
      false, // Don't filter by featured here
    )
    if (response.data) {
      setProducts(response.data)
      setTotalPages(response.totalPages || 1)
    } else {
      setError(response.error)
    }
    setLoadingProducts(false)
  }, [currentPage, itemsPerPage, searchTerm, category])

  useEffect(() => {
    fetchCategory()
  }, [fetchCategory])

  useEffect(() => {
    if (category) {
      fetchProductsInCategory()
    }
  }, [category, fetchProductsInCategory])

  const handlePageChange = (page: number) => {
    setCurrentPage(page)
  }

  if (loadingCategory || loadingProducts) {
    return (
      <div className="min-h-[calc(100vh-100px)] flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-[calc(100vh-100px)] flex flex-col items-center justify-center text-red-600">
        <XCircle className="h-12 w-12 mb-4" />
        <h1 className="text-2xl font-bold">{error}</h1>
        <Button className="mt-4" asChild>
          <Link href="/(client)/categories">Back to Categories</Link>
        </Button>
      </div>
    )
  }

  if (!category) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">Category Not Found</h1>
        <Button asChild>
          <Link href="/(client)/categories">Back to Categories</Link>
        </Button>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-gray-600 mb-6">
        <Link href="/(client)" className="hover:text-blue-600">
          Home
        </Link>
        <span>/</span>
        <Link href="/(client)/categories" className="hover:text-blue-600">
          Categories
        </Link>
        <span>/</span>
        <span className="text-gray-900">{category.name}</span>
      </div>

      {/* Back Button */}
      <Button variant="outline" className="mb-6" asChild>
        <Link href="/(client)/categories">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Categories
        </Link>
      </Button>

      {/* Category Header */}
      <Card className="mb-8 overflow-hidden">
        <div className="relative h-48 md:h-64">
          <img src={category.image || "/placeholder.svg"} alt={category.name} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
          <div className="absolute bottom-0 left-0 p-6 text-white">
            <h1 className="text-4xl font-bold mb-2">{category.name}</h1>
            <p className="text-lg max-w-2xl">{category.description}</p>
          </div>
        </div>
      </Card>

      {/* Products in Category */}
      <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center gap-2">
        <FolderOpen className="h-6 w-6" />
        Products in {category.name}
      </h2>

      {/* Search within category */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Search className="h-5 w-5" />
            Search Products in {category.name}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="relative max-w-sm">
            <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
            <Input
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value)
                setCurrentPage(1) // Reset page on search
              }}
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      {/* Products Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {products.map((product) => (
          <Card key={product.id} className="overflow-hidden hover:shadow-lg transition-shadow group">
            <div className="aspect-video overflow-hidden relative">
              <img
                src={product.images[0] || "/placeholder.svg"}
                alt={product.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              {product.isFeatured && (
                <Badge className="absolute top-3 left-3 bg-yellow-500 text-white">
                  <Star className="h-3 w-3 mr-1" />
                  Featured
                </Badge>
              )}
            </div>

            <CardHeader>
              <div className="flex items-center justify-between mb-2">
                <Badge variant="secondary">{product.category.name}</Badge>
                <span className="text-xs text-gray-500 font-mono">{product.hsCode}</span>
              </div>
              <CardTitle className="text-xl group-hover:text-blue-600 transition-colors">{product.name}</CardTitle>
              <CardDescription className="text-gray-600 line-clamp-2">{product.description}</CardDescription>
            </CardHeader>

            <CardContent>
              <div className="flex flex-wrap gap-1 mb-4">
                {product.certifications.map((cert: any) => (
                  <Badge key={cert.type || cert} variant="outline" className="text-xs">
                    {cert.type || cert}
                  </Badge>
                ))}
              </div>

              <Button className="w-full group" asChild>
                <Link href="/(client)/products/${product.id}">
                  View Details
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* No Results */}
      {products.length === 0 && (
        <div className="text-center py-12">
          <Package className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-900 mb-2">No products found in this category</h3>
          <p className="text-gray-600 mb-4">Try adjusting your search criteria</p>
          <Button onClick={() => setSearchTerm("")}>Clear Search</Button>
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={handlePageChange} />
      )}
    </div>
  )
}

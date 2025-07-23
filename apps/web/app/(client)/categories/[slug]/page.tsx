"use client"

import { Pagination } from "@/components/shared/pagination"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { useQuery } from "@tanstack/react-query"
import { ArrowLeft, ArrowRight, FolderOpen, Package, Search, Star } from "lucide-react"
import Link from "next/link"
import { useParams } from "next/navigation"
import { useState } from "react"

interface Product {
  id: string
  name: string
  description: string
  images: string[]
  isFeatured: boolean
  category: {
    name: {
      en: string
      ar: string
    }
  }
}

interface Category {
  id: string
  name: {
    en: string
    ar: string
  }
  description: string
  image: string
  slug: string
}

interface CategoryResponse {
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
  message: string
  success: boolean
}

export default function CategoryDetailPage() {
  const params = useParams()
  const categorySlug = params.slug as string
  const [searchTerm, setSearchTerm] = useState("")
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 9

  const { data, isLoading, error } = useQuery({
    queryKey: ['category', categorySlug, currentPage, searchTerm],
    queryFn: async () => {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_BASE_API}/public/categories/${categorySlug}?page=${currentPage}&limit=${itemsPerPage}&lang=en${searchTerm ? `&search=${searchTerm}` : ''}`
      )
      if (!res.ok) {
        throw new Error('Failed to fetch category data')
      }
      const response = await res.json()
      return response as CategoryResponse
    }
  })

  const handlePageChange = (page: number) => setCurrentPage(page)

  const category = data?.data.category
  const products = data?.data.products ?? []
  const totalPages = data?.data.pagination.totalPages ?? 1

  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-gray-600 mb-6">
        <Link href="/" className="hover:text-blue-600">
          Home
        </Link>
        <span>/</span>
        <Link href="/categories" className="hover:text-blue-600">
          Categories
        </Link>
        <span>/</span>
        <span className="text-gray-900">{category?.name?.en || category?.name?.ar}</span>
      </div>

      {/* Back Button */}
      <Button variant="outline" className="mb-6" asChild>
        <Link href="/categories">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Categories
        </Link>
      </Button>

      {/* Category Header */}
      <Card className="mb-8 overflow-hidden">
        <div className="relative h-48 md:h-64">
          <img
            src={category?.image || "/placeholder.svg"}
            alt={category?.name?.en || category?.name?.ar}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
          <div className="absolute bottom-0 left-0 p-6 text-white">
            <h1 className="text-4xl font-bold mb-2">{category?.name?.en || category?.name?.ar}</h1>
            <p className="text-lg max-w-2xl">{category?.description}</p>
          </div>
        </div>
      </Card>

      {/* Products in Category */}
      <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center gap-2">
        <FolderOpen className="h-6 w-6" />
        Products in {category?.name?.en || category?.name?.ar}
      </h2>

      {/* Search within category */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Search className="h-5 w-5" />
            Search Products in {category?.name?.en || category?.name?.ar}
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
        {isLoading ? (
          // Loading skeletons
          Array.from({ length: itemsPerPage }).map((_, i) => (
            <Card key={i} className="overflow-hidden">
              <div className="aspect-video bg-gray-200 animate-pulse" />
              <CardHeader>
                <div className="h-4 bg-gray-200 rounded animate-pulse mb-2" />
                <div className="h-4 bg-gray-200 rounded animate-pulse w-2/3" />
              </CardHeader>
              <CardContent>
                <div className="h-10 bg-gray-200 rounded animate-pulse" />
              </CardContent>
            </Card>
          ))
        ) : (
          products.map((product) => (
            <Card key={product.id} className="overflow-hidden hover:shadow-lg transition-shadow group">
              <div className="aspect-video overflow-hidden relative">
                <img
                  src={product.images[0] || "/placeholder.svg"}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  loading="lazy"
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
                  <Badge variant="secondary">{product.category?.name?.en || product.category?.name?.ar}</Badge>
                </div>
                <CardTitle className="text-xl group-hover:text-blue-600 transition-colors">{product.name}</CardTitle>
                <CardDescription className="text-gray-600 line-clamp-2">{product.description}</CardDescription>
              </CardHeader>

              <CardContent>
                <Button className="w-full group" asChild>
                  <Link href={`/products/${product.id}`}>
                    View Details
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))
        )}
      </div>

      {/* No Results */}
      {!isLoading && products.length === 0 && (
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

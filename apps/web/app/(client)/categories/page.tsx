"use client"

import { useState, useEffect, useCallback, useRef } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, FolderOpen, ArrowRight, Loader2, XCircle } from "lucide-react"
import Link from "next/link"
import { apiGetCategories } from "@/lib/mock-api-data"
import { Skeleton } from "@/components/ui/skeleton" // Import Skeleton

function CategoryCardSkeleton() {
  return (
    <Card className="overflow-hidden">
      <Skeleton className="aspect-video w-full" />
      <CardHeader>
        <Skeleton className="h-6 w-3/4 mb-2" />
        <Skeleton className="h-4 w-1/2" />
      </CardHeader>
      <CardContent>
        <Skeleton className="h-10 w-full" />
      </CardContent>
    </Card>
  )
}

export default function CategoriesPage() {
  const [categories, setCategories] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [loadingMore, setLoadingMore] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [searchTerm, setSearchTerm] = useState("")
  const [page, setPage] = useState(1)
  const [hasMore, setHasMore] = useState(true)
  const itemsPerPage = 9

  const observerRef = useRef<HTMLDivElement | null>(null)
  const intersectionObserver = useRef<IntersectionObserver | null>(null)

  const fetchCategories = useCallback(
    async (reset = false) => {
      if (reset) {
        setLoading(true)
        setCategories([])
        setPage(1)
        setHasMore(true)
      } else {
        setLoadingMore(true)
      }
      setError(null)

      const response = await apiGetCategories(reset ? 1 : page, itemsPerPage, searchTerm)
      if (response.data) {
        setCategories((prevCategories) => (reset ? response.data : [...prevCategories, ...response.data]))
        setHasMore(response.data.length === itemsPerPage)
        setPage((prevPage) => prevPage + 1)
      } else {
        setError(response.error)
      }
      setLoading(false)
      setLoadingMore(false)
    },
    [page, itemsPerPage, searchTerm],
  )

  useEffect(() => {
    fetchCategories(true) // Initial fetch or refetch on search change
  }, [searchTerm]) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (intersectionObserver.current) {
      intersectionObserver.current.disconnect()
    }

    intersectionObserver.current = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore && !loading && !loadingMore) {
          fetchCategories()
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
  }, [hasMore, loading, loadingMore, fetchCategories])

  if (error) {
    return (
      <div className="min-h-[calc(100vh-100px)] flex flex-col items-center justify-center text-red-600">
        <XCircle className="h-12 w-12 mb-4" />
        <h1 className="text-2xl font-bold">{error}</h1>
        <Button className="mt-4" onClick={() => fetchCategories(true)}>
          Try Again
        </Button>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Product Categories</h1>
        <p className="text-gray-600 text-lg">Browse our diverse range of product categories</p>
      </div>

      {/* Search */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Search className="h-5 w-5" />
            Search Categories
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="relative max-w-sm">
            <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
            <Input
              placeholder="Search categories..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      {/* Categories Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {loading && categories.length === 0
          ? Array.from({ length: itemsPerPage }).map((_, i) => <CategoryCardSkeleton key={i} />)
          : categories.map((category) => (
              <Card key={category.id} className="overflow-hidden hover:shadow-lg transition-shadow group">
                <div className="aspect-video overflow-hidden">
                  <img
                    src={category.image || "/placeholder.svg"}
                    alt={category.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    loading="lazy" // Lazy loading added
                  />
                </div>
                <CardHeader>
                  <CardTitle className="text-xl group-hover:text-blue-600 transition-colors">{category.name}</CardTitle>
                  <CardDescription className="flex items-center gap-2">
                    <FolderOpen className="h-4 w-4 text-muted-foreground" />
                    {category.productCount} Products
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button className="w-full group" asChild>
                    <Link href={`/(client)/categories/${category.slug}`}>
                      View Products
                      <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
      </div>

      {/* No Results */}
      {!loading && categories.length === 0 && (
        <div className="text-center py-12">
          <FolderOpen className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-900 mb-2">No categories found</h3>
          <p className="text-gray-600 mb-4">Try adjusting your search criteria</p>
          <Button onClick={() => setSearchTerm("")}>Clear Search</Button>
        </div>
      )}

      {/* Infinite Scroll Sentinel / Loading More */}
      {hasMore && (
        <div ref={observerRef} className="text-center mt-12">
          {loadingMore && <Loader2 className="h-8 w-8 animate-spin mx-auto" />}
        </div>
      )}
    </div>
  )
}

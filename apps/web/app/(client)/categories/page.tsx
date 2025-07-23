"use client"

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton"; // Import Skeleton
import { useInfiniteQuery } from "@tanstack/react-query";
import { ArrowRight, FolderOpen, Loader2, Search } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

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

interface Category {
  id: string
  name: string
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

export default function CategoriesPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const itemsPerPage = 9

  const { data, isLoading, error, fetchNextPage, hasNextPage, isFetchingNextPage } = useInfiniteQuery({
    queryKey: ['categories', searchTerm],
    queryFn: async ({ pageParam = 1 }) => {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_BASE_API}/public/categories?page=${pageParam}&limit=${itemsPerPage}&lang=en${searchTerm ? `&search=${searchTerm}` : ''}`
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
    <div className="container mx-auto px-4 py-8 max-w-7xl">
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
        {isLoading
          ? Array.from({ length: itemsPerPage }).map((_, i) => <CategoryCardSkeleton key={i} />)
          : categories.map((category) => (
            <Card key={category.id} className="overflow-hidden hover:shadow-lg transition-shadow group">
              <div className="aspect-video overflow-hidden">
                <img
                  src={category.image || "/placeholder.svg"}
                  alt={category.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  loading="lazy"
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
                  <Link href={`/categories/${category.slug}`}>
                    View Products
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
      </div>

      {/* No Results */}
      {!isLoading && categories.length === 0 && (
        <div className="text-center py-12">
          <FolderOpen className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-900 mb-2">No categories found</h3>
          <p className="text-gray-600 mb-4">Try adjusting your search criteria</p>
          <Button onClick={() => setSearchTerm("")}>Clear Search</Button>
        </div>
      )}

      {/* Infinite Scroll Sentinel / Loading More */}
      {hasNextPage && (
        <div ref={observerRef} className="text-center mt-12">
          {isFetchingNextPage && <Loader2 className="h-8 w-8 animate-spin mx-auto" />}
        </div>
      )}
    </div>
  )
}

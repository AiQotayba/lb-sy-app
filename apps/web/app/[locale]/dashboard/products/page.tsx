"use client"

import { Pagination } from "@/components/shared/pagination"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import useApi from "@/hooks/useApi"
import { getErrorMessage, safeToast } from "@/lib/utils"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { Edit, Eye, EyeOff, Loader2, MoreHorizontal, Plus, Search, Trash, XCircle } from "lucide-react"
import Link from "next/link"
import { useEffect, useRef, useState } from "react"

interface Category {
  _id: string
  name: {
    en: string
    ar: string
  }
  image?: string
}

interface Product {
  id: string
  name: {
    en: string
    ar: string
  }
  description: string
  category?: Category
  images?: string[]
  price: number
  createdAt: string
  updatedAt: string
  viewHome: boolean
}

interface PaginationData {
  page: number
  limit: number
  total: number
  totalPages: number
}

interface ProductsData {
  items: Product[]
  pagination: PaginationData
}

interface ApiResponse<T> {
  success: boolean
  data: T
  message?: string
  pagination?: PaginationData
}

type ProductsResponse = ApiResponse<Product[]>

export default function ProductsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState("")
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 10
  const api = useApi()
  const queryClient = useQueryClient()
  const searchInputRef = useRef<HTMLInputElement>(null)

  // Debounce search term
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm)
      setCurrentPage(1) // Reset page when search changes
    }, 500)

    return () => clearTimeout(timer)
  }, [searchTerm])

  // Preserve focus after re-render
  useEffect(() => {
    if (searchInputRef.current && document.activeElement === searchInputRef.current) {
      const cursorPosition = searchInputRef.current.selectionStart
      setTimeout(() => {
        if (searchInputRef.current) {
          searchInputRef.current.focus()
          searchInputRef.current.setSelectionRange(cursorPosition, cursorPosition)
        }
      }, 0)
    }
  })

  const { data, isLoading, error , refetch} = useQuery<ProductsResponse>({
    queryKey: ["products", currentPage, debouncedSearchTerm],
    queryFn: async (): Promise<ProductsResponse> => {
      const response = await api.get<ProductsResponse>(
        `/public/products?page=${currentPage}&limit=${itemsPerPage}&search=${debouncedSearchTerm}`
      )
      if (!response.success) {
        throw new Error(response.message || "Failed to fetch products")
      }
      return response as ProductsResponse
    },
  })

  const deleteMutation = useMutation({
    mutationFn: async (productId: string) => {
      const response = await api.delete<ApiResponse<null>>(`/admin/products/${productId}`)
      if (!response.success) {
        throw new Error(response.message || "Failed to delete product")
      }
      return response
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products"] })
      safeToast("success", "تم حذف المنتج بنجاح")
    },
    onError: (error: Error) => {
      safeToast("error", getErrorMessage(error))
    },
  })

  const handlePageChange = (page: number) => {
    setCurrentPage(page)
  }

  const handleDeleteProduct = async (productId: string) => {
    if (window.confirm("هل أنت متأكد أنك تريد حذف هذا المنتج؟")) {
      deleteMutation.mutate(productId)
    }
  }

  const handleToggleViewHome = async (product: Product) => {
    await api.put<ApiResponse<null>>(`/admin/products/${product.id}/view-home` , { viewHome: !product.viewHome })
    refetch()
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("ar-EG", {
      year: "numeric",
      month: "short",
      day: "numeric",
    })
  }

  if (isLoading) {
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
        <h1 className="text-2xl font-bold">{getErrorMessage(error)}</h1>
        <Button className="mt-4" onClick={() => queryClient.invalidateQueries({ queryKey: ["products"] })}>
          حاول مرة أخرى
        </Button>
      </div>
    )
  }

  const products: Product[] = data?.data || []
  const pagination = data?.pagination || { totalPages: 1, total: 0, page: 1 }
  const totalPages = pagination.totalPages

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">المنتجات</h1>
          <p className="mt-2 text-gray-600">إدارة كتالوج المنتجات الخاص بك</p>
        </div>
        <Button asChild className="flex items-center gap-2">
          <Link href="/dashboard/products/create">
            <Plus className="h-4 w-4" />
            إضافة منتج
          </Link>
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>قائمة المنتجات</CardTitle>
          <CardDescription>
            عرض وإدارة جميع المنتجات في الكتالوج الخاص بك
            {pagination.total > 0 && (
              <span className="block text-sm text-muted-foreground mt-1">
                إجمالي المنتجات: {pagination.total} | الصفحة {pagination.page} من {pagination.totalPages}
              </span>
            )}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center space-x-2 mb-4">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="البحث عن المنتجات..."
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value)
                }}
                ref={searchInputRef}
                className="pl-8"
              />
            </div>
          </div>

          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow className="*:!text-start">
                  <TableHead>اسم المنتج</TableHead>
                  <TableHead>الفئة</TableHead>
                  <TableHead>السعر</TableHead>
                  {/* <TableHead>الصور (عدد)</TableHead> */}
                  <TableHead>تاريخ الإنشاء</TableHead>
                  <TableHead className="text-right">الإجراءات</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {products?.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={6} className="text-center py-8 text-gray-500">
                      لم يتم العثور على منتجات.
                    </TableCell>
                  </TableRow>
                ) : (
                  products?.map((product: Product) => (
                    <TableRow key={product.id}>
                      <TableCell className="font-medium text-start">{product.name.ar || product.name.en}</TableCell>
                      <TableCell>{product.category?.name?.ar || product.category?.name?.en}</TableCell>
                      <TableCell>{product.price}$ </TableCell>
                      {/* <TableCell>{product.images?.length || 0} صورة</TableCell> */}
                      <TableCell>{formatDate(product.createdAt)}</TableCell>
                      <TableCell className="text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" className="h-8 w-8 p-0">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem asChild className="flex items-center gap-2 flex-row-reverse">
                              <Link href={`/products/${product.id}`}>
                                <Eye className="h-4 w-4" />
                                عرض
                              </Link>
                            </DropdownMenuItem>
                            <DropdownMenuItem asChild className="flex items-center gap-2 flex-row-reverse">
                              <Link href={`/dashboard/products/edit/${product.id}`}>
                                <Edit className="h-4 w-4" />
                                تعديل
                              </Link>
                            </DropdownMenuItem>
                            <DropdownMenuItem asChild className="flex items-center gap-2 flex-row-reverse">
                              <Button variant="ghost" className="" onClick={() => handleToggleViewHome(product)}>
                              {product?.viewHome}
                                {product?.viewHome ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                                {product?.viewHome ? "إخفاء من الصفحة الرئيسية" : " عرض في الصفحة الرئيسية"}
                              </Button>
                            </DropdownMenuItem>
                            <DropdownMenuItem className="flex items-center gap-2 text-red-600 flex-row-reverse"
                              onClick={() => handleDeleteProduct(product.id)}
                            >
                              <Trash className="h-4 w-4" />
                              حذف
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
          {totalPages > 1 && (
            <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={handlePageChange} />
          )}
        </CardContent>
      </Card>
    </div>
  )
}

"use client"

import { useAuth } from "@/app/providers/auth-provider"
import { Pagination } from "@/components/shared/pagination"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import useApi from "@/hooks/useApi"
import { getErrorMessage } from "@/lib/utils"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { Edit, Loader2, MoreHorizontal, Search, Shield, Trash, UserPlus, XCircle } from "lucide-react"
import Link from "next/link"
import { useEffect, useRef, useState } from "react"
import { toast } from "sonner"

interface User {
  id: string
  username: string
  email: string
  role: string
  isActive?: boolean
  createdAt: string
  updatedAt: string
  lastLogin: string
}

interface PaginationData {
  page: number
  limit: number
  total: number
  totalPages: number
}

interface ApiResponse<T> {
  success: boolean
  data: T
  message?: string
  pagination?: PaginationData
}

type UsersResponse = ApiResponse<User[]>

export default function UsersPage() {
  const { user: currentUser } = useAuth()
  const searchInputRef = useRef<HTMLInputElement>(null)
  const [searchTerm, setSearchTerm] = useState("")
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState("")
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 10
  const api = useApi()
  const queryClient = useQueryClient()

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

  const { data, isLoading, error } = useQuery<UsersResponse>({
    queryKey: ["users", currentPage, debouncedSearchTerm],
    queryFn: async (): Promise<UsersResponse> => {
      const response = await api.get<UsersResponse>(
        `/admin/users?page=${currentPage}&limit=${itemsPerPage}&search=${debouncedSearchTerm}`
      )
      if (!response.success) {
        throw new Error(response.message || "Failed to fetch users")
      }
      return response as UsersResponse
    },
  })

  const deleteMutation = useMutation({
    mutationFn: async (userId: string) => {
      const response = await api.delete<ApiResponse<null>>(`/admin/users/${userId}`)
      if (!response.success) {
        throw new Error(response.message || "Failed to delete user")
      }
      return response
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] })
      toast.success("تم حذف المستخدم بنجاح")
    },
    onError: (error: Error) => {
      toast.error(getErrorMessage(error))
    },
  })

  const handlePageChange = (page: number) => {
    setCurrentPage(page)
  }

  const getRoleBadge = (role: string) => {
    return role === "admin" ? (
      <Badge className="bg-red-500 text-white">
        <Shield className="h-3 w-3 mr-1" />
        مشرف
      </Badge>
    ) : (
      <Badge variant="secondary">محرر</Badge>
    )
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("ar-EG", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  const handleDeleteUser = async (userIdToDelete: string) => {
    if (window.confirm("هل أنت متأكد أنك تريد حذف هذا المستخدم؟")) {
      if (userIdToDelete === currentUser?.id) {
        toast.error(`لا يمكن حذف المستخدم ذو المعرف ${userIdToDelete} - لا يمكنك حذف حسابك الخاص.`)
        return
      }
      deleteMutation.mutate(userIdToDelete)
    }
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
        <Button className="mt-4" onClick={() => queryClient.invalidateQueries({ queryKey: ["users"] })}>
          حاول مرة أخرى
        </Button>
      </div>
    )
  }

  const users: User[] = data?.data || []
  const pagination = data?.pagination || { totalPages: 1, total: 0, page: 1 }
  const totalPages = pagination.totalPages

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">المستخدمون</h1>
          <p className="mt-2 text-gray-600">إدارة مستخدمي النظام وأذوناتهم</p>
        </div>
        {currentUser?.role === "admin" && (
          <Button asChild className="flex items-center gap-2">
            <Link href="/dashboard/users/create">
              <UserPlus className="h-4 w-4" />
              إضافة مستخدم
            </Link>
          </Button>
        )}
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">إجمالي المستخدمين</CardTitle>
            <Shield className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{users.length}</div>
            <p className="text-xs text-muted-foreground">المستخدمون النشطون في النظام</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">المشرفون</CardTitle>
            <Shield className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{users.filter((u) => u.role === "admin").length}</div>
            <p className="text-xs text-muted-foreground">مستخدمون لديهم صلاحيات كاملة</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">المحررون</CardTitle>
            <Edit className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{users.filter((u) => u.role === "editor").length}</div>
            <p className="text-xs text-muted-foreground">محررو المحتوى</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>إدارة المستخدمين</CardTitle>
          <CardDescription>
            عرض وإدارة مستخدمي النظام وأدوارهم
            {pagination.total > 0 && (
              <span className="block text-sm text-muted-foreground mt-1">
                إجمالي المستخدمين: {pagination.total} | الصفحة {pagination.page} من {pagination.totalPages}
              </span>
            )}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center space-x-2 mb-4">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                ref={searchInputRef}
                placeholder="ابحث عن المستخدمين..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-8"
              />
            </div>
          </div>

          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow className="*:!text-start">
                  <TableHead>اسم المستخدم</TableHead>
                  <TableHead>البريد الإلكتروني</TableHead>
                  <TableHead>الدور</TableHead>
                  <TableHead>الحالة</TableHead>
                  <TableHead>آخر تسجيل دخول</TableHead>
                  <TableHead>تاريخ الإنشاء</TableHead>
                  <TableHead className="text-right">الإجراءات</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {users.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={7} className="text-center py-8 text-gray-500">
                      لم يتم العثور على مستخدمين.
                    </TableCell>
                  </TableRow>
                ) : (
                  users.map((user) => (
                    <TableRow key={user.id}>
                      <TableCell className="font-medium">
                        {user.username}
                        {user.id === currentUser?.id && (
                          <Badge variant="outline" className="ml-2 text-xs">
                            أنت
                          </Badge>
                        )}
                      </TableCell>
                      <TableCell>{user.email}</TableCell>
                      <TableCell>{getRoleBadge(user.role)}</TableCell>
                      <TableCell>
                        {user.isActive ? (
                          <Badge className="bg-green-500 text-white">نشط</Badge>
                        ) : (
                          <Badge variant="secondary">غير نشط</Badge>
                        )}
                      </TableCell>
                      <TableCell className="text-sm">{formatDate(user.lastLogin)}</TableCell>
                      <TableCell className="text-sm">{formatDate(user.createdAt)}</TableCell>
                      <TableCell className="text-right">
                        {currentUser?.role === "admin" && user.id !== currentUser?.id && (
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" className="h-8 w-8 p-0">
                                <MoreHorizontal className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem asChild className="flex items-center gap-2 flex-row-reverse">
                                <Link href={`/dashboard/users/edit/${user.id}`}>
                                  <Edit className="h-4 w-4" />
                                  تعديل المستخدم
                                </Link>
                              </DropdownMenuItem>
                              <DropdownMenuItem
                                className="flex items-center gap-2 text-red-600 flex-row-reverse"
                                onClick={() => handleDeleteUser(user.id)}
                              >
                                <Trash className="h-4 w-4" />
                                حذف المستخدم
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        )}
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
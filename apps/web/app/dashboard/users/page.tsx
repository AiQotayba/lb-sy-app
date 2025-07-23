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
import { Edit, Loader2, MoreHorizontal, Search, Shield, Trash, UserPlus, XCircle } from "lucide-react"
import Link from "next/link"
import { useCallback, useEffect, useState } from "react"
import { toast } from "sonner"

export default function UsersPage() {
  const { user: currentUser } = useAuth()
  const [searchTerm, setSearchTerm] = useState("")
  const [users, setUsers] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const itemsPerPage = 10
  const api = useApi()

  const fetchUsers = useCallback(async () => {
    setLoading(true)
    setError(null)
    const response = await api.get(`/admin/users?page=${currentPage}&limit=${itemsPerPage}&search=${searchTerm}`)
    if (response.data) {
      setUsers(response.data)
      setTotalPages(response.data.totalPages || 1)
    } else {
      setError(response.message || "فشل تحميل المستخدمين.")
    }
    setLoading(false)
  }, [currentPage, itemsPerPage, searchTerm])

  useEffect(() => {
    fetchUsers()
  }, [fetchUsers])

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
      const response = await api.delete(`/admin/users/${userIdToDelete}`)
      if (response.data) {
        toast.success(`تم حذف المستخدم! تمت إزالة المستخدم ذو المعرف ${userIdToDelete}.`)
        fetchUsers() // إعادة تحميل المستخدمين بعد الحذف
      } else {
        toast.error(`خطأ: ${response.message || "فشل حذف المستخدم. يرجى المحاولة مرة أخرى."}`)
      }
    }
  }

  if (loading) {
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
        <Button className="mt-4" onClick={fetchUsers}>
          حاول مرة أخرى
        </Button>
      </div>
    )
  }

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
          <CardDescription>عرض وإدارة مستخدمي النظام وأدوارهم</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center space-x-2 mb-4">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="ابحث عن المستخدمين..."
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value)
                  setCurrentPage(1)
                }}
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
                                <Link href={`/dashboard/users/edit/${user._id}`}>
                                  <Edit className="h-4 w-4" />
                                  تعديل المستخدم
                                </Link>
                              </DropdownMenuItem>
                              <DropdownMenuItem
                                className="flex items-center gap-2 text-red-600 flex-row-reverse"
                                onClick={() => handleDeleteUser(user._id)}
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
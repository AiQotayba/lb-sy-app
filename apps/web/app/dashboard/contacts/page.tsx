"use client"

import { Pagination } from "@/components/shared/pagination"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import useApi from "@/hooks/useApi"
import { getErrorMessage } from "@/lib/utils"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { CheckCircle2, Clock, Eye, Loader2, MoreHorizontal, Search, Trash, XCircle } from "lucide-react"
import { useState } from "react"
import { toast } from "sonner"

interface Contact {
  id: string
  companyName: string
  email: string
  phone?: string
  status: "New" | "Pending" | "Resolved"
  createdAt: string
  message: string
}

interface ContactsResponse {
  data: Contact[]
  meta: {
    total: number
    page: number
    limit: number
    totalPages: number
  }
}

export default function ContactsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [filterStatus, setFilterStatus] = useState("all")
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 10
  const api = useApi()
  const queryClient = useQueryClient()

  const { data, isLoading, error } = useQuery<ContactsResponse>({
    queryKey: ['contacts', currentPage, searchTerm, filterStatus],
    queryFn: async () => {
      const response = await api.get<ContactsResponse>(
        `/admin/contacts?page=${currentPage}&limit=${itemsPerPage}&lang=en${searchTerm ? `&search=${searchTerm}` : ''
        }${filterStatus !== 'all' ? `&status=${filterStatus}` : ''}`
      )
      if (!response.success) {
        throw new Error(response.message || "فشل تحميل جهات الاتصال")
      }
      return response.data
    }
  })

  const updateStatusMutation = useMutation({
    mutationFn: async ({ contactId, newStatus }: { contactId: string; newStatus: string }) => {
      const response = await api.put(`/admin/contacts/${contactId}/status`, { status: newStatus })
      if (!response.success) {
        throw new Error(response.message || "فشل تحديث حالة جهة الاتصال")
      }
      return response.data
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['contacts'] })
      toast.success("تم تحديث حالة جهة الاتصال بنجاح")
    },
    onError: (error: Error) => {
      toast.error(getErrorMessage(error))
    }
  })

  const deleteMutation = useMutation({
    mutationFn: async (contactId: string) => {
      const response = await api.delete(`/admin/contacts/${contactId}`)
      if (!response.success) {
        throw new Error(response.message || "فشل حذف جهة الاتصال")
      }
      return response.data
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['contacts'] })
      toast.success("تم حذف جهة الاتصال بنجاح")
    },
    onError: (error: Error) => {
      toast.error(getErrorMessage(error))
    }
  })

  const handlePageChange = (page: number) => {
    setCurrentPage(page)
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "New":
        return <Badge className="bg-blue-500 text-white">جديد</Badge>
      case "Pending":
        return (
          <Badge variant="secondary" className="bg-yellow-500 text-white">
            قيد المعالجة
          </Badge>
        )
      case "Resolved":
        return (
          <Badge className="bg-green-500 text-white">
            <CheckCircle2 className="h-3 w-3 mr-1" />
            تم الحل
          </Badge>
        )
      default:
        return <Badge variant="outline">{status}</Badge>
    }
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

  const handleUpdateStatus = async (contactId: string, newStatus: string) => {
    updateStatusMutation.mutate({ contactId, newStatus })
  }

  const handleDeleteContact = async (contactId: string) => {
    if (window.confirm("هل أنت متأكد أنك تريد حذف استفسار جهة الاتصال هذه؟")) {
      deleteMutation.mutate(contactId)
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
        <Button type="button" className="mt-4" onClick={() => queryClient.invalidateQueries({ queryKey: ['contacts'] })}>
          المحاولة مرة أخرى
        </Button>
      </div>
    )
  }

  const contacts: any = data || []
  const totalPages = data?.meta?.totalPages || 1

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">جهات الاتصال</h1>
          <p className="mt-2 text-gray-600">إدارة استفسارات ورسائل العملاء</p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>استفسارات الاتصال</CardTitle>
          <CardDescription>عرض وإدارة جميع الرسائل الواردة</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center space-x-2 mb-4 gap-2">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="بحث في جهات الاتصال..."
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value)
                  setCurrentPage(1)
                }}
                className="pl-8"
              />
            </div>
            <Select
              value={filterStatus}
              onValueChange={(value) => {
                setFilterStatus(value)
                setCurrentPage(1)
              }}
              dir={"rtl"}
            >
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="فلترة حسب الحالة" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">جميع الحالات</SelectItem>
                <SelectItem value="New">جديد</SelectItem>
                <SelectItem value="Pending">قيد المعالجة</SelectItem>
                <SelectItem value="Resolved">تم الحل</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow className="*:!text-start">
                  <TableHead>اسم الشركة</TableHead>
                  <TableHead>البريد الإلكتروني</TableHead>
                  {/* <TableHead>الهاتف</TableHead> */}
                  <TableHead>الحالة</TableHead>
                  <TableHead>تاريخ الاستلام</TableHead>
                  <TableHead className="text-right">الإجراءات</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {contacts.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={6} className="text-center py-8 text-gray-500">
                      لم يتم العثور على استفسارات اتصال.
                    </TableCell>
                  </TableRow>
                ) : (
                  contacts.map((contact: any) => (
                    <TableRow key={contact.id}>
                      <TableCell className="font-medium">{contact.companyName}</TableCell>
                      <TableCell>{contact.email}</TableCell>
                      {/* <TableCell>{contact.phone || "غير متوفر"}</TableCell> */}
                      <TableCell>{getStatusBadge(contact.status)}</TableCell>
                      <TableCell className="text-sm">{formatDate(contact.createdAt)}</TableCell>
                      <TableCell className="text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" className="h-8 w-8 p-0">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem className="flex items-center gap-2">
                              <Eye className="h-4 w-4" />
                              عرض الرسالة
                            </DropdownMenuItem>
                            {contact.status !== "Resolved" && (
                              <DropdownMenuItem
                                className="flex items-center gap-2"
                                onClick={() => handleUpdateStatus(contact.id, "Resolved")}
                              >
                                <CheckCircle2 className="h-4 w-4" />
                                تعيين كـ "تم الحل"
                              </DropdownMenuItem>
                            )}
                            {contact.status !== "Pending" && contact.status !== "New" && (
                              <DropdownMenuItem
                                className="flex items-center gap-2"
                                onClick={() => handleUpdateStatus(contact.id, "Pending")}
                              >
                                <Clock className="h-4 w-4" />
                                تعيين كـ "قيد المعالجة"
                              </DropdownMenuItem>
                            )}
                            <DropdownMenuItem
                              className="flex items-center gap-2 text-red-600"
                              onClick={() => handleDeleteContact(contact.id)}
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
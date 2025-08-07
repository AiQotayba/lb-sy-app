"use client"

import { Pagination } from "@/components/shared/pagination"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import useApi from "@/hooks/useApi"
import { getErrorMessage, safeToast } from "@/lib/utils"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { Building, Calendar, CheckCircle2, Eye, Loader2, Mail, Phone, Search, Trash, XCircle } from "lucide-react"
import { useEffect, useRef, useState } from "react"

interface Contact {
  id: string
  companyName: string
  email: string
  phone?: string
  status: "New" | "Pending" | "Resolved"
  createdAt: string
  message: string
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

type ContactsResponse = ApiResponse<Contact[]>

export default function ContactsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState("")
  const [filterStatus, setFilterStatus] = useState("all")
  const [currentPage, setCurrentPage] = useState(1)
  const [selectedContact, setSelectedContact] = useState<Contact | null>(null)
  const [isMessageDialogOpen, setIsMessageDialogOpen] = useState(false)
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

  const { data, isLoading, error } = useQuery<ContactsResponse>({
    queryKey: ['contacts', currentPage, debouncedSearchTerm, filterStatus],
    queryFn: async (): Promise<ContactsResponse> => {
      const response = await api.get<ContactsResponse>(
        `/admin/contacts?page=${currentPage}&limit=${itemsPerPage}&lang=en${debouncedSearchTerm ? `&search=${debouncedSearchTerm}` : ''
        }${filterStatus !== 'all' ? `&status=${filterStatus}` : ''}`
      )
      if (!response.success) {
        // Create a proper Error object with the message
        const errorMessage = response.message || "فشل تحميل جهات الاتصال"
        throw new Error(errorMessage)
      }
      return response as ContactsResponse
    },
    retry: 2,
    staleTime: 5 * 60 * 1000, // 5 minutes
  })

  const updateStatusMutation = useMutation({
    mutationFn: async ({ contactId, newStatus }: { contactId: string; newStatus: string }) => {
      const response = await api.put(`/admin/contacts/${contactId}/status`, { status: newStatus })
      if (!response.success) {
        const errorMessage = response.message || "فشل تحديث حالة جهة الاتصال"
        throw new Error(errorMessage)
      }
      return response.data
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['contacts'] })
      safeToast('success', "تم تحديث حالة جهة الاتصال بنجاح")
    },
    onError: (error: any) => {
      const errorMessage = getErrorMessage(error)
      safeToast('error', errorMessage)
    }
  })

  const deleteMutation = useMutation({
    mutationFn: async (contactId: string) => {
      const response = await api.delete(`/admin/contacts/${contactId}`)
      if (!response.success) {
        const errorMessage = response.message || "فشل حذف جهة الاتصال"
        throw new Error(errorMessage)
      }
      return response.data
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['contacts'] })
      safeToast('success', "تم حذف جهة الاتصال بنجاح")
    },
    onError: (error: any) => {
      const errorMessage = getErrorMessage(error)
      safeToast('error', errorMessage)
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

  const handleViewMessage = (contact: Contact) => {
    setSelectedContact(contact)
    setIsMessageDialogOpen(true)
  }

  const handleCloseMessageDialog = () => {
    setIsMessageDialogOpen(false)
    setSelectedContact(null)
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

  const contacts: Contact[] = data?.data || []
  const pagination = data?.pagination || { totalPages: 1, total: 0, page: 1 }
  const totalPages = pagination.totalPages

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
          <CardDescription>
            عرض وإدارة جميع الرسائل الواردة
            {pagination.total > 0 && (
              <span className="block text-sm text-muted-foreground mt-1">
                إجمالي الرسائل: {pagination.total} | الصفحة {pagination.page} من {pagination.totalPages}
              </span>
            )}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center space-x-2 mb-4 gap-2">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="بحث في جهات الاتصال..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-8"
                ref={searchInputRef}
              />
            </div>
          </div>

          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow className="*:!text-start">
                  <TableHead>اسم الشركة</TableHead>
                  <TableHead>البريد الإلكتروني</TableHead>
                  <TableHead>الحالة</TableHead>
                  <TableHead>تاريخ الاستلام</TableHead>
                  <TableHead className="text-right">الإجراءات</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {contacts.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={5} className="text-center py-8 text-gray-500">
                      لم يتم العثور على استفسارات اتصال.
                    </TableCell>
                  </TableRow>
                ) : (
                  contacts.map((contact: Contact) => (
                    <TableRow key={contact.id}>
                      <TableCell className="font-medium">{contact.companyName}</TableCell>
                      <TableCell>{contact.email}</TableCell>
                      <TableCell>{getStatusBadge(contact.status)}</TableCell>
                      <TableCell className="text-sm">{formatDate(contact.createdAt)}</TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center gap-2 justify-end">
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-8 px-3"
                            onClick={() => handleViewMessage(contact)}
                          >
                            <Eye className="h-4 w-4 mx-1" />
                            </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-8 px-3 text-red-600 hover:text-red-700"
                              onClick={() => handleDeleteContact(contact.id)}
                            >
                            <Trash className="h-4 w-4 mx-1" />
                          </Button>
                        </div>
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

      {/* Message View Dialog */}
      <Dialog open={isMessageDialogOpen} onOpenChange={setIsMessageDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-xl">
              <Mail className="h-5 w-5 text-[#E53935]" />
              تفاصيل الرسالة
            </DialogTitle>
            <DialogDescription>
              عرض تفاصيل كاملة لرسالة جهة الاتصال
            </DialogDescription>
          </DialogHeader>

          {selectedContact && (
            <div className="space-y-6">
              {/* Contact Info Card */}
              <Card className="bg-gray-50">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <Building className="h-5 w-5 text-[#E53935]" />
                    معلومات جهة الاتصال
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-600">اسم الشركة</label>
                      <p className="text-lg font-semibold">{selectedContact.companyName}</p>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-600">البريد الإلكتروني</label>
                      <p className="text-lg">{selectedContact.email}</p>
                    </div>
                    {selectedContact.phone && (
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-600">رقم الهاتف</label>
                        <p className="text-lg flex items-center gap-2">
                          <Phone className="h-4 w-4 text-[#E53935]" />
                          {selectedContact.phone}
                        </p>
                      </div>
                    )}
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-600">تاريخ الاستلام</label>
                      <p className="text-lg flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-[#E53935]" />
                        {formatDate(selectedContact.createdAt)}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-600">الحالة</label>
                    <div>{getStatusBadge(selectedContact.status)}</div>
                  </div>
                </CardContent>
              </Card>

              {/* Message Content Card */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <Mail className="h-5 w-5 text-[#E53935]" />
                    محتوى الرسالة
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="bg-white border rounded-lg p-6 min-h-[200px]">
                    <p className="text-gray-800 leading-relaxed whitespace-pre-wrap">
                      {selectedContact.message}
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Action Buttons */}
              <div className="flex items-center justify-end pt-4 border-t">
                <div className="flex gap-2 justify-end">
                  <Button
                    variant="outline"
                    onClick={handleCloseMessageDialog}
                  >
                    إغلاق
                  </Button>
                  <Button
                    variant="destructive"
                    onClick={() => {
                      handleDeleteContact(selectedContact.id)
                      handleCloseMessageDialog()
                    }}
                  >
                    <Trash className="h-4 w-4 ml-2" />
                    حذف
                  </Button>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
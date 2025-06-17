"use client"

import { useState, useEffect, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, MoreHorizontal, Eye, Trash, Loader2, XCircle, CheckCircle2, Clock } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { apiGetContacts, apiUpdateContactStatus, apiDeleteContact } from "@/lib/mock-api-data"
import { Pagination } from "@/components/shared/pagination"

export default function ContactsPage() {
  const { toast } = useToast()
  const [contacts, setContacts] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [searchTerm, setSearchTerm] = useState("")
  const [filterStatus, setFilterStatus] = useState("all")
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const itemsPerPage = 10

  const fetchContacts = useCallback(async () => {
    setLoading(true)
    setError(null)
    const response = await apiGetContacts(currentPage, itemsPerPage, searchTerm, filterStatus)
    if (response.data) {
      setContacts(response.data)
      setTotalPages(response.totalPages || 1)
    } else {
      setError(response.error)
    }
    setLoading(false)
  }, [currentPage, itemsPerPage, searchTerm, filterStatus])

  useEffect(() => {
    fetchContacts()
  }, [fetchContacts])

  const handlePageChange = (page: number) => {
    setCurrentPage(page)
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "New":
        return <Badge className="bg-blue-500 text-white">New</Badge>
      case "Pending":
        return (
          <Badge variant="secondary" className="bg-yellow-500 text-white">
            Pending
          </Badge>
        )
      case "Resolved":
        return (
          <Badge className="bg-green-500 text-white">
            <CheckCircle2 className="h-3 w-3 mr-1" />
            Resolved
          </Badge>
        )
      default:
        return <Badge variant="outline">{status}</Badge>
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  const handleUpdateStatus = async (contactId: string, newStatus: string) => {
    const response = await apiUpdateContactStatus(contactId, newStatus)
    if (response.data) {
      toast({
        title: "Status Updated!",
        description: `Contact status updated to ${newStatus}.`,
      })
      fetchContacts() // Re-fetch contacts to update the list
    } else {
      toast({
        title: "Error",
        description: response.error || "Failed to update status. Please try again.",
        variant: "destructive",
      })
    }
  }

  const handleDeleteContact = async (contactId: string) => {
    if (window.confirm("Are you sure you want to delete this contact inquiry?")) {
      const response = await apiDeleteContact(contactId)
      if (response.data) {
        toast({
          title: "Contact Deleted!",
          description: `Contact inquiry with ID ${contactId} has been removed.`,
          variant: "destructive",
        })
        fetchContacts() // Re-fetch contacts after deletion
      } else {
        toast({
          title: "Error",
          description: response.error || "Failed to delete contact. Please try again.",
          variant: "destructive",
        })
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
        <Button className="mt-4" onClick={fetchContacts}>
          Try Again
        </Button>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Contacts</h1>
          <p className="mt-2 text-gray-600">Manage customer inquiries and messages</p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Contact Inquiries</CardTitle>
          <CardDescription>View and manage all incoming messages</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center space-x-2 mb-4">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search contacts..."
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
            >
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Filter by Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Statuses</SelectItem>
                <SelectItem value="New">New</SelectItem>
                <SelectItem value="Pending">Pending</SelectItem>
                <SelectItem value="Resolved">Resolved</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Company Name</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Phone</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Received</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {contacts.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={6} className="text-center py-8 text-gray-500">
                      No contact inquiries found.
                    </TableCell>
                  </TableRow>
                ) : (
                  contacts.map((contact) => (
                    <TableRow key={contact.id}>
                      <TableCell className="font-medium">{contact.companyName}</TableCell>
                      <TableCell>{contact.email}</TableCell>
                      <TableCell>{contact.phone || "N/A"}</TableCell>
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
                              View Message
                            </DropdownMenuItem>
                            {contact.status !== "Resolved" && (
                              <DropdownMenuItem
                                className="flex items-center gap-2"
                                onClick={() => handleUpdateStatus(contact.id, "Resolved")}
                              >
                                <CheckCircle2 className="h-4 w-4" />
                                Mark as Resolved
                              </DropdownMenuItem>
                            )}
                            {contact.status !== "Pending" && contact.status !== "New" && (
                              <DropdownMenuItem
                                className="flex items-center gap-2"
                                onClick={() => handleUpdateStatus(contact.id, "Pending")}
                              >
                                <Clock className="h-4 w-4" />
                                Mark as Pending
                              </DropdownMenuItem>
                            )}
                            <DropdownMenuItem
                              className="flex items-center gap-2 text-red-600"
                              onClick={() => handleDeleteContact(contact.id)}
                            >
                              <Trash className="h-4 w-4" />
                              Delete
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

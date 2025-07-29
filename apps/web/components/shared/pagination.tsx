"use client"

// components/shared/pagination.tsx
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight } from "lucide-react"

interface PaginationProps {
  currentPage: number
  totalPages: number
  onPageChange: (page: number) => void
}

export function Pagination({ currentPage, totalPages, onPageChange }: PaginationProps) {
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1)

  return (
    <div className="flex flex-row-reverse items-center justify-center space-x-2 py-4" dir="ltr">
      <Button variant="outline" size="icon" className="mx-2" onClick={() => onPageChange(currentPage - 1)} disabled={currentPage === 1}>
        <ChevronRight className="h-4 w-4" />
      </Button>
      {pages.map((page) => (
        <Button key={page} variant={currentPage === page ? "default" : "outline"} onClick={() => onPageChange(page)}>
          {page}
        </Button>
      ))}
      <Button
        variant="outline"
        size="icon"
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
      >
        <ChevronLeft className="h-4 w-4" />
      </Button>
    </div>
  )
}

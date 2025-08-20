export interface ApiResponse<T = any> {
  success: boolean
  data?: T
  message?: string
  error?: {
    code: string
    message: string
    details?: any
  }
  pagination?: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
}

export interface PaginationQuery {
  page?: number
  limit?: number
  sort?: string
  order?: "asc" | "desc"
}

export interface ProductQuery extends PaginationQuery {
  category?: string
  featured?: boolean
  search?: string
  viewHome?: boolean
}

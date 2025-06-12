import type { PaginationQuery } from "@/types/dto/response/api.dto"

export interface PaginationOptions {
  page: number
  limit: number
  skip: number
  sort: Record<string, 1 | -1>
}

export class PaginationUtil {
  static getPaginationOptions(query: PaginationQuery): PaginationOptions {
    const page = Math.max(1, Number(query.page) || 1)
    const limit = Math.min(100, Math.max(1, Number(query.limit) || 10))
    const skip = (page - 1) * limit

    const sortField = query.sort || "createdAt"
    const sortOrder = query.order === "asc" ? 1 : -1
    const sort: any = { [sortField]: sortOrder }

    return { page, limit, skip, sort }
  }

  static getMetadata(page: number, limit: number, total: number) {
    const totalPages = Math.ceil(total / limit)
    const hasNext = page < totalPages
    const hasPrev = page > 1

    return {
      page,
      limit,
      total,
      totalPages,
      hasNext,
      hasPrev,
    }
  }
}

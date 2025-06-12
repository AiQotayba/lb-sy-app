import type { Response } from "express"
import type { ApiResponse } from "@/types/dto/response/api.dto"

export class ApiResponseUtil {
  static success<T>(res: Response, data?: T, message?: string, statusCode = 200): Response<ApiResponse<T>> {
    return res.status(statusCode).json({
      success: true,
      data,
      message,
    })
  }

  static error(res: Response, code: string, message: string, statusCode = 400, details?: any): Response<ApiResponse> {
    return res.status(statusCode).json({
      success: false,
      error: {
        code,
        message,
        details,
      },
    })
  }

  static paginated<T>(
    res: Response,
    data: T[],
    page: number,
    limit: number,
    total: number,
    message?: string,
  ): Response<ApiResponse<T[]>> {
    const totalPages = Math.ceil(total / limit)

    return res.status(200).json({
      success: true,
      data,
      message,
      pagination: {
        page,
        limit,
        total,
        totalPages,
      },
    })
  }
}

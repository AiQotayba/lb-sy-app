import type { Request, Response } from "express"
import { Contact } from "@/models/Contact.model"
import { Product } from "@/models/Product.model"
import { ApiResponseUtil } from "@/utils/apiResponse"
import { PaginationUtil } from "@/utils/pagination"
import { SecurityUtil } from "@/utils/security"
import { asyncHandler } from "@/middlewares/error.middleware"
import { NotFoundError, ValidationError } from "@/middlewares/error.middleware"
import type { ContactRequest } from "@/types/dto/request/contact.dto"
import type { PaginationQuery } from "@/types/dto/response/api.dto"

interface ContactQuery extends PaginationQuery {
  status?: "new" | "read" | "replied" | "archived"
  language?: "en" | "ar"
  search?: string
}

export class ContactController {
  // Public: Submit contact form
  static submitContact = asyncHandler(async (req: Request<{}, {}, ContactRequest>, res: Response) => {
    const contactData = req.body

    // Create contact submission with additional metadata
    const contact = await Contact.create({
      ...contactData,
      ipAddress: SecurityUtil.getClientIP(req),
      userAgent: req.get("User-Agent")?.substring(0, 500),
      status: "new",
    })

    // Don't expose sensitive data in response
    const response = {
      id: contact._id,
      companyName: contact.companyName,
      email: contact.email,
      message: contact.message,
      language: contact.language,
      status: contact.status,
      createdAt: contact.createdAt,
    }

    ApiResponseUtil.success(res, response, "Contact form submitted successfully", 201)
  })

  // Admin: Get all contact submissions
  static getContacts = asyncHandler(async (req: Request<{}, {}, {}, ContactQuery>, res: Response) => {
    const { status, language, search } = req.query
    const { page, limit, skip, sort } = PaginationUtil.getPaginationOptions(req.query)

    // Build filter query
    const filter: any = {}

    if (status) {
      filter.status = status
    }

    if (language) {
      filter.language = language
    }

    if (search) {
      const searchRegex = new RegExp(SecurityUtil.sanitizeInput(search), "i")
      filter.$or = [{ companyName: searchRegex }, { email: searchRegex }, { message: searchRegex }]
    }

    const [contacts, total] = await Promise.all([
      Contact.find(filter).sort(sort).skip(skip).limit(limit),
      Contact.countDocuments(filter),
    ])

    ApiResponseUtil.paginated(res, contacts, page, limit, total, "Contact submissions retrieved successfully")
  })

  // Admin: Get single contact submission
  static getContactById = asyncHandler(async (req: Request<{ id: string }>, res: Response) => {
    const { id } = req.params

    if (!SecurityUtil.isValidObjectId(id)) {
      throw new ValidationError("Invalid contact ID format")
    }

    const contact = await Contact.findById(id)

    if (!contact) {
      throw new NotFoundError("Contact submission")
    }

    // Mark as read if it was new
    if (contact.status === "new") {
      contact.status = "read"
      await contact.save()
    }

    ApiResponseUtil.success(res, contact, "Contact submission retrieved successfully")
  })

  // Admin: Update contact status
  static updateContactStatus = asyncHandler(async (req: Request<{ id: string }>, res: Response) => {
    const { id } = req.params
    const { status } = req.body

    if (!SecurityUtil.isValidObjectId(id)) {
      throw new ValidationError("Invalid contact ID format")
    }

    if (!["new", "read", "replied", "archived"].includes(status)) {
      throw new ValidationError("Invalid status value")
    }

    const contact = await Contact.findByIdAndUpdate(id, { status }, { new: true, runValidators: true })
    if (!contact) {
      throw new NotFoundError("Contact submission")
    }

    ApiResponseUtil.success(res, contact, "Contact status updated successfully")
  })

  // Admin: Delete contact submission
  static deleteContact = asyncHandler(async (req: Request<{ id: string }>, res: Response) => {
    const { id } = req.params

    if (!SecurityUtil.isValidObjectId(id)) {
      throw new ValidationError("Invalid contact ID format")
    }

    const contact = await Contact.findByIdAndDelete(id)

    if (!contact) {
      throw new NotFoundError("Contact submission")
    }

    ApiResponseUtil.success(res, null, "Contact submission deleted successfully", 204)
  })

  // Admin: Get contact statistics
  static getContactStats = asyncHandler(async (req: Request, res: Response) => {
    const [statusStats, languageStats, recentContacts, totalContacts] = await Promise.all([
      // Status distribution
      Contact.aggregate([
        {
          $group: {
            _id: "$status",
            count: { $sum: 1 },
          },
        },
      ]),

      // Language distribution
      Contact.aggregate([
        {
          $group: {
            _id: "$language",
            count: { $sum: 1 },
          },
        },
      ]),

      // Recent contacts (last 30 days)
      Contact.countDocuments({
        createdAt: { $gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000) },
      }),

      // Total contacts
      Contact.countDocuments({}),
    ])

    const response = {
      totalContacts,
      recentContacts,
      statusDistribution: statusStats.reduce(
        (acc, item) => {
          acc[item._id] = item.count
          return acc
        },
        {} as Record<string, number>,
      ),
      languageDistribution: languageStats.reduce(
        (acc, item) => {
          acc[item._id] = item.count
          return acc
        },
        {} as Record<string, number>,
      )
    }

    ApiResponseUtil.success(res, response, "Contact statistics retrieved successfully")
  })

  // Admin: Bulk update contact status
  static bulkUpdateStatus = asyncHandler(async (req: Request, res: Response) => {
    const { contactIds, status } = req.body

    if (!Array.isArray(contactIds) || contactIds.length === 0) {
      throw new ValidationError("Contact IDs array is required")
    }

    if (!["new", "read", "replied", "archived"].includes(status)) {
      throw new ValidationError("Invalid status value")
    }

    // Validate all IDs
    const invalidIds = contactIds.filter((id) => !SecurityUtil.isValidObjectId(id))
    if (invalidIds.length > 0) {
      throw new ValidationError("Invalid contact ID format in the list")
    }

    const result = await Contact.updateMany({ _id: { $in: contactIds } }, { status }, { runValidators: true })

    ApiResponseUtil.success(
      res,
      {
        updatedCount: result.modifiedCount,
        matchedCount: result.matchedCount,
      },
      "Contact statuses updated successfully",
    )
  })
}

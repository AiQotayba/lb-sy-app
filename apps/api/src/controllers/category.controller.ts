import type { Request, Response } from "express"
import { Category } from "@/models/Category.model"
import { Product } from "@/models/Product.model"
import { ApiResponseUtil } from "@/utils/apiResponse"
import { PaginationUtil } from "@/utils/pagination"
import { SecurityUtil } from "@/utils/security"
import { asyncHandler } from "@/middlewares/error.middleware"
import { NotFoundError, ValidationError, ConflictError } from "@/middlewares/error.middleware"
import type { CreateCategoryRequest, UpdateCategoryRequest } from "@/types/dto/request/category.dto"
import type { PaginationQuery } from "@/types/dto/response/api.dto"
import { LocalizedString } from "@/types/dto/request/product.dto"

export class CategoryController {
  // Public: Get all categories
  static getCategories = asyncHandler(async (req: Request<{}, {}, {}, PaginationQuery>, res: Response) => {
    const { page, limit, skip, sort } = PaginationUtil.getPaginationOptions(req.query)

    const lang = req.lang as keyof LocalizedString

    const [categories, total] = await Promise.all([
      Category.find({}).populate("productCount").sort(sort).skip(skip).limit(limit).lean(),
      Category.countDocuments({}),
    ])

    // Localize categories
    const localizedCategories = categories.map((category) => ({
      id: category._id,
      name: category.name[lang],
      slug: category.slug,
      image: category.image,
      productCount: category.productCount || 0,
      createdAt: category.createdAt,
      updatedAt: category.updatedAt,
    }))

    ApiResponseUtil.paginated(res, localizedCategories, page, limit, total, "Categories retrieved successfully")
  })

  // Public: Get category by slug with products
  static getCategoryBySlug = asyncHandler(async (req: Request, res: Response) => {
    const { slug } = req.params

    const lang = req.lang as keyof LocalizedString

    const { page, limit, skip } = PaginationUtil.getPaginationOptions(req.query)

    // Find category by slug (check both languages)
    const category = await Category.findOne({ $or: [{ "slug": slug }] }).lean()

    if (!category) {
      throw new NotFoundError("Category")
    }

    // Get products in this category with pagination
    const [products, productTotal] = await Promise.all([
      Product.find({ category: category._id }).sort({ isFeatured: -1, createdAt: -1 }).skip(skip).limit(limit).lean(),
      Product.countDocuments({ category: category._id }),
    ])

    // Localize products
    const localizedProducts = products.map((product) => ({
      id: product._id,
      name: product.name[lang],
      description: product.description[lang],
      images: product.images,
      createdAt: product.createdAt,
      updatedAt: product.updatedAt,
    }))

    const response = {
      category: {
        id: category._id,
        name: category.name[lang],
        slug: category.slug,
        image: category.image,
        createdAt: category.createdAt,
        updatedAt: category.updatedAt,
      },
      products: localizedProducts,
      pagination: PaginationUtil.getMetadata(page, limit, productTotal),
    }

    ApiResponseUtil.success(res, response, "Category with products retrieved successfully")
  })

  // Admin: Create new category
  static createCategory = asyncHandler(async (req: Request<{}, {}, CreateCategoryRequest>, res: Response) => {
    const categoryData = req.body

    // Check for duplicate slugs (will be auto-generated if not provided)
    const existingCategory = await Category.findOne({
      $or: [{ "name.en": categoryData.name.en }, { "name.ar": categoryData.name.ar }],
    })

    if (existingCategory) {
      throw new ConflictError("Category with this name already exists")
    }

    const category = await Category.create(categoryData)

    ApiResponseUtil.success(res, category, "Category created successfully", 201)
  })

  // Admin: Update category
  static updateCategory = asyncHandler(
    async (req: Request<{ id: string }, {}, UpdateCategoryRequest>, res: Response) => {
      const { id } = req.params
      const updateData = req.body

      if (!SecurityUtil.isValidObjectId(id)) {
        throw new ValidationError("Invalid category ID format")
      }

      // Check for duplicate names if updating
      if (updateData.name) {
        const existingCategory = await Category.findOne({
          _id: { $ne: id },
          $or: [{ "name.en": updateData.name.en }, { "name.ar": updateData.name.ar }],
        })

        if (existingCategory) {
          throw new ConflictError("Category with this name already exists")
        }
      }

      const category = await Category.findByIdAndUpdate(id, updateData, {
        new: true,
        runValidators: true,
      }).populate("productCount")

      if (!category) {
        throw new NotFoundError("Category")
      }

      ApiResponseUtil.success(res, category, "Category updated successfully")
    },
  )

  // Admin: Delete category
  static deleteCategory = asyncHandler(async (req: Request<{ id: string }>, res: Response) => {
    const { id } = req.params

    if (!SecurityUtil.isValidObjectId(id)) {
      throw new ValidationError("Invalid category ID format")
    }

    // Check if category has products
    const productCount = await Product.countDocuments({ category: id })
    if (productCount > 0) {
      throw new ConflictError("Cannot delete category with existing products")
    }

    const category = await Category.findByIdAndDelete(id)

    if (!category) {
      throw new NotFoundError("Category")
    }

    ApiResponseUtil.success(res, null, "Category deleted successfully", 204)
  })

  // Admin: Get all categories (with full data)
  static getAdminCategories = asyncHandler(async (req: Request<{}, {}, {}, PaginationQuery>, res: Response) => {
    const { page, limit, skip, sort } = PaginationUtil.getPaginationOptions(req.query)

    const [categories, total] = await Promise.all([
      Category.find({}).sort(sort).skip(skip).limit(limit),
      Category.countDocuments({}),
    ])

    ApiResponseUtil.paginated(res, categories, page, limit, total, "Categories retrieved successfully")
  })

  // Admin: Get category statistics
  static getCategoryStats = asyncHandler(async (req: Request, res: Response) => {
    const stats = await Category.aggregate([
      {
        $lookup: {
          from: "products",
          localField: "_id",
          foreignField: "category",
          as: "products",
        },
      },
      {
        $project: {
          name: 1,
          slug: 1,
          image: 1,
          productCount: { $size: "$products" },
          featuredProductCount: {
            $size: {
              $filter: {
                input: "$products",
                cond: { $eq: ["$$this.isFeatured", true] },
              },
            },
          },
          createdAt: 1,
          updatedAt: 1,
        },
      },
      {
        $sort: { productCount: -1 },
      },
    ])

    const totalCategories = await Category.countDocuments({})
    const totalProducts = await Product.countDocuments({})

    const response = {
      totalCategories,
      totalProducts,
      categories: stats,
    }

    ApiResponseUtil.success(res, response, "Category statistics retrieved successfully")
  })
}

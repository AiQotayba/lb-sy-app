import { asyncHandler, NotFoundError, ValidationError } from "@/middlewares/error.middleware"
import { Category } from "@/models/Category.model"
import { Product } from "@/models/Product.model"
import type { CreateProductRequest, LocalizedString, UpdateProductRequest } from "@/types/dto/request/product.dto"
import type { ProductQuery } from "@/types/dto/response/api.dto"
import { ApiResponseUtil } from "@/utils/apiResponse"
import { PaginationUtil } from "@/utils/pagination"
import { SecurityUtil } from "@/utils/security"
import type { Request, Response } from "express"


export class ProductController {
  // Public: Get all products with filtering and pagination
  static getProducts = asyncHandler(async (req: Request<{ lang: any }, {}, {}, ProductQuery>, res: Response) => {
    const { category, search } = req.query
    const { page, limit, skip, sort } = PaginationUtil.getPaginationOptions(req.query)

    const lang = req.lang as keyof LocalizedString

    // Build filter query
    const filter: any = {}

    if (category && SecurityUtil.isValidObjectId(category)) filter.category = category

    // Add text search if provided
    if (search) {
      filter.$text = { $search: SecurityUtil.sanitizeInput(search) }
    }

    // Execute query with population
    const [products, total] = await Promise.all([
      Product.find(filter)
        .populate("category", `name.${lang} slug.${lang} image`)
        .sort(sort)
        .skip(skip)
        .limit(limit)
        .lean(),
      Product.countDocuments(filter),
    ])

    // Transform products for response (localize content)
    const localizedProducts = products.map((product) => ({
      id: product._id,
      name: product.name[lang],
      description: product.description[lang],
      category: product.category,
      images: product.images,
      price: product.price,
      createdAt: product.createdAt,
      updatedAt: product.updatedAt,
    }))

    ApiResponseUtil.paginated(res, localizedProducts, page, limit, total, "Products retrieved successfully")
  })

  // Public: Get single product by ID
  static getProductById = asyncHandler(async (req: Request<{ id: string }>, res: Response) => {
    const { id } = req.params

    const lang = req.lang as keyof LocalizedString

    if (typeof id !== "string" || !SecurityUtil.isValidObjectId(id)) {
      throw new ValidationError("Invalid product ID format")
    }

    const product = await Product.findById(id)
      .populate("category", `name slug image description `)
      .lean()
    console.log("Retrieved product:", product);

    if (!product) {
      throw new NotFoundError("Product")
    }

    // Localize product content
    const localizedProduct = {
      id: product._id,
      name: product.name[lang],
      description: product.description[lang],
      category: product.category,
      images: product.images,
      price: product.price,
      createdAt: product.createdAt,
      updatedAt: product.updatedAt,
    }

    ApiResponseUtil.success(res, localizedProduct, "Product retrieved successfully")
  })

  // Admin: Create new product
  static createProduct = asyncHandler(async (req: Request<{}, {}, CreateProductRequest>, res: Response) => {
    const productData: any = req.body

    // Verify category exists
    const category = await Category.findById(productData.category)

    if (!category) {
      throw new ValidationError("Category not found")
    }

    // Create product
    const product = await Product.create(productData)

    // Populate category for response
    await product.populate("category", "name slug image")

    ApiResponseUtil.success(res, product, "Product created successfully", 201)
  })

  // Admin: Update product
  static updateProduct = asyncHandler(async (req: Request<{ id: string }, {}, UpdateProductRequest>, res: Response) => {
    const { id } = req.params
    const updateData = req.body

    if (!SecurityUtil.isValidObjectId(id)) {
      throw new ValidationError("Invalid product ID format")
    }

    // Verify category exists if being updated
    if (updateData.category) {
      const category = await Category.findById(updateData.category)
      if (!category) {
        throw new ValidationError("Category not found")
      }
    }

    const product = await Product.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true,
    }).populate("category", "name slug image")

    if (!product) {
      throw new NotFoundError("Product")
    }

    ApiResponseUtil.success(res, product, "Product updated successfully")
  })

  // Admin: Delete product
  static deleteProduct = asyncHandler(async (req: Request<{ id: string }>, res: Response) => {
    const { id } = req.params

    if (!SecurityUtil.isValidObjectId(id)) {
      throw new ValidationError("Invalid product ID format")
    }

    const product = await Product.findByIdAndDelete(id)

    if (!product) {
      throw new NotFoundError("Product")
    }

    ApiResponseUtil.success(res, null, "Product deleted successfully", 204)
  })

  // Admin: Get all products (with full data)
  static getAdminProducts = asyncHandler(async (req: Request<{}, {}, {}, ProductQuery>, res: Response) => {
    const { category, search } = req.query
    const { page, limit, skip, sort } = PaginationUtil.getPaginationOptions(req.query)

    // Build filter query
    const filter: any = {}

    if (category && SecurityUtil.isValidObjectId(category)) {
      filter.category = category
    }

    if (search) {
      filter.$text = { $search: SecurityUtil.sanitizeInput(search) }
    }

    // Execute query with population
    const [products, total] = await Promise.all([
      Product.find(filter).populate("category", "name slug image").sort(sort).skip(skip).limit(limit),
      Product.countDocuments(filter),
    ])

    ApiResponseUtil.paginated(res, products, page, limit, total, "Products retrieved successfully")
  })

  // Admin: Toggle featured status

}

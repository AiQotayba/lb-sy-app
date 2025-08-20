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
    const { category, search , viewHome } = req.query
    const { page, limit, skip, sort } = PaginationUtil.getPaginationOptions(req.query)

    const lang = req.lang as keyof LocalizedString

    // Build filter query
    const filter: any = {}

    if (category && SecurityUtil.isValidObjectId(category)) filter.category = category

    if (viewHome) filter.viewHome = viewHome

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
    const localizedProducts = products.map((product: any) => ({
      id: product._id,
      name: product.name[lang],
      description: product.description[lang],
      category: product.category,
      images: product.images,
      price: product.price,
      viewHome: product.viewHome,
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

    const product = await Product.findOne({ _id: id }).select("-__v -updatedAt")
      .populate("category", `name slug image description `)
      .lean()

    if (!product) throw new NotFoundError("Product")
    
    ApiResponseUtil.success(res, product, "Product retrieved successfully")
  })

  // Admin: Create new product
  static createProduct = asyncHandler(async (req: Request<{}, {}, CreateProductRequest>, res: Response) => {
    const productData: any = { ...req.body }

    // Normalize category to an ID string if an object was sent
    if (productData.category && typeof productData.category === "object") {
      productData.category = productData.category.id || productData.category._id || productData.category.toString?.()
    }

    // Ensure price is stored as string as per model
    if (productData.price != null && typeof productData.price !== "string") {
      productData.price = String(productData.price)
    }

    // Verify category exists
    const category = await Category.findById(productData.category)

    if (!category) {
      throw new ValidationError("Category not found")
    }
    console.log(productData);
    
    // Create product
    const product = await Product.create(productData)

    // Populate category for response
    await product.populate("category", "name slug image")

    ApiResponseUtil.success(res, product, "Product created successfully", 201)
  })

  // Admin: Update product
  static updateProduct = asyncHandler(async (req: Request<{ id: string }, {}, UpdateProductRequest>, res: Response) => {
    const { id } = req.params
    const updateData: any = { ...req.body }

    // Normalize category to an ID string if an object was sent
    if (updateData.category && typeof updateData.category === "object") {
      updateData.category = updateData.category.id || updateData.category._id || updateData.category.toString?.()
    }

    // Ensure price is stored as string as per model
    if (updateData.price != null && typeof updateData.price !== "string") {
      updateData.price = String(updateData.price)
    }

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
    console.log(product);
    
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

  // Admin: Toggle viewHome status
  static toggleViewHome = asyncHandler(async (req: Request<{ id: string }>, res: Response) => {
    const { id } = req.params
    const { viewHome } = req.body
    console.log(viewHome , id);
    

    const product = await Product.findByIdAndUpdate(id, { viewHome }, { new: true })

    ApiResponseUtil.success(res, product, "ViewHome status updated successfully")
  })
}

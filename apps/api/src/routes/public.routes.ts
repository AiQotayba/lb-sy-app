import { Router } from "express"
import { ProductController } from "@/controllers/product.controller"
import { CategoryController } from "@/controllers/category.controller"
import { ContactController } from "@/controllers/contact.controller"
import { languageMiddleware } from "@/middlewares/lang.middleware"
import { validateRequest, paginationSchema, mongoIdSchema } from "@/middlewares/validation.middleware"
import { ContactRequestSchema } from "@/types/dto/request/contact.dto"
import { publicRateLimit, contactRateLimit } from "@/middlewares/rateLimiter.middleware"
import { z } from "zod"

const router: Router = Router()

// Apply rate limiting to all public routes
// router.use(publicRateLimit)

// Apply language middleware to all routes
router.use(languageMiddleware)

// Product query schema
const productQuerySchema = paginationSchema.extend({
  category: z
    .string()
    .regex(/^[0-9a-fA-F]{24}$/)
    .optional(),
  featured: z
    .string()
    .optional()
    .transform((val) => val === "true"),
  search: z.string().optional(),
})

// Category query schema
const categorySlugSchema = z.object({ slug: z.string().min(1).max(100) })

// ==================== PRODUCT ROUTES ====================

/**
 * @route   GET /api/public/products
 * @desc    Get all products with filtering and pagination
 * @access  Public
 * @params  ?page=1&limit=10&category=id&featured=true&search=query&lang=en
 */
router.get("/products", validateRequest({ query: productQuerySchema }), ProductController.getProducts)

/**
 * @route   GET /api/public/products/:id
 * @desc    Get single product by ID
 * @access  Public
 * @params  lang header or query parameter
 */
router.get("/products/:id", validateRequest({ params: mongoIdSchema }), ProductController.getProductById)

// ==================== CATEGORY ROUTES ====================

/**
 * @route   GET /api/public/categories
 * @desc    Get all categories
 * @access  Public
 * @params  ?page=1&limit=10&lang=en
 */
router.get("/categories", validateRequest({ query: paginationSchema }), CategoryController.getCategories)

/**
 * @route   GET /api/public/categories/:slug
 * @desc    Get category by slug with products
 * @access  Public
 * @params  ?page=1&limit=10&lang=en
 */
router.get(
  "/categories/:slug",
  validateRequest({
    params: categorySlugSchema,
    query: paginationSchema,
  }),
  CategoryController.getCategoryBySlug,
)

// ==================== CONTACT ROUTES ====================

/**
 * @route   POST /api/public/contact
 * @desc    Submit contact form
 * @access  Public
 * @body    { companyName, email, products[], message, gdprConsent, language }
 */
router.post(
  "/contact",
  // contactRateLimit, // Apply stricter rate limiting for contact forms
  validateRequest({ body: ContactRequestSchema }),
  ContactController.submitContact,
)

// ==================== HEALTH CHECK ====================

/**
 * @route   GET /api/public/health
 * @desc    Health check endpoint
 * @access  Public
 */
router.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "API is healthy",
    timestamp: new Date().toISOString(),
    version: process.env.API_VERSION || "1.0.0",
  })
})

export { router as publicRoutes }

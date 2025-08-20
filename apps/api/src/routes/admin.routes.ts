import { handleMulterError, uploadMultiple, uploadSingle } from "@/config/multer"
import { AuthController } from "@/controllers/auth.controller"
import { CategoryController } from "@/controllers/category.controller"
import { ContactController } from "@/controllers/contact.controller"
import { ProductController } from "@/controllers/product.controller"
import { UploadController } from "@/controllers/upload.controller"
import { UserController } from "@/controllers/user.controller"
import { authenticateToken, requireAdmin, requireAdminOrEditor } from "@/middlewares/auth.middleware"
import { authRateLimit, uploadRateLimit } from "@/middlewares/rateLimiter.middleware"
import { mongoIdSchema, paginationSchema, validateRequest } from "@/middlewares/validation.middleware"
import { LoginRequestSchema, RefreshTokenRequestSchema } from "@/types/dto/request/auth.dto"
import { UpdateCategoryRequestSchema } from "@/types/dto/request/category.dto"
import { UpdateProductRequestSchema } from "@/types/dto/request/product.dto"
import { Router } from "express"
import { z } from "zod"

const router: Router = Router()

// ==================== AUTHENTICATION ROUTES ====================

/**
 * @route   POST /api/admin/auth/login
 * @desc    Admin login
 * @access  Public
 * @body    { username, password }
 */
router.post("/auth/login",
  // authRateLimit,
  validateRequest({ body: LoginRequestSchema }), AuthController.login)

/**
 * @route   POST /api/admin/auth/refresh
 * @desc    Refresh access token
 * @access  Public
 * @body    { refreshToken }
 */


/**
 * @route   POST /api/admin/auth/signup
 * @desc    Admin sign up
 * @access  Public
 * @body    { username, password, email, etc. } // Adjust as needed
 */
// router.post("/auth/signup", 
//   // authRateLimit, 
//   validateRequest({ body: SignUpRequestSchema }), AuthController.signup)

router.post(
  "/auth/refresh",
  authRateLimit,
  validateRequest({ body: RefreshTokenRequestSchema }),
  AuthController.refreshToken,
)

/**
 * @route   POST /api/admin/auth/logout
 * @desc    Admin logout
 * @access  Private (Admin/Editor)
 */
router.post("/auth/logout", authenticateToken, AuthController.logout)

/**
 * @route   GET /api/admin/auth/profile
 * @desc    Get current user profile
 * @access  Private (Admin/Editor)
 */
router.get("/auth/profile", authenticateToken, AuthController.getProfile)

// Apply authentication to all routes below
router.use(authenticateToken)

// ==================== USER MANAGEMENT ROUTES ====================

const userQuerySchema = paginationSchema
const changePasswordSchema = z.object({
  password: z.string().min(6).max(100),
})

/**
 * @route   GET /api/admin/users
 * @desc    Get all users
 * @access  Private (Admin)
 * 
   * @route   POST /api/admin/users
   * @desc    Create new user
   * @access  Private (Admin)
 */
router.get("/users", requireAdmin, validateRequest({ query: userQuerySchema }), UserController.getUsers)
  .post("/users", requireAdmin, UserController.createUser)

/**
 * @route   GET /api/admin/users/stats
 * @desc    Get user statistics
 * @access  Private (Admin)
 */
router.get("/users/stats", requireAdmin, UserController.getUserStats)

/**
 * @route   GET /api/admin/users/:id
 * @desc    Get single user 
 * 
 * @route   PUT /api/admin/users/:id
 * @desc    Update user 
 * 
 * @route   DELETE /api/admin/users/:id
 * @desc    Delete user
 * 
 * @access  Private (Admin)
 */
router.route("/users/:id")
  .get(requireAdmin, validateRequest({ params: mongoIdSchema }), UserController.getUserById)
  .put(requireAdmin, validateRequest({ params: mongoIdSchema }), UserController.updateUser)
  .delete(requireAdmin, validateRequest({ params: mongoIdSchema }), UserController.deleteUser)

/**
 * @route   PUT /api/admin/users/:id/password
 * @desc    Change user password
 * @access  Private (Admin)
 */
router.put(
  "/users/:id/password",
  requireAdmin,
  validateRequest({
    params: mongoIdSchema,
    body: changePasswordSchema,
  }),
  UserController.changeUserPassword,
)

// ==================== PRODUCT MANAGEMENT ROUTES ====================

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

/**
 * @route   GET /api/admin/products
 * @desc    Get all products (admin view)
 * 
 * @route   POST /api/admin/products
 * @desc    Create new product
 * 
 * @access  Private (Admin/Editor)
 */

router
  .route("/products")
  .get(requireAdminOrEditor, validateRequest({ query: productQuerySchema }), ProductController.getAdminProducts)
  .post(requireAdminOrEditor, ProductController.createProduct)


/**
 * @access  Private (Admin/Editor)
 * 
 * @route   PUT /api/admin/products/:id
 * @desc    Update product
 * 
 * @route   DELETE /api/admin/products/:id
 * @desc    Delete product
 */
router
  .route("/products/:id")
  .get(requireAdminOrEditor, validateRequest({ params: mongoIdSchema }), ProductController.getProductById)
  .put(requireAdminOrEditor, validateRequest({ params: mongoIdSchema, body: UpdateProductRequestSchema }), ProductController.updateProduct)
  .delete(requireAdmin, validateRequest({ params: mongoIdSchema }), ProductController.deleteProduct)

/**
 * @route   PATCH /api/admin/products/:id/view-home
 * @desc    Toggle viewHome status
 * @access  Private (Admin/Editor)
 */

router.put(
  "/products/:id/view-home",
  requireAdminOrEditor,
  validateRequest({ params: mongoIdSchema }),
  ProductController.toggleViewHome,
)
// ==================== CATEGORY MANAGEMENT ROUTES ====================

// Slug validation schema for category routes
const categorySlugSchema = z.object({
  slug: z.string()
    .min(1, "Slug is required")
    .max(100, "Slug cannot exceed 100 characters")
    .regex(/^[a-z0-9-]+$/, "Slug can only contain lowercase letters, numbers, and hyphens"),
})

/**
 * @route   GET /api/admin/categories/stats
 * @desc    Get category statistics
 * @access  Private (Admin/Editor)
 */
router.get("/categories/stats", requireAdminOrEditor, CategoryController.getCategoryStats)

/**
 * @access  Private (Admin/Editor)
 * 
 * @route   GET /api/admin/categories
 * @desc    Get all categories (admin view)
 * 
 * @route   POST /api/admin/categories
 * @desc    Create new category
 */
router
  .route("/categories")
  .get(requireAdminOrEditor, validateRequest({ query: paginationSchema }), CategoryController.getAdminCategories)
  .post(requireAdminOrEditor, CategoryController.createCategory)

/**
 * @route   GET /api/admin/categories/:slug
 * @desc    Get category by slug (admin view with both languages)
 * @access  Private (Admin/Editor)
 */
router.get(
  "/categories/:slug",
  requireAdminOrEditor,
  validateRequest({ params: categorySlugSchema }),
  CategoryController.getAdminCategoryBySlug,
)

/**
 * @access  Private (Admin/Editor)
 * 
 * @route   PUT /api/admin/categories/:id
 * @desc    Update category
 * 
 * @route   DELETE /api/admin/categories/:id
 * @desc    Delete category
  */
  router
    .route("/categories/:id")
    .get(requireAdminOrEditor, validateRequest({ params: mongoIdSchema }), CategoryController.getCategoryBySlug)
    .put(requireAdminOrEditor, validateRequest({ params: mongoIdSchema, body: UpdateCategoryRequestSchema }), CategoryController.updateCategory)
    .delete(requireAdmin, validateRequest({ params: mongoIdSchema }), CategoryController.deleteCategory)

// ==================== CONTACT MANAGEMENT ROUTES ====================

const contactQuerySchema = paginationSchema.extend({
  status: z.enum(["new", "read", "replied", "archived"]).optional(),
  language: z.enum(["en", "ar"]).optional(),
  search: z.string().optional(),
})

const updateStatusSchema = z.object({
  status: z.enum(["new", "read", "replied", "archived"]),
})

const bulkUpdateSchema = z.object({
  contactIds: z.array(z.string().regex(/^[0-9a-fA-F]{24}$/)).min(1),
  status: z.enum(["new", "read", "replied", "archived"]),
})

/**
 * @route   GET /api/admin/contacts
 * @desc    Get all contact submissions
 * @access  Private (Admin/Editor)
 */
router.get(
  "/contacts",
  requireAdminOrEditor,
  validateRequest({ query: contactQuerySchema }),
  ContactController.getContacts,
)

/**
 * @route   GET /api/admin/contacts/stats
 * @desc    Get contact statistics
 * @access  Private (Admin/Editor)
 */
router.get("/contacts/stats", requireAdminOrEditor, ContactController.getContactStats)

/**
 * @access  Private (Admin/Editor)
 * 
 * @route   GET /api/admin/contacts/:id
 * @desc    Get single contact submission
 *  
 * @route   DELETE /api/admin/contacts/:id
 * @desc    Delete contact submission 
 */

router
  .route("/contacts/:id")
  .get(requireAdminOrEditor, validateRequest({ params: mongoIdSchema }), ContactController.getContactById)
  .delete(requireAdmin, validateRequest({ params: mongoIdSchema }), ContactController.deleteContact)

/**
 * @route   PATCH /api/admin/contacts/:id/status
 * @desc    Update contact status
 * @access  Private (Admin/Editor)
 */
router.patch(
  "/contacts/:id/status",
  requireAdminOrEditor,
  validateRequest({
    params: mongoIdSchema,
    body: updateStatusSchema,
  }),
  ContactController.updateContactStatus,
)

/**
 * @route   PATCH /api/admin/contacts/bulk-status
 * @desc    Bulk update contact status
 * @access  Private (Admin/Editor)
 */
router.patch(
  "/contacts/bulk-status",
  requireAdminOrEditor,
  validateRequest({ body: bulkUpdateSchema }),
  ContactController.bulkUpdateStatus,
)

// ==================== FILE UPLOAD ROUTES ====================

const filenameSchema = z.object({
  filename: z.string().min(1),
})

/**
 * @route   POST /api/admin/upload/image
 * @desc    Upload single image
 * @access  Private (Admin/Editor)
 */
router.post(
  "/upload/image",
  requireAdminOrEditor,
  uploadRateLimit,
  uploadSingle,
  handleMulterError,
  UploadController.uploadImage,
)

/**
 * @route   POST /api/admin/upload/images
 * @desc    Upload multiple images
 * @access  Private (Admin/Editor)
 */
router.post(
  "/upload/images",
  requireAdminOrEditor,
  uploadRateLimit,
  uploadMultiple,
  handleMulterError,
  UploadController.uploadMultipleImages,
)

/**
 * @route   DELETE /api/admin/upload/:filename
 * @desc    Delete uploaded image
 * @access  Private (Admin/Editor)
 */
router.delete(
  "/upload/:filename",
  requireAdminOrEditor,
  validateRequest({ params: filenameSchema }),
  UploadController.deleteImage,
)

/**
 * @route   GET /api/admin/upload/:filename/info
 * @desc    Get image information
 * @access  Private (Admin/Editor)
 */
router.get(
  "/upload/:filename/info",
  requireAdminOrEditor,
  validateRequest({ params: filenameSchema }),
  UploadController.getImageInfo,
)

export { router as adminRoutes }

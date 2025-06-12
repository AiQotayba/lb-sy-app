import type { Request, Response } from "express"
import { User } from "@/models/User.model"
import { ApiResponseUtil } from "@/utils/apiResponse"
import { PaginationUtil } from "@/utils/pagination"
import { SecurityUtil } from "@/utils/security"
import { asyncHandler } from "@/middlewares/error.middleware"
import { NotFoundError, ValidationError, ConflictError, ForbiddenError } from "@/middlewares/error.middleware"
import type { PaginationQuery } from "@/types/dto/response/api.dto"
import { z } from "zod"
import { IUser } from "@/types/custom/user"

const CreateUserSchema = z.object({
  username: z.string().min(3).max(50),
  password: z.string().min(6).max(100),
  role: z.enum(["admin", "editor"]),
})

const UpdateUserSchema = z.object({
  username: z.string().min(3).max(50).optional(),
  password: z.string().min(6).max(100).optional(),
  role: z.enum(["admin", "editor"]).optional(),
})

type CreateUserRequest = z.infer<typeof CreateUserSchema>
type UpdateUserRequest = z.infer<typeof UpdateUserSchema>

export class UserController {
  // Admin: Get all users
  static getUsers = asyncHandler(async (req: Request<{}, {}, {}, PaginationQuery>, res: Response) => {
    const { page, limit, skip, sort } = PaginationUtil.getPaginationOptions(req.query)

    const [users, total] = await Promise.all([
      User.find({}).select("-refreshToken").sort(sort).skip(skip).limit(limit),
      User.countDocuments({}),
    ])

    ApiResponseUtil.paginated(res, users, page, limit, total, "Users retrieved successfully")
  })

  // Admin: Get single user
  static getUserById = asyncHandler(async (req: Request & { params: { id: string }, user: IUser }, res: Response) => {
    const { id } = req.params

    if (!SecurityUtil.isValidObjectId(id)) {
      throw new ValidationError("Invalid user ID format")
    }

    const user = await User.findById(id).select("-refreshToken")

    if (!user) {
      throw new NotFoundError("User")
    }

    ApiResponseUtil.success(res, user, "User retrieved successfully")
  })

  // Admin: Create new user
  static createUser = asyncHandler(async (req: Request & { params: { id: string }, user: IUser }, res: Response) => {
    const userData = req.body

    // Validate request body
    const validationResult = CreateUserSchema.safeParse(userData)
    if (!validationResult.success) {
      const errors = validationResult.error.errors.map((err) => ({
        field: err.path.join("."),
        message: err.message,
      }))
      throw new ValidationError("Validation failed")
    }

    // Check if username already exists
    const existingUser = await User.findOne({ username: userData.username })

    if (existingUser) {
      throw new ConflictError("Username already exists")
    }

    // Only admins can create other admins
    if (userData.role === "admin" && req.user.role !== "admin") {
      throw new ForbiddenError("Only admins can create admin users")
    }

    const user = await User.create(userData)

    // Remove password from response
    const userResponse =await User.findById(user._id).select("-password -refreshToken").lean() 
    ApiResponseUtil.success(res, userResponse, "User created successfully", 201)
  })

  // Admin: Update user
  static updateUser = asyncHandler(async (req: Request & { params: { id: string }, user: IUser }, res: Response) => {
    const { id } = req.params
    const updateData = req.body

    if (!SecurityUtil.isValidObjectId(id)) {
      throw new ValidationError("Invalid user ID format")
    }

    // Validate request body
    const validationResult = UpdateUserSchema.safeParse(updateData)
    if (!validationResult.success) {
      throw new ValidationError("Validation failed")
    }

    // Check if user exists
    const existingUser = await User.findById(id)
    if (!existingUser) {
      throw new NotFoundError("User")
    }

    // Prevent users from updating themselves to admin (unless they're already admin)
    if (updateData.role === "admin" && req.user.role !== "admin") {
      throw new ForbiddenError("Only admins can assign admin role")
    }

    // Prevent non-admins from updating admin users
    if (existingUser.role === "admin" && req.user.role !== "admin") {
      throw new ForbiddenError("Only admins can update admin users")
    }

    // Check username uniqueness if updating
    if (updateData.username) {
      const duplicateUser = await User.findOne({
        username: updateData.username,
        _id: { $ne: id },
      })
      if (duplicateUser) {
        throw new ConflictError("Username already exists")
      }
    }

    // Prevent users from demoting the last admin
    if (updateData.role === "editor" && existingUser.role === "admin") {
      const adminCount = await User.countDocuments({ role: "admin" })
      if (adminCount <= 1) {
        throw new ConflictError("Cannot demote the last admin user")
      }
    }

    const user = await User.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true,
    }).select("-refreshToken")

    ApiResponseUtil.success(res, user, "User updated successfully")
  })

  // Admin: Delete user
  static deleteUser = asyncHandler(async (req: Request & { params: { id: string }, user: IUser }, res: Response) => {
    const { id } = req.params

    if (!SecurityUtil.isValidObjectId(id)) {
      throw new ValidationError("Invalid user ID format")
    }

    // Prevent users from deleting themselves
    if (id === req.user._id.toString()) {
      throw new ForbiddenError("Cannot delete your own account")
    }

    const user = await User.findById(id)
    if (!user) {
      throw new NotFoundError("User")
    }

    // Prevent non-admins from deleting admin users
    if (user.role === "admin" && req.user.role !== "admin") {
      throw new ForbiddenError("Only admins can delete admin users")
    }

    // Prevent deleting the last admin
    if (user.role === "admin") {
      const adminCount = await User.countDocuments({ role: "admin" })
      if (adminCount <= 1) {
        throw new ConflictError("Cannot delete the last admin user")
      }
    }

    await User.findByIdAndDelete(id)

    ApiResponseUtil.success(res, null, "User deleted successfully", 204)
  })

  // Admin: Get user statistics
  static getUserStats = asyncHandler(async (req: Request, res: Response) => {
    const [roleStats, recentUsers, totalUsers, activeUsers] = await Promise.all([
      // Role distribution
      User.aggregate([
        {
          $group: {
            _id: "$role",
            count: { $sum: 1 },
          },
        },
      ]),

      // Recent users (last 30 days)
      User.countDocuments({
        createdAt: { $gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000) },
      }),

      // Total users
      User.countDocuments({}),

      // Active users (logged in within last 7 days)
      User.countDocuments({
        lastLogin: { $gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) },
      }),
    ])

    const response = {
      totalUsers,
      activeUsers,
      recentUsers,
      roleDistribution: roleStats.reduce(
        (acc, item) => {
          acc[item._id] = item.count
          return acc
        },
        {} as Record<string, number>,
      ),
    }

    ApiResponseUtil.success(res, response, "User statistics retrieved successfully")
  })

  // Admin: Change user password
  static changeUserPassword = asyncHandler(async (req: Request & { params: { id: string }, user: IUser }, res: Response) => {
    const { id } = req.params
    const { password } = req.body

    if (!SecurityUtil.isValidObjectId(id)) {
      throw new ValidationError("Invalid user ID format")
    }

    if (!password || password.length < 6) {
      throw new ValidationError("Password must be at least 6 characters long")
    }

    const user = await User.findById(id)
    if (!user) {
      throw new NotFoundError("User")
    }

    // Only admins can change other users' passwords
    if (id !== req.user._id.toString() && req.user.role !== "admin") {
      throw new ForbiddenError("Only admins can change other users' passwords")
    }

    user.password = password
    await user.save()

    ApiResponseUtil.success(res, null, "Password changed successfully")
  })
}

import type { Request, Response, NextFunction } from "express"
import { User } from "@/models/User.model"
import { JWTConfig } from "@/config/jwt"
import { ApiResponseUtil } from "@/utils/apiResponse"
import { SecurityUtil } from "@/utils/security"
import { logger } from "@/utils/logger"
import { asyncHandler } from "@/middlewares/error.middleware"
import type { LoginRequest, RefreshTokenRequest, SignUpRequest } from "@/types/dto/request/auth.dto" // Added SignUpRequest
import { IUser } from "@/types/custom/user"

declare module 'express' {
  interface Request {
    lang?: 'en' | 'ar';
    user?: IUser
  }
}

export class AuthController {
  static login = asyncHandler(async (req: Request<{}, {}, LoginRequest>, res: Response) => {
    const { username, password } = req.body

    // Find user with password field
    const user = await User.findByUsername(username)
    if (!user) {
      return ApiResponseUtil.error(res, "INVALID_CREDENTIALS", "Invalid username or password", 401)
    }

    // Verify password
    const isPasswordValid = await user.comparePassword(password)
    if (!isPasswordValid) {
      return ApiResponseUtil.error(res, "INVALID_CREDENTIALS", "Invalid username or password", 401)
    }

    // Generate tokens
    const payload = {
      id: user._id.toString(),
      username: user.username,
      role: user.role,
    }
    const tokens = JWTConfig.generateTokens(payload)

    // Update user with refresh token and last login
    await User.findByIdAndUpdate(user._id, {
      refreshToken: tokens.refreshToken,
      lastLogin: new Date(),
    })

    logger.info(`User ${username} logged in successfully`, {
      userId: user._id,
      ip: SecurityUtil.getClientIP(req),
    })

    return ApiResponseUtil.success(
      res,
      {
        user: {
          id: user._id,
          username: user.username,
          role: user.role,
        },
        tokens,
      },
      "Login successful",
    )
  })

  static refreshToken = asyncHandler(async (req: Request<{}, {}, RefreshTokenRequest>, res: Response) => {
    const { refreshToken } = req.body

    try {
      // Verify refresh token
      const decoded = JWTConfig.verifyRefreshToken(refreshToken)

      // Find user and verify refresh token
      const user = await User.findById(decoded.id).select("+refreshToken")
      if (!user || user.refreshToken !== refreshToken) {
        return ApiResponseUtil.error(res, "INVALID_REFRESH_TOKEN", "Invalid refresh token", 401)
      }

      // Generate new tokens
      const payload = {
        id: user._id.toString(),
        username: user.username,
        role: user.role,
      }
      const newTokens = JWTConfig.generateTokens(payload)

      // Update refresh token in database
      await User.findByIdAndUpdate(user._id, {
        refreshToken: newTokens.refreshToken,
      })

      return ApiResponseUtil.success(res, { tokens: newTokens }, "Token refreshed successfully")
    } catch (error) {
      return ApiResponseUtil.error(res, "INVALID_REFRESH_TOKEN", "Invalid refresh token", 401)
    }
  })

  static logout = asyncHandler(async (req: Request, res: Response) => {
    const user = req.user;

    if (user?._id) {
      await User.findByIdAndUpdate(user._id, {
        $unset: { refreshToken: 1 },
      });

      logger.info(`User ${user.username} logged out`, {
        userId: user._id,
        ip: SecurityUtil.getClientIP(req),
      });
    }

    return ApiResponseUtil.success(res, null, "Logout successful");
  });

  static getProfile = asyncHandler(async (req: Request, res: Response) => {
    const user = req.user;

    if (!user) {
      return ApiResponseUtil.error(res, "UNAUTHORIZED", "User not authenticated", 401);
    }

    return ApiResponseUtil.success(
      res,
      {
        id: user._id,
        username: user.username,
        role: user.role,
        lastLogin: user.lastLogin,
        createdAt: user.createdAt,
      },
      "Profile retrieved successfully",
    );
  });

  static signup = asyncHandler(async (req: Request<{}, {}, SignUpRequest>, res: Response) => {
    const { username, email, password } = req.body // Assuming role might be optional or defaulted

    // Check if user already exists by username or email
    const existingUser = await User.findOne({ $or: [{ username }, { email }] })
    if (existingUser) {
      return ApiResponseUtil.error(res, "USER_ALREADY_EXISTS", "User with this username or email already exists", 409)
    }

    const newUser: any = await User.create({
      username,
      email,
      password, // The pre-save hook in your User model should handle hashing
      role: "admin", // Default role to 'editor' if not provided, or handle as needed
    })


    // Generate tokens
    const payload = {
      id: newUser._id.toString(),
      username: newUser.username,
      role: newUser.role,
    }
    const tokens = JWTConfig.generateTokens(payload)

    // Update user with refresh token and last login (optional for signup, but good practice)
    await User.updateOne({ _id: newUser._id }, { $set: { refreshToken: tokens.refreshToken, lastLogin: new Date() } })

    logger.info(`New user ${username} registered successfully`, {
      userId: newUser._id,
      ip: SecurityUtil.getClientIP(req),
    })

    return ApiResponseUtil.success(
      res,
      {
        user: {
          id: newUser._id,
          username: newUser.username,
          email: newUser.email
        },
        tokens,
      },
      "User registered successfully",
      201, // HTTP status code for created resource
    )
  })
}

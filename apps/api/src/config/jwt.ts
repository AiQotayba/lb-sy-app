import jwt, { SignOptions } from "jsonwebtoken"
import type { IUserPayload, IAuthTokens } from "@/types/custom/user"

export class JWTConfig {
  private static readonly ACCESS_TOKEN_SECRET = process.env.JWT_SECRET || "your-secret-key"
  private static readonly REFRESH_TOKEN_SECRET = process.env.JWT_REFRESH_SECRET || "your-refresh-secret"
  private static readonly ACCESS_TOKEN_EXPIRES_IN = process.env.JWT_EXPIRES_IN || "1d"
  private static readonly REFRESH_TOKEN_EXPIRES_IN = process.env.JWT_REFRESH_EXPIRES_IN || "7d"

  static generateTokens(payload: IUserPayload): IAuthTokens {
    const accessTokenOptions: SignOptions = {
      expiresIn: this.ACCESS_TOKEN_EXPIRES_IN as SignOptions['expiresIn']
    }

    const refreshTokenOptions: SignOptions = {
      expiresIn: this.REFRESH_TOKEN_EXPIRES_IN as SignOptions['expiresIn']
    }

    const accessToken = jwt.sign(
      payload, 
      this.ACCESS_TOKEN_SECRET, 
      accessTokenOptions
    )

    const refreshToken = jwt.sign(
      payload, 
      this.REFRESH_TOKEN_SECRET, 
      refreshTokenOptions
    )

    return { accessToken, refreshToken }
  }

  static verifyAccessToken(token: string): IUserPayload {
    return jwt.verify(token, this.ACCESS_TOKEN_SECRET) as IUserPayload
  }

  static verifyRefreshToken(token: string): IUserPayload {
    return jwt.verify(token, this.REFRESH_TOKEN_SECRET) as IUserPayload
  }

  static decodeToken(token: string): IUserPayload | null {
    try {
      return jwt.decode(token) as IUserPayload
    } catch {
      return null
    }
  }
}

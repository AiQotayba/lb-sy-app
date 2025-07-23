import { z } from "zod"

// Slug validation schema
export const slugSchema = z.string()
  .min(1, "Slug is required")
  .max(100, "Slug cannot exceed 100 characters")
  .regex(/^[a-z0-9-]+$/, "Slug can only contain lowercase letters, numbers, and hyphens")

// Validation utility functions
export class ValidationUtil {
  /**
   * Validates if a string is a valid slug
   * @param slug - The slug to validate
   * @returns true if valid, false otherwise
   */
  static isValidSlug(slug: string): boolean {
    try {
      slugSchema.parse(slug)
      return true
    } catch {
      return false
    }
  }

  /**
   * Sanitizes a string to create a valid slug
   * @param text - The text to convert to a slug
   * @returns A valid slug
   */
  static createSlug(text: string): string {
    return text
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, "") // Remove special characters
      .replace(/\s+/g, "-") // Replace spaces with hyphens
      .replace(/-+/g, "-") // Replace multiple hyphens with single hyphen
      .trim()
      .replace(/^-+|-+$/g, "") // Remove leading/trailing hyphens
  }

  /**
   * Validates if a string is a valid URL
   * @param url - The URL to validate
   * @returns true if valid, false otherwise
   */
  static isValidUrl(url: string): boolean {
    try {
      new URL(url)
      return true
    } catch {
      return false
    }
  }

  /**
   * Validates if a string is a valid email
   * @param email - The email to validate
   * @returns true if valid, false otherwise
   */
  static isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email)
  }
} 
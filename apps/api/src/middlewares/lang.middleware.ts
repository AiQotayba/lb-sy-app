/**
 * Enhanced Language Middleware with i18n Integration
 *
 * This middleware integrates with i18next for comprehensive translation support
 * and provides enhanced language detection and localization features.
 */

import type { Request, Response, NextFunction } from "express"
import middleware from "i18next-http-middleware"
import { i18next } from "@/config/i18n"
import { logger } from "@/utils/logger"

export type SupportedLanguage = "en" | "ar"

/**
 * Enhanced language middleware using i18next
 */
export const languageMiddleware: Array<import('express').RequestHandler> = [
  // i18next middleware for automatic language detection
  middleware.handle(i18next, {
    removeLngFromUrl: false,
  }),

  // Custom middleware for additional language processing
  (req: Request, res: Response, next: NextFunction): void => {
    try {
      // Get detected language from i18next
      const detectedLang = req.language as SupportedLanguage

      // Ensure we have a supported language
      req.lang = ["en", "ar"].includes(detectedLang) ? detectedLang : "en"

      // Set additional headers
      res.setHeader("Content-Language", req.lang as string)
      res.setHeader("X-Content-Direction", req.lang === "ar" ? "rtl" : "ltr")

      // Add translation function to request object
      req.t = req.t || i18next.getFixedT(req.lang as string)

      // Log language detection
      logger.debug(`Language detected: ${req.lang}`, {
        detectedBy: "i18next",
        path: req.path,
        userAgent: req.get("User-Agent"),
      })

      next()
    } catch (error) {
      // Fallback to English on error
      req.lang = "en"
      req.t = i18next.getFixedT("en")
      logger.error("Error in language middleware:", error)
      next()
    }
  },
]

/**
 * Helper function to get localized content with i18n support
 */
export const getLocalizedContent = <T>(
  content: { en: T; ar: T } | string,
  lang: SupportedLanguage,
  options?: any
): T | string => {
  // If content is a translation key (string)\
  if (typeof content === "string") {
    return i18next.t(content, { lng: lang, ...options }) as string
  }

  // If content is a bilingual object
  return content[lang as keyof typeof content]
}

/**
 * Helper function to translate text using i18next
 */
export const translate = (
  key: string,
  options?: any,
  lang?: SupportedLanguage
): string => {
  const language = lang || "en"
  return i18next.t(key, { lng: language, ...options }) as string
}

/**
 * Helper function to get translated error message
 */
export const getErrorMessage = (
  errorCode: string,
  lang: SupportedLanguage,
  interpolation?: Record<string, any>
): string => {
  return i18next.t(`errors:${errorCode}`, {
    lng: lang,
    defaultValue: i18next.t("errors:serverError", { lng: lang }),
    ...interpolation,
  })
}

/**
 * Helper function to format numbers based on locale
 */
export const formatNumber = (
  value: number,
  lang: SupportedLanguage,
  options?: Intl.NumberFormatOptions
): string => {
  const locale = lang === "ar" ? "ar-SA" : "en-US"
  return new Intl.NumberFormat(locale, options).format(value)
}

/**
 * Helper function to format currency based on locale
 */
export const formatCurrency = (
  value: number,
  lang: SupportedLanguage,
  currency?: string
): string => {
  const locale = lang === "ar" ? "ar-SA" : "en-US"
  const currencyCode = currency || (lang === "ar" ? "SAR" : "USD")

  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency: currencyCode,
  }).format(value)
}

/**
 * Helper function to format dates based on locale
 */
export const formatDate = (
  date: Date | string,
  lang: SupportedLanguage,
  options?: Intl.DateTimeFormatOptions
): string => {
  const locale = lang === "ar" ? "ar-SA" : "en-US"
  const dateObj = typeof date === "string" ? new Date(date) : date

  const defaultOptions: Intl.DateTimeFormatOptions = {
    year: "numeric",
    month: "long",
    day: "numeric",
  }

  return new Intl.DateTimeFormat(locale, { ...defaultOptions, ...options }).format(dateObj)
}

/**
 * Helper function to get text direction
 */
export const getTextDirection = (lang: SupportedLanguage): "rtl" | "ltr" => {
  return lang === "ar" ? "rtl" : "ltr"
}

/**
 * Helper function to check if language is RTL
 */
export const isRTL = (lang: SupportedLanguage): boolean => {
  return lang === "ar"
}

/**
 * Middleware to validate supported languages
 */
export const validateLanguage = (req: Request, res: Response, next: NextFunction): void => {
  const lang = req.query.lang as string | undefined

  if (lang && !["en", "ar"].includes(lang)) {
    const errorMessage = getErrorMessage("invalidLanguage", "en")
    res.status(400).json({
      success: false,
      error: {
        code: "INVALID_LANGUAGE",
        message: errorMessage,
        supportedLanguages: ["en", "ar"],
      },
    })
  }

  next()
}

/**
 * Middleware to add translation helpers to response locals
 */
export const addTranslationHelpers = (req: Request, res: Response, next: NextFunction): void => {
  // Add translation helpers to response locals
  res.locals.t = req.t
  res.locals.lang = req.lang
  res.locals.dir = getTextDirection(req.lang as SupportedLanguage)
  res.locals.isRTL = isRTL(req.lang as SupportedLanguage)
  res.locals.formatNumber = (value: number, options?: Intl.NumberFormatOptions) =>
    formatNumber(value, req.lang as SupportedLanguage, options)
  res.locals.formatCurrency = (value: number, currency?: string) =>
    formatCurrency(value, req.lang as SupportedLanguage, currency)
  res.locals.formatDate = (date: Date | string, options?: Intl.DateTimeFormatOptions) =>
    formatDate(date, req.lang as SupportedLanguage, options)

  next()
}

/**
 * Complete language middleware stack with i18n
 */
export const languageMiddlewareStack: Array<import('express').RequestHandler> = [
  validateLanguage,
  ...languageMiddleware,
  addTranslationHelpers,
]

export default languageMiddlewareStack

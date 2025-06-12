/**
 * i18n Configuration
 *
 * This file configures internationalization using i18next library
 * for comprehensive translation support in the API
 */

import i18next from "i18next"
import Backend from "i18next-fs-backend"
import middleware from "i18next-http-middleware"
import path from "path"
import { logger } from "@/utils/logger"

export type SupportedLanguage = "en" | "ar"

// Initialize i18next
i18next
  .use(Backend)
  .use(middleware.LanguageDetector)
  .init({
    // Language settings
    lng: "en", // Default language
    fallbackLng: "en", // Fallback language
    supportedLngs: ["en", "ar"], // Supported languages

    // Namespace settings
    ns: ["common", "auth", "products", "categories", "contacts", "users", "errors", "validation"],
    defaultNS: "common",

    // Backend settings
    backend: {
      loadPath: path.join(process.cwd(), "locales", "{{lng}}", "{{ns}}.json"),
      addPath: path.join(process.cwd(), "locales", "{{lng}}", "{{ns}}.missing.json"),
    },

    // Detection settings
    detection: {
      order: ["querystring", "header", "cookie"],
      lookupQuerystring: "lang",
      lookupHeader: "accept-language",
      lookupCookie: "i18next",
      caches: ["cookie"],
      cookieOptions: {
        maxAge: 1000 * 60 * 60 * 24 * 365, // 1 year
        httpOnly: false,
        sameSite: "lax",
      },
    },

    // Interpolation settings
    interpolation: {
      escapeValue: false, // React already does escaping
      format: (value, format, lng) => {
        if (format === "uppercase") return value.toUpperCase()
        if (format === "lowercase") return value.toLowerCase()
        if (format === "currency") {
          return new Intl.NumberFormat(lng === "ar" ? "ar-SA" : "en-US", {
            style: "currency",
            currency: lng === "ar" ? "SAR" : "USD",
          }).format(value)
        }
        if (format === "date") {
          return new Intl.DateTimeFormat(lng === "ar" ? "ar-SA" : "en-US").format(new Date(value))
        }
        if (format === "datetime") {
          return new Intl.DateTimeFormat(lng === "ar" ? "ar-SA" : "en-US", {
            year: "numeric",
            month: "long",
            day: "numeric",
            hour: "2-digit",
            minute: "2-digit",
          }).format(new Date(value))
        }
        return value
      },
    },

    // Development settings
    debug: process.env.NODE_ENV === "development",
    saveMissing: process.env.NODE_ENV === "development",

    // Performance settings
    load: "languageOnly", // Load only language, not region
    preload: ["en", "ar"], // Preload languages

    // React settings (if using with React later)
    react: {
      useSuspense: false,
    },
  })
  .then(() => {
    logger.info("i18next initialized successfully")
  })
  .catch((error) => {
    logger.error("Failed to initialize i18next:", error)
  })

export { i18next }
export default i18next

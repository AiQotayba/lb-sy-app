/**
 * i18n Utility Functions
 *
 * Helper functions for internationalization and localization
 */

import { i18next } from "@/config/i18n"
import type { SupportedLanguage } from "@/middlewares/lang.middleware"

/**
 * Translation utility class
 */
export class I18nUtil {
    /**
     * Translate a key with interpolation
     */
    static translate(key: string, lang: SupportedLanguage = "en", options?: Record<string, any>): string {
        return i18next.t(key, { lng: lang, ...options })
    }

    /**
     * Translate with namespace
     */
    static translateNS(
        namespace: string,
        key: string,
        lang: SupportedLanguage = "en",
        options?: Record<string, any>,
    ): string {
        return i18next.t(`${namespace}:${key}`, { lng: lang, ...options })
    }

    /**
     * Get all translations for a namespace
     */
    static getNamespaceTranslations(namespace: string, lang: SupportedLanguage = "en"): Record<string, any> {
        return i18next.getDataByLanguage(lang)?.[namespace] || {}
    }

    /**
     * Check if translation key exists
     */
    static exists(key: string, lang: SupportedLanguage = "en"): boolean {
        return i18next.exists(key, { lng: lang })
    }

    /**
     * Get supported languages
     */
    static getSupportedLanguages(): SupportedLanguage[] {
        return ["en", "ar"]
    }

    /**
     * Get language info
     */
    static getLanguageInfo(lang: SupportedLanguage) {
        const info = {
            en: {
                name: "English",
                nativeName: "English",
                direction: "ltr" as const,
                locale: "en-US",
                currency: "USD",
                dateFormat: "MM/DD/YYYY",
                timeFormat: "12h" as const,
            },
            ar: {
                name: "Arabic",
                nativeName: "العربية",
                direction: "rtl" as const,
                locale: "ar-SA",
                currency: "SAR",
                dateFormat: "DD/MM/YYYY",
                timeFormat: "24h" as const,
            },
        }

        return info[lang as keyof typeof info]
    }

    /**
     * Format message with pluralization
     */
    static formatPlural(
        key: string,
        count: number,
        lang: SupportedLanguage = "en",
        options?: Record<string, any>,
    ): string {
        return i18next.t(key, { lng: lang, count, ...options })
    }

    /**
     * Get localized validation messages
     */
    static getValidationMessage(
        field: string,
        rule: string,
        lang: SupportedLanguage = "en",
        options?: Record<string, any>,
    ): string {
        const key = `validation:${rule}`
        return i18next.t(key, { lng: lang, field, ...options })
    }

    /**
     * Get localized error message
     */
    static getErrorMessage(errorCode: string, lang: SupportedLanguage = "en", options?: Record<string, any>): string {
        const key = `errors:${errorCode}`
        return i18next.t(key, {
            lng: lang,
            defaultValue: i18next.t("errors:serverError", { lng: lang }),
            ...options,
        })
    }

    /**
     * Get localized success message
     */
    static getSuccessMessage(action: string, resource: string, lang: SupportedLanguage = "en"): string {
        const key = `common:${action}Success`
        return i18next.t(key, { lng: lang, resource })
    }
}

/**
 * Localization utility class
 */
export class LocaleUtil {
    /**
     * Format number according to locale
     */
    static formatNumber(value: number, lang: SupportedLanguage, options?: Intl.NumberFormatOptions): string {
        const locale = lang === "ar" ? "ar-SA" : "en-US"
        return new Intl.NumberFormat(locale, options).format(value)
    }

    /**
     * Format currency according to locale
     */
    static formatCurrency(value: number, lang: SupportedLanguage, currency?: string): string {
        const locale = lang === "ar" ? "ar-SA" : "en-US"
        const currencyCode = currency || (lang === "ar" ? "SAR" : "USD")

        return new Intl.NumberFormat(locale, {
            style: "currency",
            currency: currencyCode,
        }).format(value)
    }

    /**
     * Format date according to locale
     */
    static formatDate(date: Date | string, lang: SupportedLanguage, options?: Intl.DateTimeFormatOptions): string {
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
     * Format relative time according to locale
     */
    static formatRelativeTime(date: Date | string, lang: SupportedLanguage): string {
        const locale = lang === "ar" ? "ar-SA" : "en-US"
        const dateObj = typeof date === "string" ? new Date(date) : date
        const now = new Date()
        const diffInSeconds = Math.floor((now.getTime() - dateObj.getTime()) / 1000)

        const rtf = new Intl.RelativeTimeFormat(locale, { numeric: "auto" })

        if (diffInSeconds < 60) {
            return rtf.format(-diffInSeconds, "second")
        } else if (diffInSeconds < 3600) {
            return rtf.format(-Math.floor(diffInSeconds / 60), "minute")
        } else if (diffInSeconds < 86400) {
            return rtf.format(-Math.floor(diffInSeconds / 3600), "hour")
        } else if (diffInSeconds < 2592000) {
            return rtf.format(-Math.floor(diffInSeconds / 86400), "day")
        } else if (diffInSeconds < 31536000) {
            return rtf.format(-Math.floor(diffInSeconds / 2592000), "month")
        } else {
            return rtf.format(-Math.floor(diffInSeconds / 31536000), "year")
        }
    }

    /**
     * Get locale-specific collator for sorting
     */
    static getCollator(lang: SupportedLanguage): Intl.Collator {
        const locale = lang === "ar" ? "ar-SA" : "en-US"
        return new Intl.Collator(locale, {
            sensitivity: "base",
            numeric: true,
        })
    }

    /**
     * Sort array of strings according to locale
     */
    static sortStrings(strings: string[], lang: SupportedLanguage, direction: "asc" | "desc" = "asc"): string[] {
        const collator = this.getCollator(lang)
        return strings.sort((a, b) => {
            const result = collator.compare(a, b)
            return direction === "asc" ? result : -result
        })
    }
}

export { I18nUtil as default }

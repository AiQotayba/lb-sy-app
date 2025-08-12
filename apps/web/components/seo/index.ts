// SEO Components
export {
    BreadcrumbJSONLD,
    FoodEstablishmentJSONLD, default as JSONLD, LocalBusinessJSONLD, OrganizationJSONLD, ProductJSONLD, WebSiteJSONLD
} from './json-ld'
export { generateMetadata, generateStructuredData } from './metadata'
export {
    BusinessPageSEO, PublicPageSEO, default as SEOProvider, SimplePageSEO
} from './seo-provider'

// SEO Constants
export const SEO_CONSTANTS = {
    SITE_NAME: 'مجموعة اللوزي وبركات التجارية',
    SITE_NAME_EN: 'Al-Louzi & Barakat Group',
    SITE_URL: 'https://lb-sy.com',
    SITE_DESCRIPTION: 'شركة رائدة في تجارة وتوزيع المنتجات الغذائية العربية عالية الجودة في سوريا والمنطقة',
    SITE_DESCRIPTION_EN: 'Leading company in trading and distributing high-quality Arabic food products in Syria and the region',
    DEFAULT_KEYWORDS: 'منتجات غذائية, طعام عربي, تجارة, توزيع, سوريا, حلب, اللوزي, بركات',
    DEFAULT_KEYWORDS_EN: 'food products, arabic food, trading, distribution, syria, aleppo, al-louzi, barakat',
    DEFAULT_IMAGE: '/images/al-louzi-barakat-logo.png',
    CONTACT_PHONES: [
        '+90-535-372-25-71',
        '+963-933-643-955',
        '+963-985-643-955'
    ],
    ADDRESS: {
        street: 'سرمدا',
        city: 'حلب',
        region: 'حلب',
        country: 'SY',
        coordinates: {
            lat: 36.2021,
            lng: 37.1343
        }
    },
    SOCIAL_MEDIA: {
        facebook: 'https://facebook.com/al-louzi-barakat',
        instagram: 'https://instagram.com/al_louzi_barakat',
        twitter: 'https://twitter.com/al_louzi_barakat'
    }
} as const

// SEO Helper Functions
export const seoHelpers = {
    // إنشاء عنوان SEO محسن
    generateTitle: (pageTitle: string, includeSiteName = true) => {
        if (includeSiteName) {
            return `${pageTitle} | ${SEO_CONSTANTS.SITE_NAME}`
        }
        return pageTitle
    },

    // إنشاء وصف SEO محسن
    generateDescription: (description: string, maxLength = 160) => {
        if (description.length <= maxLength) {
            return description
        }
        return description.substring(0, maxLength - 3) + '...'
    },

    // إنشاء كلمات مفتاحية محسنة
    generateKeywords: (keywords: string[], additionalKeywords: string[] = []) => {
        const baseKeywords = [
            'منتجات غذائية',
            'طعام عربي',
            'تجارة',
            'توزيع',
            'سوريا',
            'حلب',
            'اللوزي',
            'بركات'
        ]

        return [...new Set([...baseKeywords, ...keywords, ...additionalKeywords])].join(', ')
    },

    // إنشاء URL كامل
    generateFullUrl: (path: string) => {
        return `${SEO_CONSTANTS.SITE_URL}${path}`
    },

    // إنشاء بيانات Open Graph
    generateOpenGraph: (title: string, description: string, image?: string, type = 'website') => {
        return {
            title,
            description,
            type,
            url: SEO_CONSTANTS.SITE_URL,
            siteName: SEO_CONSTANTS.SITE_NAME,
            images: [
                {
                    url: image || SEO_CONSTANTS.DEFAULT_IMAGE,
                    width: 1200,
                    height: 630,
                    alt: title,
                }
            ],
            locale: 'ar_SA',
            alternateLocale: ['en_US']
        }
    },

    // إنشاء بيانات Twitter Card
    generateTwitterCard: (title: string, description: string, image?: string) => {
        return {
            card: 'summary_large_image',
            title,
            description,
            images: [image || SEO_CONSTANTS.DEFAULT_IMAGE],
            creator: '@al_louzi_barakat',
            site: '@al_louzi_barakat',
        }
    }
}

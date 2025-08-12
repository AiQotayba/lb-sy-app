import { Metadata } from 'next'

export interface SEOProps {
  title: string
  description: string
  keywords?: string
  image?: string
  url?: string
  type?: 'website' | 'article' | 'product'
  locale?: 'ar' | 'en'
  alternateLocales?: string[]
  publishedTime?: string
  modifiedTime?: string
  author?: string
  section?: string
  tags?: string[]
}

export function generateMetadata({
  title,
  description,
  keywords,
  image = '/images/al-louzi-barakat-logo.png',
  url,
  type = 'website',
  locale = 'ar',
  alternateLocales = ['en'],
  publishedTime,
  modifiedTime,
  author,
  section,
  tags
}: SEOProps): Metadata {
  const siteName = 'مجموعة اللوزي وبركات التجارية'
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://lb-sy.com'
  const fullUrl = url ? `${siteUrl}${url}` : siteUrl

  const metadata: Metadata = {
    title: {
      default: title,
      template: `%s | ${siteName}`
    },
    description,
    keywords: keywords ? keywords.split(',').map(k => k.trim()) : undefined,
    authors: author ? [{ name: author }] : undefined,
    creator: siteName,
    publisher: siteName,
    formatDetection: {
      email: false,
      address: false,
      telephone: false,
    },
    metadataBase: new URL(siteUrl),
    alternates: {
      canonical: fullUrl,
      languages: {
        'ar': fullUrl,
        'en': `${siteUrl}/en${url || ''}`,
        ...Object.fromEntries(alternateLocales.map(loc => [loc, `${siteUrl}/${loc}${url || ''}`]))
      }
    },
    openGraph: {
      type: 'website',
      locale: locale === 'ar' ? 'ar_SA' : 'en_US',
      alternateLocale: alternateLocales.map(loc => loc === 'ar' ? 'ar_SA' : 'en_US'),
      siteName,
      title,
      description,
      url: fullUrl,
      images: [
        {
          url: image.startsWith('http') ? image : `${siteUrl}${image}`,
          width: 1200,
          height: 630,
          alt: title,
        }
      ],
      ...(publishedTime && { publishedTime }),
      ...(modifiedTime && { modifiedTime }),
      ...(author && { authors: [author] }),
      ...(section && { section }),
      ...(tags && { tags }),
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [image.startsWith('http') ? image : `${siteUrl}${image}`],
      creator: '@al_louzi_barakat',
      site: '@al_louzi_barakat',
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    verification: {
      google: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION,
      yandex: process.env.NEXT_PUBLIC_YANDEX_VERIFICATION,
      yahoo: process.env.NEXT_PUBLIC_YAHOO_VERIFICATION,
    },
    category: 'business',
    classification: 'Food & Beverage',
    other: {
      'geo.region': 'SY',
      'geo.placename': 'Syria',
      'geo.position': '36.2021;37.1343',
      'ICBM': '36.2021, 37.1343',
      'DC.title': title,
      'DC.description': description,
      'DC.language': locale,
      'DC.publisher': siteName,
      'DC.creator': author || siteName,
      'DC.subject': keywords || '',
      'DC.coverage': 'Syria',
      'DC.rights': `© ${new Date().getFullYear()} ${siteName}. All rights reserved.`,
    }
  }

  return metadata
}

// SEO Schema.org JSON-LD
export function generateStructuredData({
  type = 'Organization',
  name,
  description,
  url,
  image,
  address,
  contactPoint,
  sameAs,
  founder,
  foundingDate,
  numberOfEmployees,
  industry,
  priceRange,
  openingHours,
  menu,
  servesCuisine,
  acceptsReservations,
  hasMenu,
  aggregateRating,
  seller,
  size,
  weight,
  model,
  productionDate,
  purchaseDate,
  releaseDate,
  height,
  itemCondition,
  width,
  ...rest
}: any) {
  const baseData = {
    '@context': 'https://schema.org',
    '@type': type,
    ...(name && { name }),
    ...(description && { description }),
    ...(url && { url }),
    ...(image && { image }),
    ...(address && { address }),
    ...(contactPoint && { contactPoint }),
    ...(sameAs && { sameAs }),
    ...(founder && { founder }),
    ...(foundingDate && { foundingDate }),
    ...(numberOfEmployees && { numberOfEmployees }),
    ...(industry && { industry }),
    ...(priceRange && { priceRange }),
    ...(openingHours && { openingHours }),
    ...(menu && { menu }),
    ...(servesCuisine && { servesCuisine }),
    ...(acceptsReservations && { acceptsReservations }),
    ...(hasMenu && { hasMenu }),
    ...(aggregateRating && { aggregateRating }),
    ...(itemCondition && { itemCondition }),
    ...(seller && { seller }),
    ...(size && { size }),
    ...(weight && { weight }),
    ...(height && { height }),
    ...(width && { width }),
    ...(model && { model }),
    ...(productionDate && { productionDate }),
    ...(purchaseDate && { purchaseDate }),
    ...(releaseDate && { releaseDate }),
    ...rest
  }

  return baseData
}

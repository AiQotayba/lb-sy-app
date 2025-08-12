'use client'

import { generateStructuredData } from './metadata'

interface JSONLDProps {
  type: 'Organization' | 'Product' | 'BreadcrumbList' | 'WebSite' | 'LocalBusiness' | 'FoodEstablishment'
  data: any
}

export default function JSONLD({ type, data }: JSONLDProps) {
  const structuredData = generateStructuredData({ type, ...data })

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  )
}

// مكونات JSON-LD مخصصة للأنواع المختلفة
export function OrganizationJSONLD() {
  const data = {
    name: 'مجموعة اللوزي وبركات التجارية',
    alternateName: 'Al-Louzi & Barakat Group',
    description: 'شركة رائدة في تجارة وتوزيع المنتجات الغذائية العربية عالية الجودة في سوريا والمنطقة',
    url: 'https://lb-sy.com',
    logo: 'https://lb-sy.com/images/al-louzi-barakat-logo.png',
    image: 'https://lb-sy.com/images/hero.png',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'سرمدا',
      addressLocality: 'حلب',
      addressRegion: 'حلب',
      addressCountry: 'SY',
      postalCode: '00000'
    },
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: '+90-535-372-25-71',
        contactType: 'customer service',
        areaServed: 'TR',
        availableLanguage: ['Arabic', 'Turkish']
      },
      {
        '@type': 'ContactPoint',
        telephone: '+963-933-643-955',
        contactType: 'customer service',
        areaServed: 'SY',
        availableLanguage: ['Arabic']
      },
      {
        '@type': 'ContactPoint',
        telephone: '+963-985-643-955',
        contactType: 'customer service',
        areaServed: 'SY',
        availableLanguage: ['Arabic']
      }
    ],
    sameAs: [
      'https://facebook.com/al-louzi-barakat',
      'https://instagram.com/al_louzi_barakat',
      'https://twitter.com/al_louzi_barakat'
    ],
    foundingDate: '2010',
    industry: 'Food & Beverage',
    numberOfEmployees: '50-100',
    priceRange: '$$'
  }

  return <JSONLD type="Organization" data={data} />
}

export function WebSiteJSONLD() {
  const data = {
    name: 'مجموعة اللوزي وبركات التجارية',
    url: 'https://lb-sy.com',
    description: 'الموقع الرسمي لمجموعة اللوزي وبركات التجارية - منتجات غذائية عربية عالية الجودة',
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: 'https://lb-sy.com/products?search={search_term_string}'
      },
      'query-input': 'required name=search_term_string'
    },
    publisher: {
      '@type': 'Organization',
      name: 'مجموعة اللوزي وبركات التجارية'
    }
  }

  return <JSONLD type="WebSite" data={data} />
}

export function LocalBusinessJSONLD() {
  const data = {
    name: 'مجموعة اللوزي وبركات التجارية',
    description: 'شركة تجارة وتوزيع المنتجات الغذائية العربية',
    url: 'https://lb-sy.com',
    telephone: ['+90-535-372-25-71', '+963-933-643-955', '+963-985-643-955'],
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'سرمدا',
      addressLocality: 'حلب',
      addressRegion: 'حلب',
      addressCountry: 'SY'
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 36.2021,
      longitude: 37.1343
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '08:00',
        closes: '18:00'
      }
    ],
    priceRange: '$$',
    servesCuisine: ['Arabic', 'Middle Eastern', 'Mediterranean'],
    hasMenu: 'https://lb-sy.com/products',
    acceptsReservations: false,
    areaServed: ['SY', 'TR', 'LB', 'JO', 'IQ']
  }

  return <JSONLD type="LocalBusiness" data={data} />
}

export function ProductJSONLD({ product }: { product: any }) {
  const data = {
    name: product.name?.ar || product.name,
    description: product.description?.ar || product.description,
    image: product.images?.[0] || product.image,
    sku: product.id,
    category: product.category?.name?.ar || product.category?.name,
    brand: {
      '@type': 'Brand',
      name: 'مجموعة اللوزي وبركات التجارية'
    },
    offers: {
      '@type': 'Offer',
      price: product.price,
      priceCurrency: 'SYP',
      availability: product.price > 0 ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
      seller: {
        '@type': 'Organization',
        name: 'مجموعة اللوزي وبركات التجارية'
      }
    },
    aggregateRating: product.rating ? {
      '@type': 'AggregateRating',
      ratingValue: product.rating,
      reviewCount: product.reviewCount || 0
    } : undefined
  }

  return <JSONLD type="Product" data={data} />
}

export function BreadcrumbJSONLD({ items }: { items: Array<{ name: string; url: string }> }) {
  const data = {
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url
    }))
  }

  return <JSONLD type="BreadcrumbList" data={data} />
}

export function FoodEstablishmentJSONLD() {
  const data = {
    name: 'مجموعة اللوزي وبركات التجارية',
    description: 'شركة تجارة وتوزيع المنتجات الغذائية العربية التقليدية والحديثة',
    url: 'https://lb-sy.com',
    telephone: ['+90-535-372-25-71', '+963-933-643-955', '+963-985-643-955'],
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'سرمدا',
      addressLocality: 'حلب',
      addressRegion: 'حلب',
      addressCountry: 'SY'
    },
    servesCuisine: [
      'Arabic Cuisine',
      'Middle Eastern Food',
      'Mediterranean Diet',
      'Traditional Syrian Food',
      'Halal Food'
    ],
    hasMenu: 'https://lb-sy.com/products',
    acceptsReservations: false,
    priceRange: '$$',
    areaServed: ['Syria', 'Turkey', 'Lebanon', 'Jordan', 'Iraq'],
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '08:00',
        closes: '18:00'
      }
    ]
  }

  return <JSONLD type="FoodEstablishment" data={data} />
}

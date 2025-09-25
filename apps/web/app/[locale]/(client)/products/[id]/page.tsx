import { BusinessPageSEO, generateMetadata as generateMetadata2, seoHelpers } from '@/components/seo'
import { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import ProductDetailContent from './product-detail-content'

interface ProductDetailPageProps {
  params: Promise<{ id: string; locale: string }>
}

// Generate dynamic metadata for the product detail page
export async function generateMetadata({ params }: ProductDetailPageProps): Promise<Metadata> {
  const { id, locale } = await params

  try {
    // Get translations for the current locale
    const t = await getTranslations({ locale, namespace: 'seo.productDetail' })

    // Check if API URL is available
    const apiUrl = process.env.NEXT_PUBLIC_BASE_API
    if (!apiUrl) {
      console.warn('NEXT_PUBLIC_BASE_API is not set')
      return generateMetadata2({
        title: t('fallbackTitle', { id }),
        description: t('fallbackDescription'),
        url: `/products/${id}`,
        type: 'product'
      })
    }

    const res = await fetch(`${apiUrl}/public/products/${id}`, {
      next: { revalidate: 3600 } // Revalidate every hour
    })

    if (!res.ok) {
      return generateMetadata2({
        title: t('notFound'),
        description: t('notFoundDescription'),
        url: `/products/${id}`,
        type: 'website'
      })
    }

    const { data } = await res.json()

    // Helper function to get localized text
    const getLocalizedText = (text: string | { en: string; ar: string } | undefined, fallback = '') => {
      if (!text) return fallback
      if (typeof text === 'string') return text
      return locale === 'ar' ? (text.ar || text.en || fallback) : (text.en || text.ar || fallback)
    }

    const productName = getLocalizedText(data.name, locale === 'ar' ? 'المنتج' : 'Product')
    const productDescription = getLocalizedText(data.description, locale === 'ar' ? 'منتج عالي الجودة من مجموعة اللوزي وبركات التجارية' : 'High quality product from Al-Louzi & Barakat Trading')
    const categoryName = getLocalizedText(data.category?.name, locale === 'ar' ? 'منتجات غذائية' : 'Food Products')

    // Generate localized title and description using translations
    const title = t('title', { productName })
    const description = t('description', { 
      productDescription, 
      productName, 
      categoryName, 
      price: data.price 
    })

    return generateMetadata2({
      title,
      description: seoHelpers.generateDescription(description),
      keywords: seoHelpers.generateKeywords([
        productName,
        categoryName,
        locale === 'ar' ? 'منتجات غذائية' : 'food products',
        locale === 'ar' ? 'طعام عربي' : 'arabic food',
        locale === 'ar' ? 'جملة' : 'wholesale',
        locale === 'ar' ? 'توزيع' : 'distribution',
        locale === 'ar' ? 'سوريا' : 'syria',
        locale === 'ar' ? 'حلب' : 'aleppo'
      ]),
      url: `/products/${id}`,
      type: 'product',
      image: data.images?.[0] || '/images/al-louzi-barakat-logo.png',
      locale: locale as 'ar' | 'en',
      alternateLocales: [locale === 'ar' ? 'en' : 'ar'],
      publishedTime: data.createdAt,
      modifiedTime: data.updatedAt,
      section: categoryName,
      tags: [productName, categoryName, locale === 'ar' ? 'منتجات غذائية' : 'food products']
    })
  } catch (error) {
    console.error('Error generating metadata for product:', id, error)
    try {
      const t = await getTranslations({ locale, namespace: 'seo.productDetail' })
      return generateMetadata2({
        title: t('fallbackTitle', { id }),
        description: t('fallbackDescription'),
        url: `/products/${id}`,
        type: 'product'
      })
    } catch (translationError) {
      // Ultimate fallback
      return generateMetadata2({
        title: `Product ${id} - Al-Louzi & Barakat Trading`,
        description: 'High quality product from Al-Louzi & Barakat Trading',
        url: `/products/${id}`,
        type: 'product'
      })
    }
  }
}

export default async function ProductDetailPage({ params }: ProductDetailPageProps) {
  const { id } = await params
  return (
    <BusinessPageSEO>
      <ProductDetailContent id={id} />
    </BusinessPageSEO>
  )
}

import { BusinessPageSEO, generateMetadata as generateMetadata2, seoHelpers } from '@/components/seo'
import { Metadata } from 'next'
import ProductDetailContent from './product-detail-content'

interface ProductDetailPageProps {
  params: { id: string }
}

// Generate dynamic metadata for the product detail page
export async function generateMetadata({ params }: ProductDetailPageProps): Promise<Metadata> {
  const { id } = params

  try {
    // Check if API URL is available
    const apiUrl = process.env.NEXT_PUBLIC_BASE_API
    if (!apiUrl) {
      console.warn('NEXT_PUBLIC_BASE_API is not set')
      return generateMetadata2({
        title: `المنتج ${id} - مجموعة اللوزي وبركات التجارية`,
        description: 'منتج عالي الجودة من مجموعة اللوزي وبركات التجارية',
        url: `/products/${id}`,
        type: 'product'
      })
    }

    const res = await fetch(`${apiUrl}/public/products/${id}`, {
      next: { revalidate: 3600 } // Revalidate every hour
    })

    if (!res.ok) {
      return generateMetadata2({
        title: 'المنتج غير موجود',
        description: 'المنتج المطلوب غير موجود أو تم حذفه',
        url: `/products/${id}`,
        type: 'website'
      })
    }

    const { data } = await res.json()

    // Helper function to get localized text
    const getLocalizedText = (text: string | { en: string; ar: string } | undefined, fallback = '') => {
      if (!text) return fallback
      if (typeof text === 'string') return text
      return text.ar || text.en || fallback
    }

    const productName = getLocalizedText(data.name, 'المنتج')
    const productDescription = getLocalizedText(data.description, 'منتج عالي الجودة من مجموعة اللوزي وبركات التجارية')
    const categoryName = getLocalizedText(data.category?.name, 'منتجات غذائية')

    return generateMetadata2({
      title: `${productName} - مجموعة اللوزي وبركات التجارية`,
      description: seoHelpers.generateDescription(
        `${productDescription}. ${productName} من فئة ${categoryName}. سعر: $${data.price}. تواصل معنا للطلبات بالجملة والعينات.`
      ),
      keywords: seoHelpers.generateKeywords([
        productName,
        categoryName,
        'منتجات غذائية',
        'طعام عربي',
        'جملة',
        'توزيع',
        'سوريا',
        'حلب'
      ]),
      url: `/products/${id}`,
      type: 'product',
      image: data.images?.[0] || '/images/al-louzi-barakat-logo.png',
      locale: 'ar',
      alternateLocales: ['en'],
      publishedTime: data.createdAt,
      modifiedTime: data.updatedAt,
      section: categoryName,
      tags: [productName, categoryName, 'منتجات غذائية']
    })
  } catch (error) {
    console.error('Error generating metadata for product:', id, error)
    return generateMetadata2({
      title: `المنتج ${id} - مجموعة اللوزي وبركات التجارية`,
      description: 'منتج عالي الجودة من مجموعة اللوزي وبركات التجارية',
      url: `/products/${id}`,
      type: 'product'
    })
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

import { BusinessPageSEO, generateMetadata as generateMetadata2, seoHelpers } from '@/components/seo'
import { Metadata } from 'next'
import CategoryDetailContent from './category-detail-content'

// Generate dynamic metadata for category detail page
export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const { slug } = await params
  console.log('slug', slug)

  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_API}/public/categories/${slug}?page=1&limit=1&lang=ar`, {
      next: { revalidate: 3600 }
    })

    if (!res.ok) {
      return generateMetadata2({
        title: 'الفئة غير موجودة',
        description: 'عذراً، الفئة المطلوبة غير موجودة أو تم حذفها',
        url: `/categories/${slug}`,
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

    const categoryName = getLocalizedText(data.category?.name, 'الفئة')
    const totalProducts = data.pagination?.total || 0

    return generateMetadata2({
      title: categoryName,
      description: seoHelpers.generateDescription(
        `اكتشف ${totalProducts} منتج من فئة ${categoryName}. منتجات عالية الجودة من مجموعة اللوزي وبركات التجارية. تصفح المنتجات واختر ما يناسبك`
      ),
      keywords: seoHelpers.generateKeywords([
        categoryName,
        'فئة',
        'منتجات',
        'تصنيف',
        'طعام عربي',
        'منتجات غذائية'
      ]),
      url: `/categories/${slug}`,
      type: 'website',
      image: data.category?.image || '/images/al-louzi-barakat-logo.png',
      locale: 'ar',
      alternateLocales: ['en'],
      publishedTime: data.category?.createdAt,
      modifiedTime: data.category?.updatedAt,
      section: categoryName,
      tags: [categoryName, 'فئات المنتجات', 'منتجات غذائية']
    })
  } catch (error) {
    return generateMetadata2({
      title: 'خطأ في تحميل الفئة',
      description: 'حدث خطأ أثناء تحميل تفاصيل الفئة',
      url: `/categories/${slug}`,
      type: 'website'
    })
  }
}

export default async function CategoryDetailPage({ params }: { params: { slug: string } }) {
  const { slug } = await params
  console.log('slug', slug)
  return (
    <BusinessPageSEO>
      <CategoryDetailContent slug={slug} />
    </BusinessPageSEO>
  )
}

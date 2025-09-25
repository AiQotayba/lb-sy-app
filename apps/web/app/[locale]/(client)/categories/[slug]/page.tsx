import { BusinessPageSEO, generateMetadata as generateMetadata2, seoHelpers } from '@/components/seo';
import { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import CategoryDetailContent from './category-detail-content';

// Generate dynamic metadata for category detail page
export async function generateMetadata({ params }: { params: Promise<{ slug: string; locale: string }> }): Promise<Metadata> {
  const { slug, locale } = await params

  try {
    // Get translations for the current locale
    const t = await getTranslations({ locale, namespace: 'seo.categoryDetail' })

    const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_API}/public/categories/${slug}?page=1&limit=1&lang=${locale}`, {
      next: { revalidate: 3600 }
    })

    if (!res.ok) {
      return generateMetadata2({
        title: t('notFound'),
        description: t('notFoundDescription'),
        url: `/categories/${slug}`,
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

    const categoryName = getLocalizedText(data.category?.name, locale === 'ar' ? 'الفئة' : 'Category')
    const totalProducts = data.pagination?.total || 0

    // Generate localized title and description using translations
    const title = t('title', { categoryName })
    const description = t('description', { 
      totalProducts, 
      categoryName 
    })

    return generateMetadata2({
      title,
      description: seoHelpers.generateDescription(description),
      keywords: seoHelpers.generateKeywords([
        categoryName,
        locale === 'ar' ? 'فئة' : 'category',
        locale === 'ar' ? 'منتجات' : 'products',
        locale === 'ar' ? 'تصنيف' : 'classification',
        locale === 'ar' ? 'طعام عربي' : 'arabic food',
        locale === 'ar' ? 'منتجات غذائية' : 'food products'
      ]),
      url: `/categories/${slug}`,
      type: 'website',
      image: data.category?.image || '/images/al-louzi-barakat-logo.png',
      locale: locale as 'ar' | 'en',
      alternateLocales: [locale === 'ar' ? 'en' : 'ar'],
      publishedTime: data.category?.createdAt,
      modifiedTime: data.category?.updatedAt,
      section: categoryName,
      tags: [categoryName, locale === 'ar' ? 'فئات المنتجات' : 'product categories', locale === 'ar' ? 'منتجات غذائية' : 'food products']
    })
  } catch (error) {
    console.error('Error generating metadata for category:', slug, error)
    try {
      const t = await getTranslations({ locale, namespace: 'seo.categoryDetail' })
      return generateMetadata2({
        title: t('error'),
        description: t('errorDescription'),
        url: `/categories/${slug}`,
        type: 'website'
      })
    } catch (translationError) {
      // Ultimate fallback
      return generateMetadata2({
        title: `Category ${slug} - Al-Louzi & Barakat Trading`,
        description: 'High quality products from Al-Louzi & Barakat Trading',
        url: `/categories/${slug}`,
        type: 'website'
      })
    }
  }
}

export default async function CategoryDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  return (
    <BusinessPageSEO>
      <CategoryDetailContent slug={slug} />
    </BusinessPageSEO>
  )
}

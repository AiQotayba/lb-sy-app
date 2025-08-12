import { BusinessPageSEO, generateMetadata, seoHelpers } from '@/components/seo'
import { Metadata } from 'next'
import CategoriesContent from './categories-content'

// Generate metadata for the categories page
export const metadata: Metadata = generateMetadata({
  title: 'فئات منتجاتنا',
  description: seoHelpers.generateDescription(
    'اكتشف مجموعتنا المتنوعة من المنتجات الغذائية العربية عالية الجودة، مصنفة بعناية لتسهيل عملية البحث والاختيار. فئات متنوعة من المنتجات الطازجة والمضمونة الجودة'
  ),
  keywords: seoHelpers.generateKeywords([
    'فئات',
    'تصنيف',
    'منتجات غذائية',
    'طعام عربي',
    'تصنيف المنتجات',
    'فئات المنتجات'
  ]),
  url: '/categories',
  type: 'website',
  image: '/images/al-louzi-barakat-logo.png',
  locale: 'ar',
  alternateLocales: ['en']
})

export default function CategoriesPage() {
  return (
    <BusinessPageSEO>
      <CategoriesContent />
    </BusinessPageSEO>
  )
}

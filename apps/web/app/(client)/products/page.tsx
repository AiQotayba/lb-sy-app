import { BusinessPageSEO, generateMetadata, seoHelpers } from '@/components/seo'
import { Metadata } from 'next'
import ProductsContent from './products-content'

// Generate metadata for the products page
export const metadata: Metadata = generateMetadata({
  title: 'منتجاتنا المميزة',
  description: seoHelpers.generateDescription(
    'اكتشف مجموعتنا المتنوعة من المنتجات الغذائية العربية عالية الجودة، مصنعة بأعلى معايير الجودة العالمية. منتجات طازجة ومضمونة الجودة'
  ),
  keywords: seoHelpers.generateKeywords([
    'منتجات',
    'منتجات غذائية',
    'طعام عربي',
    'جودة عالية',
    'منتجات طازجة',
    'تسوق',
    'شراء'
  ]),
  url: '/products',
  type: 'website',
  image: '/images/hero.png',
  locale: 'ar',
  alternateLocales: ['en']
})

export default function ProductsPage() {
  return (
    <BusinessPageSEO>
      <ProductsContent />
    </BusinessPageSEO>
  )
}

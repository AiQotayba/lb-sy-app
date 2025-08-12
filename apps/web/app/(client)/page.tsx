import { BusinessPageSEO, generateMetadata, SEO_CONSTANTS, seoHelpers } from '@/components/seo'
import { Metadata } from 'next'
import HomeContent from './home-content'

// Generate metadata for the home page
export const metadata: Metadata = generateMetadata({
  title: SEO_CONSTANTS.SITE_NAME,
  description: seoHelpers.generateDescription(
    'اكتشف مجموعتنا المتنوعة من المنتجات الغذائية العربية عالية الجودة. شركة اللوزي وبركات التجارية - رائدة في تجارة وتوزيع المنتجات الغذائية في سوريا والمنطقة'
  ),
  keywords: seoHelpers.generateKeywords([
    'الرئيسية',
    'منتجات غذائية',
    'طعام عربي',
    'تجارة',
    'توزيع',
    'سوريا',
    'حلب'
  ]),
  url: '/',
  type: 'website',
  image: '/images/hero.png',
  locale: 'ar',
  alternateLocales: ['en']
})

export default function HomePage() {
  return (
    <BusinessPageSEO>
      <HomeContent />
    </BusinessPageSEO>
  )
} 
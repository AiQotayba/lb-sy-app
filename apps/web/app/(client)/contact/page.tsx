import { BusinessPageSEO, generateMetadata, seoHelpers } from '@/components/seo'
import { Metadata } from 'next'
import ContactContent from './contact-content'

// Generate metadata for the contact page
export const metadata: Metadata = generateMetadata({
  title: 'اتصل بنا',
  description: seoHelpers.generateDescription(
    'تواصل معنا للاستفسارات عن المنتجات، الطلبات بالجملة، أو أي أسئلة حول خدمات مجموعة اللوزي وبركات التجارية. نحن هنا لمساعدتك في جميع احتياجاتك'
  ),
  keywords: seoHelpers.generateKeywords([
    'اتصل بنا',
    'تواصل',
    'استفسار',
    'طلب',
    'جملة',
    'خدمة عملاء',
    'دعم'
  ]),
  url: '/contact',
  type: 'website',
  image: '/images/al-louzi-barakat-logo.png',
  locale: 'ar',
  alternateLocales: ['en']
})

export default function ContactPage() {
  return (
    <BusinessPageSEO>
      <ContactContent />
    </BusinessPageSEO>
  )
}

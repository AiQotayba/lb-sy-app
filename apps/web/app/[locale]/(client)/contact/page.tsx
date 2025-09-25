import { BusinessPageSEO, seoHelpers } from '@/components/seo';
import { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import ContactContent from './contact-content';

// Generate metadata for the contact page
export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  try {
    const { locale } = await params;
    const t = await getTranslations({ locale, namespace: 'seo.contact' });

    const title = t('title');
    const description = t('description');
    const keywords = t('keywords').split(', ');

    return {
      title,
      description: seoHelpers.generateDescription(description),
      keywords: seoHelpers.generateKeywords(keywords),
      openGraph: {
        title,
        description,
        locale,
        alternateLocale: locale === 'ar' ? 'en' : 'ar'
      }
    };
  } catch (error) {
    // Fallback metadata in case of error
    return {
      title: 'Contact Us',
      description: 'Get in touch with us for product inquiries and wholesale orders',
      keywords: ['contact', 'inquiry', 'wholesale', 'customer service']
    };
  }
}

export default function ContactPage() {
  return (
    <BusinessPageSEO>
      <ContactContent />
    </BusinessPageSEO>
  )
}

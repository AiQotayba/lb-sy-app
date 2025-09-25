import { BusinessPageSEO, seoHelpers } from '@/components/seo';
import { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import HomeContent from './home-content';

// Generate metadata for the home page
export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  try {
    const { locale } = await params;
    const t = await getTranslations({ locale, namespace: 'seo.home' });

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
      title: 'Al-Louzi & Barakat Trading',
      description: 'High quality food products and trading services',
      keywords: ['food', 'trading', 'products']
    };
  }
}

export default function HomePage() {
  return (
    <BusinessPageSEO>
      <HomeContent />
    </BusinessPageSEO>
  )
} 
import { BusinessPageSEO, seoHelpers } from '@/components/seo';
import { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import CategoriesContent from './categories-content';

// Generate metadata for the categories page
export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  try {
    const { locale } = await params;
    const t = await getTranslations({ locale, namespace: 'seo.categories' });
    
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
      title: 'Our Product Categories',
      description: 'Discover our diverse range of high-quality Arabic food products',
      keywords: ['categories', 'food products', 'arabic food', 'high quality']
    };
  }
} 

export default function CategoriesPage() {
  return (
    <BusinessPageSEO>
      <CategoriesContent />
    </BusinessPageSEO>
  )
}

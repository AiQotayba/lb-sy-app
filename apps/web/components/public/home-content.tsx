"use client"

import { usePublicData } from "@/hooks/usePublicData"
import { useLocale, useTranslations } from "next-intl"
import AboutSection from "./about-section"
import CategoriesSection from "./categories-section"
import ContactSection from "./contact-section"
import FeaturedProductsSection from "./featured-products-section"
import HeroSection from "./hero"

export default function HomeContent() {
  const {
    products,
    categories,
    productsLoading,
    categoriesLoading,
    productsError,
    categoriesError,
    isLoading,
    refetchAll
  } = usePublicData()
  const t = useTranslations('public')
  const locale = useLocale()
  return (
    <div className="space-y-20 bg-white font-sans" dir={locale === 'ar' ? 'rtl' : 'ltr'} lang={locale}>
      {/* Hero Section */}
      <HeroSection />

      {/* About Section */}
      <AboutSection />

      {/* Categories Section */}
      <CategoriesSection 
        categories={categories} 
        error={!!categoriesError}
        loading={categoriesLoading}
      />

      {/* Featured Products Section */}
      <FeaturedProductsSection 
        products={products} 
        error={!!productsError}
        loading={productsLoading}
      />

      {/* Interest/Contact Section */}
      <ContactSection />

      {/* إعادة تحميل البيانات في حالة الخطأ */}
      {(productsError || categoriesError) && (
        <div className="container mx-auto px-4 text-center">
          <button
            onClick={refetchAll}
            className="bg-[#E53935] hover:bg-[#b71c1c] text-white font-bold px-6 py-3 rounded-full transition-all"
          >
            {t('reloadData')}
          </button>
        </div>
      )}
    </div>
  )
} 
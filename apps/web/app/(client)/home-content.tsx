"use client"

import { AboutSection, CategoriesSection, ContactSection, FeaturedProductsSection, HeroSection } from "@/components/public"
import { usePublicData } from "@/hooks/usePublicData"

interface Product {
  _id: string
  name: {
    en: string
    ar: string
  }
  image?: string
  viewHome: boolean
}

export default function HomeContent() {
  const {
    products,
    categories,
    productsLoading,
    categoriesLoading,
    productsError,
    categoriesError,
    refetchAll
  } = usePublicData()

  return (
    <div className="space-y-20 bg-white font-sans" dir="rtl" lang="ar">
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
        products={products.filter((product: any) => product.viewHome)}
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
            إعادة تحميل البيانات
          </button>
        </div>
      )}
    </div>
  )
}

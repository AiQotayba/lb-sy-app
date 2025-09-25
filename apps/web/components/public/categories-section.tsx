import { cn } from "@/lib/utils"
import { ArrowLeft, Package } from "lucide-react"
import { useLocale, useTranslations } from "next-intl"
import Link from "next/link"
import { useEffect, useState } from "react"
import CategoryCard from "./category-card"
import { Category } from "./types"

interface CategoriesSectionProps {
  categories: Category[]
  error: boolean
  loading?: boolean
}

export default function CategoriesSection({ categories, error, loading = false }: CategoriesSectionProps) {
  const [isVisible, setIsVisible] = useState(false)
  const locale = useLocale()
  const t = useTranslations('categories')
  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <section className="relative py-20 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-orange-50 via-white to-red-50 opacity-60"></div>
      <div className="absolute inset-0 opacity-20" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23E53935' fill-opacity='0.05'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
      }}></div>

      <div className="container mx-auto px-4 max-w-7xl relative z-10">
        {/* Header Section */}
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'}`}>
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-[#E53935] to-[#b71c1c] text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg mb-6">
            <Package className="w-4 h-4" />
            <span>{t('title')}</span>
          </div>

          <h2 className="text-4xl md:text-5xl font-extrabold text-black mb-6"
            style={{ fontFamily: 'Tajawal, Cairo, sans-serif' }}>
            {t('title')}
          </h2>
          <p className="text-gray-700 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
            {t('description')}
          </p>
        </div>

        {/* Categories Grid */}
        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-[#E53935] mb-4"></div>
            <p className="text-gray-600 text-lg">{t('loading')}</p>
          </div>
        ) : error ? (
          <div className="text-center py-12">
            <div className="inline-flex items-center gap-2 text-[#E53935] text-lg">
              <span>❌</span>
              <span>{t('error')}</span>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8" dir={locale === 'ar' ? 'rtl' : 'ltr'}>
            {categories.map((cat, index) => cat.productCount > 0 && (
              <div
                key={cat.id}
                className={`transition-all duration-1000 delay-${index * 100} ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'
                  }`}
              >
                <CategoryCard
                  category={cat}
                  showBadge={true}
                  showArrow={true}
                  showProductCount={true}
                />
              </div>
            ))}
          </div>
        )}

        {/* Bottom CTA */}
        {!loading && !error && categories.length > 0 && (
          <div className={`text-center mt-16 transition-all duration-1000 delay-500 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'
            }`}>
            <Link
              href="/categories"
              className={cn("flex w-max mx-auto items-center gap-3 bg-gradient-to-r from-[#E53935] to-[#b71c1c] hover:from-[#b71c1c] hover:to-[#E53935] text-white font-bold px-8 py-4 rounded-full ",
                "shadow-xl transition-all duration-300 text-lg transform hover:scale-105 hover:shadow-2xl",
                locale === 'en' ? ' flex-row-reverse' : 'flex-row'
              )}
            >
              <Package className="w-5 h-5" />
              <span>{t('viewAll')}</span>
              <ArrowLeft className={"w-5 h-5" + (locale === 'en' ? ' rotate-180' : '')} />
            </Link>
          </div>
        )}
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-20 left-10 w-16 h-16 bg-gradient-to-r from-[#E53935] to-[#b71c1c] rounded-full opacity-10 animate-pulse"></div>
      <div className="absolute bottom-20 right-10 w-12 h-12 bg-gradient-to-r from-[#b71c1c] to-[#E53935] rounded-full opacity-10 animate-pulse" style={{ animationDelay: '1s' }}></div>
    </section>
  )
} 
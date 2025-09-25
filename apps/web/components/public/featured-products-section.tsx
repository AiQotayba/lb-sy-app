import ProductCard from "@/components/product/card"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import { useLocale, useTranslations } from "next-intl"
import Link from "next/link"
import { Product } from "./types"

interface FeaturedProductsSectionProps {
    products: Product[]
    error: boolean
    loading?: boolean
}

export default function FeaturedProductsSection({ products, error, loading = false }: FeaturedProductsSectionProps) {
    const t = useTranslations('products')
    const locale = useLocale()
    return (
        <section className="container mx-auto px-4 max-w-7xl py-12" aria-labelledby="featured-products-heading" dir={locale === 'ar' ? 'rtl' : 'ltr'}>
            <div className="text-center mb-12">
                <h2 id="featured-products-heading" className="text-3xl font-extrabold text-black mb-4" style={{ fontFamily: 'Tajawal, Cairo, sans-serif' }}>
                    {t('featuredProducts')}
                </h2>
                <p className="text-gray-700 max-w-2xl mx-auto">
                    {t('featuredProductsDescription')}
                </p>
            </div>
            {loading ? (
                <div className="text-center">
                    <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-[#E53935]"></div>
                    <p className="mt-2 text-gray-600">{t('loading')}</p>
                </div>
            ) : error ? (
                <div className="text-center text-[#E53935]">{t('error')}</div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {products.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            )}
            <div className="text-center mt-12">
                <Button
                    size="lg"
                    variant="outline"
                    asChild
                    className="border-[#E53935] text-[#E53935] hover:bg-[#ffebee] font-bold px-10 py-4 rounded-full transition-all text-lg"
                >
                    <Link href="/products">
                        {t('viewAllProducts')}
                        <ArrowRight className="mr-2 h-5 w-5" aria-hidden="true" />
                    </Link>
                </Button>
            </div>
        </section>
    )
} 
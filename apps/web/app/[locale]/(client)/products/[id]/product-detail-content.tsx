"use client"

import { BreadcrumbJSONLD, ProductJSONLD } from "@/components/seo"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { CustomBreadcrumb } from "@/components/ui/custom-breadcrumb"
import { ArrowRight, Mail, Package, Phone } from "lucide-react"
import { useTranslations } from "next-intl"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { useEffect, useState } from "react"

interface Category {
    id: string
    name: {
        en: string
        ar: string
    }
}

interface Product {
    id: string
    name: {
        en: string
        ar: string
    }
    description: {
        en: string
        ar: string
    }
    price: number
    images: string[]
    category: Category
}

interface ProductDetailContentProps {
    id: string
}

export default function ProductDetailContent({ id }: ProductDetailContentProps) {
    const [product, setProduct] = useState<Product | null>(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)
    const t = useTranslations('productDetail')

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                // Check if API URL is available
                const apiUrl = process.env.NEXT_PUBLIC_BASE_API
                if (!apiUrl) {
                    setError('API URL is not configured')
                    setLoading(false)
                    return
                }

                const res = await fetch(`${apiUrl}/public/products/${id}`)
                if (!res.ok) {
                    if (res.status === 404) {
                        notFound()
                    }
                    throw new Error(`Failed to fetch product: ${res.status} ${res.statusText}`)
                }

                const { data } = await res.json()
                if (!data) {
                    throw new Error('No product data received')
                }

                setProduct(data)
            } catch (err) {
                console.error('Error fetching product:', err)
                setError(err instanceof Error ? err.message : 'Failed to load product')
            } finally {
                setLoading(false)
            }
        }

        fetchProduct()
    }, [id])

    // Helper function to get localized text
    const getLocalizedText = (text: string | { en: string; ar: string } | undefined, fallback = '') => {
        if (!text) return fallback
        if (typeof text === 'string') return text
        // Try to get the current locale from the URL or use Arabic as default
        const currentLocale = typeof window !== 'undefined' ? window.location.pathname.split('/')[1] : 'ar'
        return currentLocale === 'ar' ? (text.ar || text.en || fallback) : (text.en || text.ar || fallback)
    }

    if (loading) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-red-50 flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#E53935] mx-auto mb-4"></div>
                    <p className="text-gray-600">{t('loading')}</p>
                </div>
            </div>
        )
    }

    if (error || !product) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-red-50 flex items-center justify-center">
                <div className="text-center max-w-md mx-auto px-4">
                    <div className="text-4xl mb-4">❌</div>
                    <h1 className="text-2xl font-bold text-gray-900 mb-4">{t('error')}</h1>
                    <p className="text-gray-600 mb-4">{error || t('errorMessage')}</p>
                    <p className="text-sm text-gray-500 mb-6">Product ID: {id}</p>
                    <div className="space-y-3">
                        <Button
                            onClick={() => window.location.reload()}
                            className="bg-gradient-to-r from-[#E53935] to-[#b71c1c] hover:from-[#b71c1c] hover:to-[#E53935] text-white font-bold px-6 py-3 rounded-full w-full"
                        >
                            {t('retry')}
                        </Button>
                        <Button
                            variant="outline"
                            className="border-[#E53935] text-[#E53935] hover:bg-[#E53935] hover:text-white font-bold px-6 py-3 rounded-full w-full"
                            asChild
                        >
                            <Link href="/products">
                                العودة للمنتجات
                            </Link>
                        </Button>
                    </div>
                </div>
            </div>
        )
    }

    const breadcrumbItems: any = [
        { label: t('home'), href: "/" },
        { label: t('products'), href: "/products" },
        { label: getLocalizedText(product.name, t('unknownCategory')) }
    ]

    return (
        <>
            {/* JSON-LD Structured Data */}
            <ProductJSONLD product={product} />
            <BreadcrumbJSONLD items={breadcrumbItems.map((item: { label: string; href?: string }) => ({ name: item.label, url: item.href || '#' }))} />

            <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-red-50">
                <div className="container mx-auto px-4 py-8 max-w-7xl">
                    {/* Enhanced Breadcrumb */}
                    <div className="mb-8">
                        <CustomBreadcrumb items={breadcrumbItems} className="mb-4" />

                        {/* Enhanced Back Button */}
                        <Button
                            variant="outline"
                            className="bg-white/80 backdrop-blur-sm border-[#E53935] text-[#E53935] hover:bg-[#E53935] hover:text-white transition-all duration-300 shadow-lg"
                            asChild
                        >
                            <Link href="/products" aria-label="Back to products list">
                                <ArrowRight className="mr-2 h-4 w-4 ltr:rotate-180" aria-hidden="true" />
                                {t('backToProducts')}
                            </Link>
                        </Button>
                    </div>

                    {/* Main Product Section */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 mb-16">
                        {/* Enhanced Product Images */}
                        <div className="space-y-6">
                            {/* Main Image */}
                            <div className="relative group">
                                <div className="aspect-square overflow-hidden rounded-2xl border-2 border-white shadow-2xl bg-white relative">
                                    <Image
                                        src={product.images[0].replace("http://", "https://") || "/placeholder.svg"}
                                        alt={getLocalizedText(product.name, 'Product')}
                                        width={600}
                                        height={600}
                                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                                        priority
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                </div>

                                {/* Price Badge */}
                                {product.price && product.price > 0 && (
                                    <div className="absolute top-4 right-4 bg-gradient-to-r from-[#E53935] to-[#b71c1c] text-white px-4 py-2 rounded-full font-bold shadow-xl">
                                        ${product.price}
                                    </div>
                                )}
                            </div>

                            {/* Thumbnail Images */}
                            {product.images.length > 1 && (
                                <div className="grid grid-cols-4 gap-3">
                                    {product.images.map((image, index) => (
                                        <button
                                            key={index}
                                            className="aspect-square overflow-hidden rounded-xl border-2 border-white hover:border-[#E53935] transition-all duration-300 shadow-lg bg-white group relative"
                                            aria-label={`View ${getLocalizedText(product.name, 'Product')} image ${index + 1}`}
                                        >
                                            <Image
                                                src={image.replace("http://", "https://") || "/placeholder.svg"}
                                                alt={`${getLocalizedText(product.name, 'Product')} - Image ${index + 1}`}
                                                width={150}
                                                height={150}
                                                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                                            />
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Enhanced Product Info */}
                        <div className="space-y-6">
                            {/* Product Header */}
                            <div className="space-y-4">
                                <div className="flex flex-wrap items-center gap-3 mb-4">
                                    <div className="bg-gradient-to-r from-[#E53935]/10 to-[#b71c1c]/10 rounded-full px-4 py-2 border border-[#E53935]/20">
                                        <span className="text-sm font-medium text-[#E53935]">
                                            {getLocalizedText(product.category?.name, t('unknownCategory'))}
                                        </span>
                                    </div>
                                </div>

                                <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight"
                                    style={{ fontFamily: 'Tajawal, Cairo, sans-serif' }}>
                                    {getLocalizedText(product.name, 'Product')}
                                </h1>

                                {product.price && product.price > 0 && (
                                    <div className="flex items-center gap-3">
                                        <span className="text-2xl md:text-3xl font-bold text-[#E53935]">${product.price}</span>
                                        <span className="text-sm text-gray-500">{t('unitPrice')}</span>
                                    </div>
                                )}
                            </div>

                            {/* Product Description */}
                            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-200 shadow-lg">
                                <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                                    <Package className="h-5 w-5 text-[#E53935]" />
                                    {t('productDescription')}
                                </h3>
                                <p
                                    className="text-gray-700 text-base md:text-lg leading-relaxed"
                                    dir="rtl"
                                    dangerouslySetInnerHTML={{ __html: getLocalizedText(product.description, t('noDescription')) }}
                                >
                                    {/* {getLocalizedText(product.description, t('noDescription'))} */}
                                </p>
                            </div>

                            {/* Enhanced Contact CTA */}
                            <Card className="bg-gradient-to-r from-[#E53935]/5 to-[#b71c1c]/5 border-[#E53935]/20 shadow-xl overflow-hidden">
                                <CardHeader className="pb-4">
                                    <CardTitle className="text-[#E53935] text-lg md:text-xl flex items-center gap-2">
                                        <Mail className="h-5 w-5" />
                                        {t('interestedInProduct')}
                                    </CardTitle>
                                    <CardDescription className="text-gray-600 text-sm md:text-base">
                                        {t('contactDescription')}
                                    </CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div className="flex flex-col sm:flex-row gap-3">
                                        <Button
                                            className="flex-1 bg-gradient-to-r from-[#E53935] to-[#b71c1c] hover:from-[#b71c1c] hover:to-[#E53935] text-white font-bold py-3 transition-all duration-300 transform hover:scale-105 shadow-lg"
                                            asChild
                                        >
                                            <Link href="/contact" aria-label="Request a quote for this product">
                                                <Mail className="mr-2 h-4 w-4" aria-hidden="true" />
                                                {t('requestQuote')}
                                            </Link>
                                        </Button>
                                        <Button
                                            variant="outline"
                                            className="flex-1 border-[#E53935] text-[#E53935] hover:bg-[#E53935] hover:text-white font-bold py-3 transition-all duration-300"
                                            aria-label="Call us about this product"
                                        >
                                            <Phone className="mr-2 h-4 w-4" aria-hidden="true" />
                                            {t('callUs')}
                                        </Button>
                                    </div>

                                    {/* Quick Info */}
                                    <div className="grid grid-cols-2 gap-4 pt-4 border-t border-[#E53935]/10">
                                        <div className="text-center">
                                            <div className="text-xl md:text-2xl font-bold text-[#E53935]">24</div>
                                            <div className="text-xs md:text-sm text-gray-600">{t('responseTime')}</div>
                                        </div>
                                        <div className="text-center">
                                            <div className="text-xl md:text-2xl font-bold text-[#E53935]">100%</div>
                                            <div className="text-xs md:text-sm text-gray-600">{t('qualityGuarantee')}</div>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </div>
                    </div>

                    {/* Enhanced Related Products */}
                    <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 md:p-8 border border-gray-200 shadow-xl">
                        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                            <Package className="h-6 w-6 md:h-8 md:w-8 text-[#E53935]" />
                            {t('similarProducts')}
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <Card className="text-center p-6 md:p-8 bg-gradient-to-br from-gray-50 to-white border-gray-200 hover:border-[#E53935]/30 transition-all duration-300 group">
                                <div className="bg-gradient-to-r from-[#E53935]/10 to-[#b71c1c]/10 rounded-full w-12 h-12 md:w-16 md:h-16 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                                    <Package className="h-6 w-6 md:h-8 md:w-8 text-[#E53935]" />
                                </div>
                                <h3 className="text-base md:text-lg font-bold text-gray-900 mb-2">{t('sameCategoryProducts')}</h3>
                                <p className="text-sm md:text-base text-gray-600">{t('moreProductsComing')}</p>
                            </Card>
                        </div>
                    </div>
                </div>

                {/* Decorative Elements - Only on larger screens */}
                <div className="hidden lg:block fixed top-20 left-10 w-20 h-20 bg-gradient-to-r from-[#E53935] to-[#b71c1c] rounded-full opacity-10 animate-pulse pointer-events-none"></div>
                <div className="hidden lg:block fixed bottom-20 right-10 w-16 h-16 bg-gradient-to-r from-[#b71c1c] to-[#E53935] rounded-full opacity-10 animate-pulse pointer-events-none" style={{ animationDelay: '1s' }}></div>
                <div className="hidden lg:block fixed top-1/2 left-20 w-12 h-12 bg-gradient-to-r from-[#E53935] to-[#b71c1c] rounded-full opacity-5 animate-pulse pointer-events-none" style={{ animationDelay: '2s' }}></div>
            </div>
        </>
    )
}

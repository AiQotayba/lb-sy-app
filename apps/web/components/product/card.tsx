"use client"
import { cn } from "@/lib/utils";
import { Package, Star } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";

interface Product {
    _id?: string;
    id?: string;
    name: string | { en: string; ar: string };
    description: string | { en: string; ar: string };
    category: any;
    image?: string;
    images?: string[];
    price?: number;
    originalPrice?: number;
    isNew?: boolean;
    isFeatured?: boolean;
    rating?: number;
    inStock?: boolean;
    updatedAt?: string;
}

export default function ProductCard({ product }: { product: Product }) {
    const [imageError, setImageError] = useState(false);
    const [isHovered, setIsHovered] = useState(false);
    const [isVisible, setIsVisible] = useState(false);
    const t = useTranslations('products')
    const locale = useLocale()
    useEffect(() => {
        setIsVisible(true);
    }, []);

    // Helper function to get localized text
    const getLocalizedText = (text: string | { en: string; ar: string } | undefined, fallback = '') => {
        if (!text) return fallback;
        if (typeof text === 'string') return text;
        return text[locale as keyof typeof text] || fallback;
    };

    const handleImageError = () => {
        setImageError(true);
    };

    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleDateString(locale === 'ar' ? 'ar-EG' : 'en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    };

    const isNewProduct = () => {
        if (!product.updatedAt) return false;
        const updateDate = new Date(product.updatedAt);
        const now = new Date();
        const diffDays = (now.getTime() - updateDate.getTime()) / (1000 * 3600 * 24);
        return diffDays <= 7; // جديد إذا كان أقل من أسبوع
    };
    const productImage = !imageError && (product.image || (product.images && product.images[0])) ? (product.image || product.images![0]) : "/placeholder.svg"
    return (
        <Card
            className={`group overflow-hidden hover:shadow-2xl transition-all duration-700 hover:-translate-y-3 border-2 border-gray-100 shadow-lg bg-white/95 backdrop-blur-sm relative cursor-pointer ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'
                }`}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            {/* Background gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-red-50/50 to-orange-50/50 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>

            <Link href={`/products/${product.id}`} className="block">
                {/* Image Container - 4x4 aspect ratio */}
                <div className="relative aspect-[4/4] overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200">
                    {/* Product Image */}
                    <Image
                        src={productImage.replace("http://", "https://")}
                        alt={getLocalizedText(product.name)}
                        className={cn(
                            "w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out",
                            // "max-w-[150px] max-h-[150px]"
                        )}
                        onError={handleImageError}
                        width={150}
                        height={150}
                    />

                    {/* Featured badge */}
                    {product.isFeatured && (
                        <div className="absolute top-3 right-3 bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-4 py-2 rounded-full text-xs font-bold shadow-xl flex items-center gap-2 animate-pulse">
                            <Star className="h-4 w-4 fill-current" />
                            {t('featured')}
                        </div>
                    )}

                    {/* New badge */}
                    {(product.isNew || isNewProduct()) && (
                        <div className="absolute top-3 left-3 bg-gradient-to-r from-green-400 to-emerald-500 text-white px-4 py-2 rounded-full text-xs font-bold shadow-xl animate-bounce">
                            {t('new')}
                        </div>
                    )}

                    {/* Stock status */}
                    {product.inStock === false && (
                        <div className="absolute top-3 left-3 bg-red-500 text-white px-4 py-2 rounded-full text-xs font-bold shadow-xl">
                            {t('outOfStock')}
                        </div>
                    )}

                    {/* Discount badge */}
                    {product.originalPrice && product.price && product.originalPrice > product.price && (
                        <div className="absolute bottom-3 left-3 text-end bg-gradient-to-r from-red-500 to-pink-500 text-white px-4 py-2 rounded-full text-xs font-bold shadow-xl animate-pulse">
                            -{Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%
                        </div>
                    )}

                    {/* Category badge on image */}
                    {product.category && (
                        <div className="absolute bottom-3   ltr:left-3  rtl:right-3 w-max bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-3 py-1 rounded-full text-xs font-bold shadow-xl flex items-center gap-1">
                            <Package className="h-3 w-3" />
                            {getLocalizedText(product.category.name)}
                        </div>
                    )}
                </div>

                {/* Card Content */}
                <CardHeader className="pb-4 relative">
                    <div className="flex items-center justify-between">
                        {/* Rating */}
                        {product.rating && (
                            <div className="flex items-center gap-1 bg-gradient-to-r from-yellow-50 to-orange-50 px-3 py-2 rounded-full border border-yellow-200">
                                {[...Array(5)].map((_, i) => (
                                    <Star
                                        key={i}
                                        className={`h-4 w-4 ${i < Math.floor(product.rating!)
                                            ? 'text-yellow-400 fill-yellow-400'
                                            : 'text-gray-300'
                                            }`}
                                    />
                                ))}
                                <span className="text-xs text-gray-700 font-bold">({product.rating})</span>
                            </div>
                        )}
                    </div>

                    <CardTitle className="text-xl font-bold text-gray-900 line-clamp-2 leading-tight group-hover:text-red-600 transition-colors duration-500 mb-3">
                        {getLocalizedText(product.name)}
                    </CardTitle>
                    {/* Update date */}
                    {product.updatedAt && (
                        <div className="text-xs text-gray-500 bg-gray-50 px-2 py-1 rounded-full">
                            {formatDate(product.updatedAt)}
                        </div>
                    )}

                    <CardDescription className="text-sm text-gray-600 line-clamp-3 leading-relaxed" dangerouslySetInnerHTML={{ __html: getLocalizedText(product.description) }}>
                        {/* {getLocalizedText(product.description)} */}
                    </CardDescription>
                </CardHeader>

                {product.price && product.price > 0 && (
                    <CardContent className="pt-0 relative">
                        {/*  Price Section */}
                        <div className="flex items-center justify-end">
                            <div className="flex items-center gap-3 text-end">
                                <span className="text-3xl font-bold bg-gradient-to-r from-red-600 to-orange-600 bg-clip-text text-transparent">
                                    ${product.price}
                                </span>
                                {product.originalPrice && product.originalPrice > product.price && (
                                    <span className="text-lg text-gray-500 line-through">
                                        ${product.originalPrice}
                                    </span>
                                )}
                            </div>
                        </div>
                    </CardContent>
                )}
            </Link>

            {/* Hover effect border */}
            <div className="absolute inset-0 border-2 border-transparent group-hover:border-red-200 rounded-lg transition-all duration-700 pointer-events-none"></div>

            {/* Ripple effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-red-400/0 to-orange-400/0 group-hover:from-red-400/10 group-hover:to-orange-400/10 transition-all duration-1000 pointer-events-none"></div>

            {/* Floating particles effect */}
            {/* <div className="absolute top-4  ltr:right-4 rtl:left-4 w-2 h-2 bg-red-400 rounded-full opacity-0 group-hover:opacity-100 animate-ping transition-opacity duration-700"></div>
            <div className="absolute bottom-4  ltr:right-4 rtl:right-4 w-1 h-1 bg-orange-400 rounded-full opacity-0 group-hover:opacity-100 animate-ping transition-opacity duration-700" style={{ animationDelay: '0.5s' }}></div> */}
        </Card>
    );
}
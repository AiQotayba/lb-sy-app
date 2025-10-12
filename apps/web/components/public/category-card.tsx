import { cn } from "@/lib/utils"
import { ArrowLeft, Package } from "lucide-react"
import { useLocale, useTranslations } from "next-intl"
import Image from "next/image"
import Link from "next/link"
import { Category } from "./types"

interface CategoryCardProps {
    category: Category
    className?: string
    showBadge?: boolean
    showArrow?: boolean
    showProductCount?: boolean
}

export default function CategoryCard({
    category,
    className = "",
    showBadge = true,
    showArrow = true,
    showProductCount = true
}: CategoryCardProps) {
    const t = useTranslations('categories')
    const locale = useLocale() as "en" | "ar"
    return (
        <Link
            href={`/categories/${category.slug}`}
            className={`group block transition-all duration-300 shadow-lg rounded-xl ${className}`}
        >
            <div className="relative bg-white rounded-3xl p-8 text-center hover:shadow-2xl hover:scale-105 transition-all duration-300 border-2 border-transparent hover:border-[#E53935] group-hover:bg-gradient-to-br group-hover:from-white group-hover:to-red-50">

                {/* Image Container */}
                <div className="relative mb-6">
                    {/* Glow Effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-[#E53935] to-[#b71c1c] rounded-full blur-xl opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>

                    {/* Image */}
                    <div className="relative">
                        <Image
                            src={category.image?.replace("http://", "https://") || "/images/placeholder.png"}
                            alt={category.name[locale]}
                            width={140}
                            height={140}
                            className={cn(
                                "mx-auto object-cover rounded-full border-4 border-white shadow-lg group-hover:scale-110",
                                "max-w-[140px] max-h-[140px]",
                                "transition-transform duration-300"
                            )}
                        />
                    </div>

                    {/* Floating Badge */}
                    {showBadge && (
                        <div className="absolute -top-2 -right-2 bg-gradient-to-r from-[#E53935] to-[#b71c1c] text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            {category.productCount}
                        </div>
                    )}
                </div>

                {/* Content */}
                <div className="space-y-3">
                    <h3 className="font-bold text-xl text-black group-hover:text-[#E53935] transition-colors duration-300">
                        {category.name[locale]}
                    </h3>

                    {showProductCount && (
                        <div className="flex items-center justify-center gap-2 text-[#E53935] text-sm font-medium ltr:flex-row-reverse" >
                            <Package className="w-4 h-4" />
                            <span>{category.productCount} {t('products')}</span>
                        </div>
                    )}

                    {/* Arrow Icon */}
                    {showArrow && (
                        <div className="flex justify-center mt-4">
                            <div className="w-8 h-8 bg-gradient-to-r from-[#E53935] to-[#b71c1c] rounded-full flex items-center justify-center text-white group-hover:scale-110 transition-transform duration-300">
                                <ArrowLeft className={"w-4 h-4" + (locale === 'en' ? ' rotate-180' : '')} />
                            </div>
                        </div>
                    )}
                </div>

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#E53935] to-[#b71c1c] rounded-3xl opacity-0 group-hover:opacity-5 transition-opacity duration-300"></div>
            </div>
        </Link>
    )
} 
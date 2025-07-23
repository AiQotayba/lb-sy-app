"use client"
import { ArrowRight, Star } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";

interface Product {
    id: string;
    name: string;
    description: string;
    category: any;
    image?: string;
    price?: number;
    originalPrice?: number;
    isNew?: boolean;
    isFeatured?: boolean;
    rating?: number;
    inStock?: boolean;
}

export default function ProductCard({ product }: { product: Product }) {
    const [imageError, setImageError] = useState(false); 

    const handleImageError = () => {
        setImageError(true);
    };

    return (
        <Card className="group overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-0 shadow-md bg-white">
            {/* Image Container */}
            <div className="relative aspect-[4/3] overflow-hidden bg-gray-100">
                {/* Badges */}
                {/* <div className="absolute top-3 left-3 z-10 flex flex-col gap-2">
                    {product.isNew && (
                        <Badge className="bg-green-500 hover:bg-green-600 text-white px-2 py-1 text-xs font-semibold">
                            جديد
                        </Badge>
                    )}
                </div> */}

                {/* Product Image */}
                <img
                    src={!imageError && product.image ? product.image : "/placeholder.svg"}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    onError={handleImageError}
                />
            </div>

            {/* Card Content */}
            <CardHeader className="pb-2">
                <div className="flex items-center justify-between mb-2">
                    <Badge
                        variant="outline"
                        className="text-xs px-2 py-1 bg-blue-50 text-blue-700 border-blue-200 hover:bg-blue-100"
                    >
                        {product.category?.name.ar}
                    </Badge>

                    {product.isFeatured && (
                        <div className="flex items-center text-yellow-500">
                            <Star className="h-3 w-3 fill-current" />
                            <span className="text-xs ml-1 font-medium">مميز</span>
                        </div>
                    )}
                </div>

                <CardTitle className="text-lg font-bold text-gray-900 line-clamp-2 leading-tight">
                    {product.name}
                </CardTitle>

                <CardDescription className="text-sm text-gray-600 line-clamp-2 leading-relaxed">
                    {product.description}
                </CardDescription>

                {/* Rating */}
                {product.rating && (
                    <div className="flex items-center gap-1 mt-2">
                        {[...Array(5)].map((_, i) => (
                            <Star
                                key={i}
                                className={`h-3 w-3 ${i < Math.floor(product.rating!)
                                    ? 'text-yellow-400 fill-yellow-400'
                                    : 'text-gray-300'
                                    }`}
                            />
                        ))}
                        <span className="text-xs text-gray-500 ml-1">({product.rating})</span>
                    </div>
                )}
            </CardHeader>

            <CardContent className="pt-0">
                {/* Price Section */}
                {product.price && (
                    <div className="flex items-center gap-2 mb-4">
                        <span className="text-xl font-bold text-red-600">
                            ${product.price}
                        </span>
                        {/* {product.originalPrice && product.originalPrice > product.price && (
                            <span className="text-sm text-gray-400 line-through">
                                ${product.originalPrice}
                            </span>
                        )} */}
                    </div>
                )}

                {/* Action Button */}
                <Button
                    asChild
                    className={`w-full font-medium transition-all duration-200  bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 shadow-md hover:shadow-lg`}
                >
                    <Link href={`/products/${product.id}`} className="flex items-center justify-center">
                        عرض التفاصيل
                        <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </Link>

                </Button>
            </CardContent>
        </Card>
    );
}
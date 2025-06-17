"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Star, Package, ArrowRight, Phone, Sparkles, Globe, Award } from "lucide-react"
import Link from "next/link"
import HeroSection from "@/components/public/hero"
import ProductCard from "@/components/product/card"

// Mock featured products
const featuredProducts = [
  {
    id: "1",
    name: "Premium Organic Honey",
    description: "Pure wildflower honey with natural enzymes",
    image: "/placeholder.svg?height=300&width=400",
    category: "Honey Products",
    isFeatured: true,
  },
  {
    id: "2",
    name: "Medjool Dates",
    description: "Premium quality dates from Jordan",
    image: "/placeholder.svg?height=300&width=400",
    category: "Dried Fruits",
    isFeatured: true,
  },
  {
    id: "3",
    name: "Roasted Almonds",
    description: "Freshly roasted premium almonds",
    image: "/placeholder.svg?height=300&width=400",
    category: "Nuts",
    isFeatured: true,
  },
]

export default function PublicHomePage() {
  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <HeroSection />

      {/* Featured Products */}
      <section className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Featured Products</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">Explore our handpicked selection of premium products</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="text-center mt-12">
          <Button size="lg" variant="outline" asChild>
            <Link href="/products">
              View All Products
              <Package className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-gray-50 py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Choose Us</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We are committed to providing the highest quality products and service
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Package className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Premium Quality</h3>
              <p className="text-gray-600">All our products are carefully selected and tested for quality</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Certified Organic</h3>
              <p className="text-gray-600">Organic certification ensures purity and environmental responsibility</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <ArrowRight className="h-8 w-8 text-orange-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Fast Delivery</h3>
              <p className="text-gray-600">Quick and reliable shipping to ensure freshness</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}


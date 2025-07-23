import ProductCard from "@/components/product/card"
import HeroSection from "@/components/public/hero"
import { Button } from "@/components/ui/button"
import { ArrowRight, Package, Star } from "lucide-react"
import Link from "next/link"

interface Product {
  id: string
  name: string
  description: string
  price: number
  image: string
  category: any
  // Add other product properties as needed
}

export default async function PublicHomePage() {
  let products: Product[] = []

  try {
    const response = await fetch(`${process.env.NEXT_PUBLIC_BASE_API}/public/products`)
    if (!response.ok) {
      throw new Error('Failed to fetch products')
    }
    const { data } = await response.json()
    products = data
  } catch (error) {
    console.error('Error fetching products:', error)
    // You might want to show an error message to users here
  }

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <HeroSection />

      {/* Featured Products */}
      <section className="container mx-auto px-4" aria-labelledby="featured-products-heading">
        <div className="text-center mb-12">
          <h2 id="featured-products-heading" className="text-3xl font-bold text-gray-900 mb-4">Featured Products</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">Explore our handpicked selection of premium products</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>

        <div className="text-center mt-12">
          <Button size="lg" variant="outline" asChild>
            <Link href="/products">
              View All Products
              <Package className="ml-2 h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-gray-50 py-16" aria-labelledby="features-heading">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 id="features-heading" className="text-3xl font-bold text-gray-900 mb-4">Why Choose Us</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We are committed to providing the highest quality products and service
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Package className="h-8 w-8 text-blue-600" aria-hidden="true" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Premium Quality</h3>
              <p className="text-gray-600">All our products are carefully selected and tested for quality</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="h-8 w-8 text-green-600" aria-hidden="true" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Certified Organic</h3>
              <p className="text-gray-600">Organic certification ensures purity and environmental responsibility</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <ArrowRight className="h-8 w-8 text-orange-600" aria-hidden="true" />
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


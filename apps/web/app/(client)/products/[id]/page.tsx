import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { CustomBreadcrumb } from "@/components/ui/custom-breadcrumb"
import { Separator } from "@/components/ui/separator"
import { ArrowLeft, Mail, Package, Phone } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"

interface Category {
  id: string
  name: {
    en: string
    ar: string
  }
}

interface Product {
  id: string
  name: string
  description: string
  price: number
  images: string[]
  category: Category
}

export default async function ProductDetailPage({ params }: { params: { id: string } }) {
  const { id } = params

  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_API}/public/products/${id}`, {
      next: { revalidate: 3600 } // Revalidate every hour
    })

    if (!res.ok) {
      if (res.status === 404) {
        notFound()
      }
      throw new Error('Failed to fetch product')
    }

    const { data } = await res.json() as { data: Product }

    const breadcrumbItems = [
      { label: "Home", href: "/" },
      { label: "Products", href: "/products" },
      { label: data.name }
    ]

    return (
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Breadcrumb */}
        <CustomBreadcrumb items={breadcrumbItems} className="mb-6" />

        {/* Back Button */}
        <Button variant="outline" className="mb-6" asChild>
          <Link href="/products" aria-label="Back to products list">
            <ArrowLeft className="mr-2 h-4 w-4" aria-hidden="true" />
            Back to Products
          </Link>
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Images */}
          <div className="space-y-4">
            <div className="aspect-square overflow-hidden rounded-lg border relative">
              <Image
                src={data.images[0] || "/placeholder.svg"}
                alt={data.name}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
                priority
              />
            </div>

            {data.images.length > 1 && (
              <div className="grid grid-cols-3 gap-2">
                {data.images.map((image, index) => (
                  <button
                    key={index}
                    className="aspect-square overflow-hidden rounded border-2 border-gray-200 hover:border-gray-300 transition-colors relative"
                    aria-label={`View ${data.name} image ${index + 1}`}
                  >
                    <Image
                      src={image || "/placeholder.svg"}
                      alt={`${data.name} - Image ${index + 1}`}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 33vw, 16vw"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-4">{data.name}</h1>

              {/* Category and Price */}
              <div className="flex items-center gap-4 mb-4">
                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-500">Category:</span>
                  <span className="text-sm font-medium text-gray-900">
                    {data.category?.name?.en || data.category?.name?.ar}
                  </span>
                </div>
                {data.price && (
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-gray-500">Price:</span>
                    <span className="text-lg font-bold text-red-600">${data.price}</span>
                  </div>
                )}
              </div>

              <p className="text-gray-600 text-lg leading-relaxed">{data.description}</p>
            </div>

            <Separator />

            {/* Contact CTA */}
            <Card className="bg-blue-50 border-blue-200">
              <CardHeader>
                <CardTitle className="text-blue-900">Interested in this product?</CardTitle>
                <CardDescription className="text-blue-700">
                  Contact us for pricing, samples, and bulk orders
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col sm:flex-row gap-3">
                  <Button className="flex-1" asChild>
                    <Link href="/contact" aria-label="Request a quote for this product">
                      <Mail className="mr-2 h-4 w-4" aria-hidden="true" />
                      Request Quote
                    </Link>
                  </Button>
                  <Button variant="outline" className="flex-1" aria-label="Call us about this product">
                    <Phone className="mr-2 h-4 w-4" aria-hidden="true" />
                    Call Us
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Related Products */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Related Products</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="text-center p-6">
              <Package className="h-12 w-12 text-gray-400 mx-auto mb-4" aria-hidden="true" />
              <p className="text-gray-600">More products from this category coming soon</p>
            </Card>
          </div>
        </div>
      </div>
    )
  } catch (error) {
    throw new Error('Failed to load product details')
  }
}

import { MetadataRoute } from 'next'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://lb-sy.com'
  
  // Static pages
  const staticPages = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'daily' as const,
      priority: 1,
    },
    {
      url: `${baseUrl}/products`,
      lastModified: new Date(),
      changeFrequency: 'daily' as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/categories`,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    },
  ]

  // Dynamic product pages
  let productPages: MetadataRoute.Sitemap = []
  try {
    const productsRes = await fetch(`${process.env.NEXT_PUBLIC_BASE_API}/public/products`, {
      next: { revalidate: 3600 } // Revalidate every hour
    })
    
    if (productsRes.ok) {
      const { data: products } = await productsRes.json()
      productPages = products.map((product: any) => ({
        url: `${baseUrl}/products/${product.id}`,
        lastModified: new Date(product.updatedAt || product.createdAt || Date.now()),
        changeFrequency: 'weekly' as const,
        priority: 0.8,
      }))
    }
  } catch (error) {
    console.error('Error fetching products for sitemap:', error)
  }

  // Dynamic category pages
  let categoryPages: MetadataRoute.Sitemap = []
  try {
    const categoriesRes = await fetch(`${process.env.NEXT_PUBLIC_BASE_API}/public/categories`, {
      next: { revalidate: 3600 } // Revalidate every hour
    })
    
    if (categoriesRes.ok) {
      const { data: categories } = await categoriesRes.json()
      categoryPages = categories.map((category: any) => ({
        url: `${baseUrl}/categories/${category.slug}`,
        lastModified: new Date(category.updatedAt || category.createdAt || Date.now()),
        changeFrequency: 'weekly' as const,
        priority: 0.7,
      }))
    }
  } catch (error) {
    console.error('Error fetching categories for sitemap:', error)
  }

  return [...staticPages, ...productPages, ...categoryPages]
} 
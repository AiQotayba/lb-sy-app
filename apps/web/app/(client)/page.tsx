import ProductCard from "@/components/product/card"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

interface Product {
  id: string
  name: string
  description: string
  price: number
  image: string
  category: any
}

interface Category {
  id: string
  name: string
  slug: string
  image: string
  productCount: number
}

export default async function PublicHomePage() {
  let products: Product[] = []
  let categories: Category[] = []
  let productsError = false
  let categoriesError = false

  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_API}/public/products?limit=6`)
    if (!res.ok) throw new Error()
    const { data } = await res.json()
    products = data
  } catch {
    productsError = true
  }

  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_API}/public/categories?limit=4`)
    if (!res.ok) throw new Error()
    const { data } = await res.json()
    categories = data
  } catch {
    categoriesError = true
  }

  return (
    <div className="space-y-20 bg-white font-sans" dir="rtl" lang="ar">
      {/* Hero Section */}
      <section className="container mx-auto px-4 flex flex-col-reverse lg:flex-row items-center gap-8 py-16 max-w-7xl border-b-4 border-[#E53935] rounded-b-3xl shadow-lg bg-gradient-to-tr from-white to-gray-50">
        <div className="flex-1 space-y-8 text-center lg:text-right">
          <h1 className="text-5xl font-extrabold text-black leading-tight mb-4 tracking-tight" style={{ fontFamily: 'Tajawal, Cairo, sans-serif' }}>منتجات غذائية عربية أصلية للأسواق الأوروبية</h1>
          <p className="text-gray-700 text-lg max-w-xl mx-auto lg:mx-0 mb-6">نقدم أجود المنتجات الغذائية العربية المصنعة وفق أعلى معايير الجودة العالمية لتلبية احتياجات الأسواق الأوروبية.</p>
          <form className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-end">

            <Button type="submit" className="flex items-center gap-2 bg-[#E53935] hover:bg-[#b71c1c] text-white font-bold px-8 py-3 rounded-full shadow-lg transition-all text-lg">
              تصفح منتجاتنا
            </Button>
            <Button asChild variant="outline" className="border-[#E53935] text-[#E53935] hover:bg-[#ffebee] font-bold px-8 py-3 rounded-full transition-all text-lg">
              <Link href="/contact">تواصل معنا</Link>
            </Button>
          </form>
        </div>
        <div className="flex-1 flex justify-center items-center">
          <Image src="/images/al-louzi-barakat-logo.png" alt="Al-Louzi & Barakat Logo" width={180} height={180} className="rounded-full border-8 border-[#E53935] shadow-2xl bg-white p-2" />
        </div>
      </section>

      {/* About Section */}
      <section className="container mx-auto px-4 flex flex-col md:flex-row items-center gap-8 max-w-7xl border-b-2 border-[#E53935] pb-12">
        <div className="flex-1 flex justify-center">
          <Image src="https://cdn.salla.sa/REYnY/WPuLTMoWVotlVTHCt9I2PlCds8s3vYIvJdipM8yc.png" alt="Apples" width={340} height={240} className="rounded-2xl object-contain border-4 border-[#E53935] shadow-lg" />
        </div>
        <div className="flex-1 space-y-4 text-right">
          <h2 className="text-3xl font-extrabold text-black mb-2" style={{ fontFamily: 'Tajawal, Cairo, sans-serif' }}>من نحن</h2>
          <p className="text-gray-700 text-lg">ArabicFood هي شركة رائدة في تصدير المنتجات الغذائية العربية إلى الأسواق الأوروبية. تأسست الشركة في عام 2010 بهدف تقديم منتجات غذائية عربية أصلية وعالية الجودة للمستهلكين في أوروبا.</p>
          <ul className="space-y-2 text-[#E53935] text-base font-bold">
            <li>✅ منتجات عالية الجودة: نلتزم بأعلى معايير الجودة العالمية</li>
            <li>✅ خبرة واسعة: أكثر من 10 سنوات في مجال التصدير</li>
            <li>✅ شهادات دولية: معتمدون بشهادات ISO و HACCP</li>
          </ul>
          <Button asChild variant="outline" className="border-[#E53935] text-[#E53935] hover:bg-[#ffebee] font-bold px-8 py-3 rounded-full transition-all text-lg">
            <Link href="/about">المزيد عنّا</Link>
          </Button>
        </div>
      </section>

      {/* Categories Section */}
      <section className="container mx-auto px-4 max-w-7xl py-12" aria-labelledby="categories-heading">
        <div className="text-center mb-12">
          <h2 id="categories-heading" className="text-3xl font-extrabold text-black mb-4" style={{ fontFamily: 'Tajawal, Cairo, sans-serif' }}>فئاتنا الرئيسية</h2>
          <p className="text-gray-700 max-w-2xl mx-auto">تصفح الفئات الرئيسية لمنتجاتنا</p>
        </div>
        {categoriesError ? (
          <div className="text-center text-[#E53935]">فشل في تحميل الفئات.</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
            {categories.map((cat) => (
              <Link key={cat.id} href={`/categories/${cat.slug}`} className="block border-2 border-[#E53935] rounded-2xl p-6 text-center hover:shadow-xl hover:border-black transition-all bg-white">
                <Image src={cat.image || "/images/placeholder.png"} alt={cat.name} width={120} height={120} className="mx-auto mb-4 object-contain rounded-full bg-[#ffebee] border-2 border-[#E53935] shadow-sm" />
                <div className="font-bold text-lg mb-1 text-black">{cat.name}</div>
                <div className="text-[#E53935] text-sm">{cat.productCount} منتج</div>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* Featured Products Section */}
      <section className="container mx-auto px-4 max-w-7xl py-12" aria-labelledby="featured-products-heading">
        <div className="text-center mb-12">
          <h2 id="featured-products-heading" className="text-3xl font-extrabold text-black mb-4" style={{ fontFamily: 'Tajawal, Cairo, sans-serif' }}>منتجاتنا</h2>
          <p className="text-gray-700 max-w-2xl mx-auto">نقدم مجموعة متنوعة من المنتجات الغذائية العربية عالية الجودة المصنعة وفق أعلى المعايير الدولية.</p>
        </div>
        {productsError ? (
          <div className="text-center text-[#E53935]">فشل في تحميل المنتجات.</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product) => <ProductCard key={product.id} product={product} />)}
          </div>
        )}
        <div className="text-center mt-12">
          <Button size="lg" variant="outline" asChild className="border-[#E53935] text-[#E53935] hover:bg-[#ffebee] font-bold px-10 py-4 rounded-full transition-all text-lg">
            <Link href="/products">
              عرض جميع المنتجات
              <ArrowRight className="mr-2 h-5 w-5" aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </section>

      {/* Interest/Contact Section */}
      <section className="container mx-auto px-4 py-16 text-center bg-gradient-to-r from-[#ffebee] to-white rounded-2xl shadow-inner border-2 border-[#E53935] max-w-4xl" aria-labelledby="interest-heading">
        <h2 id="interest-heading" className="text-2xl font-extrabold mb-4 text-black" style={{ fontFamily: 'Tajawal, Cairo, sans-serif' }}>مهتم بمنتجاتنا؟</h2>
        <p className="text-gray-700 mb-6">تواصل معنا اليوم للحصول على عروض أسعار خاصة وعينات من منتجاتنا</p>
        <Button asChild size="lg" className="bg-[#E53935] hover:bg-[#b71c1c] text-white font-bold px-12 py-4 rounded-full shadow-lg transition-all text-lg">
          <Link href="/contact">تواصل معنا الآن</Link>
        </Button>
      </section>
    </div>
  )
}


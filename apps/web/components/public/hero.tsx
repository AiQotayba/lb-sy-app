import { Button } from "@/components/ui/button"
import { Package, Phone } from "lucide-react"

export default function HeroSection() {
    return (
        <section className="relative min-h-screen bg-gradient-to-br from-slate-900 to-blue-900 text-white overflow-hidden">
            {/* Simple Background Elements */}
            <div className="absolute inset-0">
                <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-red-500/5 rounded-full blur-3xl"></div>
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-400/5 rounded-full blur-3xl"></div>
            </div>

            <div className="relative z-10 container mx-auto px-4 py-20 flex flex-col items-center justify-center min-h-screen">
                {/* Logo & Title */}
                <div className="text-center mb-16">
                    <div className="flex items-center justify-center gap-3 mb-4">

                        <h1 className="text-2xl md:text-3xl font-bold tracking-wide">AL-LOUZI & BARAKAT</h1>
                    </div>


                    <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
                        Discover our premium collection of organic foods, nuts, and specialty products
                    </p>
                </div>

                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
                    <Button
                        size="lg"
                        variant="outline"
                        className="border-2 border-white text-slate-700 hover:bg-white hover:text-slate-900 px-8 py-3 text-lg font-medium rounded-full transition-all duration-200"
                    >
                        تواصل معنا
                        <Phone className="w-5 h-5 mx-2" />
                    </Button>
                    <Button
                        size="lg"
                        className="bg-red-500 hover:bg-red-600 text-white px-8 py-3 text-lg font-medium rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
                    >
                        استعرض منتجاتنا
                        <Package className="w-5 h-5 mx-2" />
                    </Button>
                </div>
            </div>
        </section>
    )
}
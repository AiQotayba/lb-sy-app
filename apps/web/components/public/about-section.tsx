"use client"

import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Award, Clock, Shield } from "lucide-react"
import { memo, useMemo } from "react"

interface Feature {
    icon: React.ComponentType<{ className?: string }>
    title: string
    description: string
}

interface FeatureCardProps {
    feature: Feature
    index: number
}

const FeatureCard = memo<FeatureCardProps>(({ feature: { icon: Icon, title, description }, index }) => (
    <Card className="group flex items-start gap-4 p-4 hover:shadow-xl transition-all duration-300 transform hover:scale-105 border border-gray-100 bg-white">
        <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-r from-[#E53935] to-[#b71c1c] rounded-full flex items-center justify-center text-white group-hover:scale-110 transition-transform duration-300">
            <Icon className="w-6 h-6" aria-hidden="true" />
        </div>
        <CardContent className="p-0">
            <h3 className="font-bold text-lg text-black mb-1 group-hover:text-[#E53935] transition-colors duration-300">
                {title}
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed">
                {description}
            </p>
        </CardContent>
    </Card>
))

FeatureCard.displayName = "FeatureCard"

const AboutSection = memo(() => {
    const features = useMemo<Feature[]>(() => [
        {
            icon: Shield,
            title: "منتجات عالية الجودة",
            description: "نلتزم بأعلى معايير الجودة العالمية"
        },
        {
            icon: Clock,
            title: "خبرة واسعة",
            description: "أكثر من 10 سنوات في مجال الاستيراد"
        }
    ], [])

    return (
        <section
            className="relative py-20 overflow-hidden"
            aria-labelledby="about-heading"
        >
            {/* Background Pattern */}
            <div
                className="absolute inset-0 bg-gradient-to-br from-orange-50 via-white to-red-50 opacity-60"
                aria-hidden="true"
            />
            <div
                className="absolute inset-0 opacity-20"
                style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23E53935' fill-opacity='0.05'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
                }}
                aria-hidden="true"
            />

            <div className="container mx-auto px-4 max-w-7xl relative z-10">
                <div className="flex flex-col-reverse lg:flex-row items-center gap-12">
                    {/* Content Section */}

                    {/* Features Grid */}
                    <div
                        className="grid grid-cols-1 md:grid-cols-1 gap-6"
                        role="list"
                        aria-label="مميزات الشركة"
                    >
                        {features.map((feature, index) => (
                            <div key={index} role="listitem">
                                <FeatureCard feature={feature} index={index} />
                            </div>
                        ))}
                    </div>
                    <div className="flex-1 space-y-8 text-right animate-in slide-in-from-right-8 duration-1000 delay-300">
                        {/* Badge */}
                        <Badge
                            className="inline-flex items-center gap-2 bg-gradient-to-r from-[#E53935] to-[#b71c1c] text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg border-0"
                            variant="default"
                        >
                            <Award className="w-4 h-4" aria-hidden="true" />
                            <span>شركة رائدة في الاستيراد</span>
                        </Badge>

                        {/* Main Heading */}
                        <h2
                            id="about-heading"
                            className="text-4xl md:text-5xl font-extrabold text-black mb-6"
                            style={{ fontFamily: 'Tajawal, Cairo, sans-serif' }}
                        >
                            من نحن
                        </h2>

                        {/* Description */}
                        <p className="text-gray-700 text-lg md:text-xl leading-relaxed mb-8">
                            مجموعة اللوزي وبركات التجارية شركتنا رائدة في استيراد جميع المنتجات والمشروبات والبراندات الاوربية والعربية والأسيوية تأسست عام 2013 بهدف تقديم جميع منتجات عالية الجودة للمستهلك
                        </p>

                    </div>
                </div>
            </div>

            {/* Decorative Elements */}
            <div
                className="absolute top-20 left-10 w-20 h-20 bg-gradient-to-r from-[#E53935] to-[#b71c1c] rounded-full opacity-10 animate-pulse"
                aria-hidden="true"
            />
            <div
                className="absolute bottom-20 right-10 w-16 h-16 bg-gradient-to-r from-[#b71c1c] to-[#E53935] rounded-full opacity-10 animate-pulse"
                style={{ animationDelay: '1s' }}
                aria-hidden="true"
            />
        </section>
    )
})

AboutSection.displayName = "AboutSection"

export default AboutSection 
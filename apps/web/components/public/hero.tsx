"use client"

import { useLocale, useTranslations } from "next-intl"
import Image from "next/image"
import { useEffect, useState } from "react"

export default function HeroSection() {
    const [isVisible, setIsVisible] = useState(false)
    const locale = useLocale()
    const t = useTranslations('hero')

    useEffect(() => {
        setIsVisible(true)
    }, [])

    return (
        <section className="relative overflow-hidden min-h-screen lg:h-[150vh]">
            {/* Background Image */}
            <div className="absolute inset-0">
                <Image
                    src="/images/hero.png"
                    alt="Hero Background"
                    fill
                    className="object-cover object-center lg:h-[50px]"
                    priority
                />
                {/* Overlay for better text readability */}
                <div className="absolute inset-0 bg-black/20"></div>
            </div>

            <div className="container mx-auto px-4 py-10 lg:py-20 max-w-7xl relative z-10">
                {/* Centered Logo and Text Section */}
                <div className={`text-center transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'}`}>
                    {/* Main Logo */}
                    <div className="relative inline-block mb-8 lg:mb-12">
                        <div className="absolute inset-0 bg-gradient-to-r from-[#E53935] to-[#b71c1c] rounded-full blur-2xl opacity-20 animate-pulse"></div>
                        <div className="relative bg-white rounded-full p-2 lg:p-4 shadow-2xl border-4 border-red-500 transform hover:scale-105 transition-all duration-300 hover:rotate-3">
                            <Image
                                src="/images/al-louzi-barakat-logo.png"
                                alt="Al-Louzi & Barakat Logo"
                                width={200}
                                height={200}
                                className="rounded-full w-24 h-24 lg:w-32 lg:h-32"
                            />
                        </div>
                    </div>

                    {/* Arabic Text */}
                    <div className="text-center">
                        <div className="text-white text-3xl md:text-4xl lg:text-6xl font-bold mb-3 lg:mb-6 drop-shadow-lg" style={{ fontFamily: 'Tajawal, Cairo, sans-serif' }}>
                            {t('title')}
                        </div>
                        <div className="text-white text-xl md:text-2xl lg:text-4xl font-semibold drop-shadow-md">
                            {t('subtitle')}
                        </div>
                    </div>

                </div>
            </div>

        </section>
    )
}
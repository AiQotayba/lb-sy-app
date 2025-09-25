"use client"

import { Menu } from "lucide-react"
import { useLocale, useTranslations } from "next-intl"
import Image from "next/image"
import Link from "next/link"
import { useState } from "react"
import { LanguageSwitcher } from "../shared/language-switcher"
import { Button } from "../ui/button"

export function PublicHeader() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const t = useTranslations('navigation')
  const locale = useLocale()
  const navigation = [
    { name: t('home'), href: "/" },
    { name: t('products'), href: "/products" },
    { name: t('categories'), href: "/categories" },
    { name: t('contact'), href: "/contact" },
  ]

  return (
    <header className="bg-gradient-to-tr from-gray-100 to-gray-200 border-b-2 border-[#E53935] shadow-sm" dir={locale === 'ar' ? 'rtl' : 'ltr'} lang={locale}>
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="flex flex-row md:justify-between gap-4 items-center h-20">

          {/* Actions */}
          <div className="flex flex-row-reverse items-center space-x-reverse space-x-4 md:hidden">

            {/* Mobile menu button */}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              <Menu className="h-5 w-5 text-[#E53935]" />
            </Button>
          </div>
          {/* Logo */}
          <Link href="/" className="flex flex-row items-center space-x-reverse space-x-3">
            <Image
              src="/images/al-louzi-barakat-logo.png"
              alt="Al-Louzi & Barakat Logo"
              width={54}
              height={54}
              className="rounded-full border-4 border-[#E53935] shadow-lg bg-white"
            />
            <span className="flex flex-col items-start px-2">
              {locale === 'ar' ? (
                <span className="text-md md:text-2xl font-extrabold text-black font-sans leading-tight" style={{ fontFamily: 'Tajawal, Cairo, sans-serif' }}>اللوزي وبركات</span>
              ) : (
                <span className="text-xs md:text-sm font-bold text-[#E53935] tracking-widest mt-1">AL-LOUZI <br />And BARAKAT</span>
              )}
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex flex-row space-x-reverse space-x-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-black hover:text-[#E53935] font-bold transition-colors duration-200 px-3 py-1 rounded-full hover:bg-[#ffeaea]"
              >
                {item.name}
              </Link>
            ))}
          </nav>
          <div className="flex flex-row items-center space-x-reverse gap-4  ">
            <LanguageSwitcher />

            <Button asChild className="bg-[#E53935] hover:bg-[#b71c1c] text-white font-bold  hidden md:block  px-6 py-2 rounded-full shadow-md transition-all">
              <Link href="/login">{t('login')}</Link>
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 border-t">
            <nav className="flex flex-col space-y-2">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="text-black hover:text-[#E53935] font-bold py-2 transition-colors duration-200 px-3 rounded-full hover:bg-[#ffeaea] text-right"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}

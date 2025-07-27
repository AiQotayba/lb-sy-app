"use client"

import { Mail, MapPin, Phone } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export function PublicFooter() {
  return (
    <footer className="bg-gradient-to-tr from-gray-900 to-gray-800 text-white py-12 border-t-2 border-[#E53935]" dir="rtl" lang="ar">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex flex-row items-center space-x-reverse space-x-3 mb-4">
              <Image
                src="/images/al-louzi-barakat-logo.png"
                alt="Al-Louzi & Barakat Logo"
                width={40}
                height={40}
                className="rounded-full border-4 border-[#E53935] shadow-lg bg-white"
              />
              <span className="flex flex-col items-start">
                <span className="text-xl font-extrabold text-white font-sans leading-tight" style={{fontFamily: 'Tajawal, Cairo, sans-serif'}}>اللوزي وبركات</span>
                <span className="text-xs font-bold text-[#E53935] tracking-widest mt-1">AL-LOUZI & BARAKAT</span>
              </span>
            </div>
            <p className="text-gray-300 mb-4 text-right">
              مجموعة اللوزي وبركات التجارية: منتجات غذائية عالية الجودة ومتخصصون في المنتجات العضوية للشركات حول العالم.
            </p>
            <div className="flex flex-row space-x-reverse space-x-4">
              <a href="mailto:info@allouzibaraka.com" className="hover:text-[#E53935] transition-colors"><Mail className="h-5 w-5" /></a>
              <a href="tel:+905353722571" className="hover:text-[#E53935] transition-colors"><Phone className="h-5 w-5" /></a>
              <a href="#" className="hover:text-[#E53935] transition-colors"><MapPin className="h-5 w-5" /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-[#E53935]">روابط سريعة</h3>
            <ul className="space-y-2 text-right">
              <li>
                <Link href="/products" className="text-gray-300 hover:text-[#E53935] transition-colors">
                  المنتجات
                </Link>
              </li>
              <li>
                <Link href="/categories" className="text-gray-300 hover:text-[#E53935] transition-colors">
                  الفئات
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-300 hover:text-[#E53935] transition-colors">
                  تواصل معنا
                </Link>
              </li>
            </ul>
          </div>

          {/* Products */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-[#E53935]">منتجاتنا</h3>
            <ul className="space-y-2 text-right">
              <li className="text-gray-300">عسل عضوي</li>
              <li className="text-gray-300">تمور فاخرة</li>
              <li className="text-gray-300">مكسرات وبذور</li>
              <li className="text-gray-300">فواكه مجففة</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-[#E53935]">معلومات التواصل</h3>
            <div className="space-y-2 text-right">
              <div className="flex flex-row items-center space-x-reverse space-x-2 text-gray-300">
                <Mail className="h-4 w-4" />
                <span>info@allouzibaraka.com</span>
              </div>
              <div className="flex flex-row items-center space-x-reverse space-x-2 text-gray-300">
                <Phone className="h-4 w-4" />
                <span>صفوان اللوزي: +905353722571</span>
              </div>
              <div className="flex flex-row items-center space-x-reverse space-x-2 text-gray-300">
                <Phone className="h-4 w-4" />
                <span>محمد بركات: +963933643955</span>
              </div>
              <div className="flex flex-row items-center space-x-reverse space-x-2 text-gray-300">
                <MapPin className="h-4 w-4" />
                <span>سوريا - ادلب</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-[#E53935] mt-8 pt-8 text-center">
          <p className="text-gray-400">
            © 2024 مجموعة اللوزي وبركات التجارية. جميع الحقوق محفوظة.
          </p>
        </div>
      </div>
    </footer>
  )
}

"use client"

import { Award, Globe, Mail, MapPin, Package, Phone, Users } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export function PublicFooter() {
  return (
    <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white py-16 border-t-4 border-[#E53935] relative overflow-hidden" dir="rtl" lang="ar">
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 w-32 h-32 bg-gradient-to-r from-[#E53935] to-[#b71c1c] rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-24 h-24 bg-gradient-to-r from-[#b71c1c] to-[#E53935] rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 max-w-7xl relative">
        {/* Enhanced Company Info Section */}
        <div className="text-center mb-12">
          <div className="flex flex-col items-center mb-6">
            <div className="relative mb-4">
              <Image
                src="/images/al-louzi-barakat-logo.png"
                alt="Al-Louzi & Barakat Logo"
                width={80}
                height={80}
                className="rounded-full border-4 border-[#E53935] shadow-2xl bg-white p-2"
              />
              <div className="absolute -top-2 -right-2 w-6 h-6 bg-gradient-to-r from-[#E53935] to-[#b71c1c] rounded-full flex items-center justify-center">
                <Award className="h-3 w-3 text-white" />
              </div>
            </div>
            <div className="text-center">
              <h2 className="text-3xl font-bold text-white mb-2" style={{ fontFamily: 'Tajawal, Cairo, sans-serif' }}>
                اللوزي وبركات
              </h2>
              <p className="text-sm font-bold text-[#E53935] tracking-widest mb-3">
                AL-LOUZI & BARAKAT
              </p>
            </div>
          </div>

          <p className="text-gray-300 text-lg max-w-3xl mx-auto leading-relaxed">
            مجموعة اللوزي وبركات التجارية: متخصصون في المنتجات الغذائية عالية الجودة والمنتجات العضوية للشركات حول العالم. نقدم أفضل المنتجات العربية الأصيلة.
          </p>
        </div>

        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {/* Quick Links */}
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
            <h3 className="text-xl font-bold mb-6 text-[#E53935] flex items-center gap-2">
              <Package className="h-5 w-5" />
              روابط سريعة
            </h3>
            <ul className="space-y-3">
              <li>
                <Link href="/products" className="text-gray-300 hover:text-[#E53935] transition-all duration-300 flex items-center gap-2 group">
                  <div className="w-1 h-1 bg-[#E53935] rounded-full group-hover:scale-150 transition-transform duration-300"></div>
                  المنتجات
                </Link>
              </li>
              <li>
                <Link href="/categories" className="text-gray-300 hover:text-[#E53935] transition-all duration-300 flex items-center gap-2 group">
                  <div className="w-1 h-1 bg-[#E53935] rounded-full group-hover:scale-150 transition-transform duration-300"></div>
                  الفئات
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-300 hover:text-[#E53935] transition-all duration-300 flex items-center gap-2 group">
                  <div className="w-1 h-1 bg-[#E53935] rounded-full group-hover:scale-150 transition-transform duration-300"></div>
                  تواصل معنا
                </Link>
              </li>
            </ul>
          </div>


          {/* Contact Info */}
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
            <h3 className="text-xl font-bold mb-6 text-[#E53935] flex items-center gap-2">
              <Users className="h-5 w-5" />
              معلومات التواصل
            </h3>
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-gray-300 group">
                <div className="bg-gradient-to-r from-[#E53935]/20 to-[#b71c1c]/20 rounded-full p-2 group-hover:scale-110 transition-transform duration-300">
                  <Mail className="h-4 w-4 text-[#E53935]" />
                </div>
                <span className="text-sm">info@allouzibaraka.com</span>
              </div>
              <div className="flex items-center gap-3 text-gray-300 group">
                <div className="bg-gradient-to-r from-[#E53935]/20 to-[#b71c1c]/20 rounded-full p-2 group-hover:scale-110 transition-transform duration-300">
                  <Phone className="h-4 w-4 text-[#E53935]" />
                </div>
                <div className="text-sm">
                  <div>صفوان اللوزي</div>
                  <div className="text-[#E53935]">+905353722571</div>
                </div>
              </div>
              <div className="flex items-center gap-3 text-gray-300 group">
                <div className="bg-gradient-to-r from-[#E53935]/20 to-[#b71c1c]/20 rounded-full p-2 group-hover:scale-110 transition-transform duration-300">
                  <Phone className="h-4 w-4 text-[#E53935]" />
                </div>
                <div className="text-sm">
                  <div>محمد بركات</div>
                  <div className="text-[#E53935]">+963933643955</div>
                </div>
              </div>
              <div className="flex items-center gap-3 text-gray-300 group">
                <div className="bg-gradient-to-r from-[#E53935]/20 to-[#b71c1c]/20 rounded-full p-2 group-hover:scale-110 transition-transform duration-300">
                  <MapPin className="h-4 w-4 text-[#E53935]" />
                </div>
                <span className="text-sm">سوريا - ادلب</span>
              </div>
            </div>
          </div>

          {/* Social Links */}
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
            <h3 className="text-xl font-bold mb-6 text-[#E53935] flex items-center gap-2">
              <Globe className="h-5 w-5" />
              تواصل معنا
            </h3>
            <div className="space-y-4">
              <a
                href="mailto:info@allouzibaraka.com"
                className="flex items-center gap-3 text-gray-300 hover:text-[#E53935] transition-all duration-300 group"
              >
                <div className="bg-gradient-to-r from-[#E53935]/20 to-[#b71c1c]/20 rounded-full p-2 group-hover:scale-110 transition-transform duration-300">
                  <Mail className="h-4 w-4" />
                </div>
                <span className="text-sm">إرسال بريد إلكتروني</span>
              </a>
              <a
                href="tel:+905353722571"
                className="flex items-center gap-3 text-gray-300 hover:text-[#E53935] transition-all duration-300 group"
              >
                <div className="bg-gradient-to-r from-[#E53935]/20 to-[#b71c1c]/20 rounded-full p-2 group-hover:scale-110 transition-transform duration-300">
                  <Phone className="h-4 w-4" />
                </div>
                <span className="text-sm">اتصل بنا الآن</span>
              </a>
              <a
                href="#"
                className="flex items-center gap-3 text-gray-300 hover:text-[#E53935] transition-all duration-300 group"
              >
                <div className="bg-gradient-to-r from-[#E53935]/20 to-[#b71c1c]/20 rounded-full p-2 group-hover:scale-110 transition-transform duration-300">
                  <MapPin className="h-4 w-4" />
                </div>
                <span className="text-sm">موقعنا</span>
              </a>
            </div>
          </div>
        </div>

        {/* Enhanced Copyright Section */}
        <div className="border-t border-[#E53935]/30 pt-8 text-center">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-gray-400 text-sm">
              © 2024 مجموعة اللوزي وبركات التجارية. جميع الحقوق محفوظة.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}

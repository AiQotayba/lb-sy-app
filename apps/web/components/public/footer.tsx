"use client"

import Link from "next/link"
import { Mail, Phone, MapPin } from "lucide-react"
import Image from "next/image"

export function PublicFooter() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Image
                src="/images/al-louzi-barakat-logo.png"
                alt="Al-Louzi & Barakat Logo"
                width={32}
                height={32}
                className="rounded-full"
              />
              <span className="text-xl font-bold">Al-Louzi & Barakat</span>
            </div>
            <p className="text-gray-400 mb-4">
              مجموعة اللوزي وبركات التجارية: منتجات غذائية عالية الجودة ومتخصصون في المنتجات العضوية للشركات حول العالم.
            </p>
            <div className="flex space-x-4">
              <Mail className="h-5 w-5 text-gray-400" />
              <Phone className="h-5 w-5 text-gray-400" />
              <MapPin className="h-5 w-5 text-gray-400" />
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/products" className="text-gray-400 hover:text-white transition-colors">
                  Products
                </Link>
              </li>
              <li>
                <Link href="/categories" className="text-gray-400 hover:text-white transition-colors">
                  Categories
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-400 hover:text-white transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Products */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Our Products</h3>
            <ul className="space-y-2">
              <li className="text-gray-400">Organic Honey</li>
              <li className="text-gray-400">Premium Dates</li>
              <li className="text-gray-400">Nuts & Seeds</li>
              <li className="text-gray-400">Dried Fruits</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Info</h3>
            <div className="space-y-2">
              <div className="flex items-center space-x-2 text-gray-400">
                <Mail className="h-4 w-4" />
                <span>info@allouzibaraka.com</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-400">
                <Phone className="h-4 w-4" />
                <span>صفوان اللوزي: +905353722571</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-400">
                <Phone className="h-4 w-4" />
                <span>محمد بركات: +963933643955</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-400">
                <MapPin className="h-4 w-4" />
                <span>New York, NY 10001</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400">
            © 2024 Al-Louzi & Barakat Trading Group. All rights reserved. | Built with Next.js and TypeScript
          </p>
        </div>
      </div>
    </footer>
  )
}

import { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://lb-sy.com'
  
  return {
    name: 'مجموعة اللوزي وبركات التجارية',
    short_name: 'اللوزي وبركات',
    description: 'شركة رائدة في تجارة وتوزيع المنتجات الغذائية في سوريا والمنطقة',
    start_url: '/',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#E53935',
    orientation: 'portrait-primary',
    scope: '/',
    lang: 'ar',
    dir: 'rtl',
    categories: ['business', 'food', 'shopping'],
    icons: [
      {
        src: '/images/al-louzi-barakat-logo.png',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'maskable',
      },
      {
        src: '/images/al-louzi-barakat-logo.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'maskable',
      },
      {
        src: '/images/al-louzi-barakat-logo.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/images/al-louzi-barakat-logo.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
    screenshots: [
      {
        src: '/images/hero.png',
        sizes: '1280x720',
        type: 'image/png',
        form_factor: 'wide',
        label: 'الصفحة الرئيسية - مجموعة اللوزي وبركات التجارية',
      },
      {
        src: '/images/hero.png',
        sizes: '750x1334',
        type: 'image/png',
        form_factor: 'narrow',
        label: 'الصفحة الرئيسية - مجموعة اللوزي وبركات التجارية',
      },
    ],
    shortcuts: [
      {
        name: 'المنتجات',
        short_name: 'المنتجات',
        description: 'تصفح منتجاتنا الغذائية',
        url: '/products',
        icons: [
          {
            src: '/images/al-louzi-barakat-logo.png',
            sizes: '96x96',
          },
        ],
      },
      {
        name: 'اتصل بنا',
        short_name: 'اتصل بنا',
        description: 'تواصل معنا للاستفسارات والطلبات',
        url: '/contact',
        icons: [
          {
            src: '/images/al-louzi-barakat-logo.png',
            sizes: '96x96',
          },
        ],
      },
    ],
  }
}

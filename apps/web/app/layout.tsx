import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { Providers } from "./providers"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Admin Dashboard",
  description: "Admin dashboard for managing products and categories",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar">
      <head>
        <link rel="favicon" href="/favicon.ico" />
        <meta name="google-site-verification" content="TjSeP_YBLj77NCr9RioWVMKN9_d96q8M3djKoFHMSLw" />
      </head>
      <body className={inter.className} dir="rtl">
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}

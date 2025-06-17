/** @type {import('next').NextConfig} */
const nextConfig = { 
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    domains: ["localhost", "example.com"],
    unoptimized: true,
  },
  // i18n: {
  //   locales: ["en", "ar"],
  //   defaultLocale: "en",
  // },
}

module.exports = nextConfig

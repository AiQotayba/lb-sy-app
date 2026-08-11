import createNextIntlPlugin from 'next-intl/plugin';
import path from 'path';
import { fileURLToPath } from 'url';

// ES Module replacement for __dirname
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// إعداد i18n
const nextIntlConfig = {
  locales: ['en', 'ar'], // عدّل حسب ملفاتك
  defaultLocale: 'en',
};
const withNextIntl = createNextIntlPlugin('./i18n/request.ts');

// إعداد Next.js
/** @type {import('next').NextConfig} */
const baseConfig = {
  eslint: { ignoreDuringBuilds: true },
  typescript: { ignoreBuildErrors: true },
  images: { domains: ['localhost', 'example.com'], unoptimized: true },
  outputFileTracingRoot: __dirname,
  async rewrites() {
    const backendOrigin = process.env.BACKEND_API_ORIGIN || 'http://127.0.0.1:4000';

    return [
      {
        source: '/api/:path*',
        destination: `${backendOrigin}/api/:path*`,
      },
    ];
  },
};

// ⚡ دمج next-intl فقط بدون Sentry
export default withNextIntl(baseConfig);

/*
إذا أردت تفعيل Sentry لاحقًا، أزل التعليقات واستخدم الكود التالي:

import { withSentryConfig } from '@sentry/nextjs';

const sentryWebpackOptions = {
  org: 'mohammad-h0',
  project: 'lb-sy',
  silent: !process.env.CI,
  widenClientFileUpload: false,
  tunnelRoute: '/monitoring',
  webpack: {
    treeshake: { removeDebugLogging: true },
    automaticVercelMonitors: true,
  },
};

export default withSentryConfig(withNextIntl(baseConfig), sentryWebpackOptions);
*/

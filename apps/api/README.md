# Professional Backend API

## 🚀 مشروع API احترافي بـ MongoDB و TypeScript

هذا المشروع عبارة عن API احترافي مبني باستخدام Express و TypeScript و MongoDB مع دعم ثنائي اللغة (العربية/الإنجليزية).

## 🛠️ التقنيات المستخدمة

- **Core**: Express, TypeScript, MongoDB (Mongoose)
- **Authentication**: JWT, bcrypt, express-jwt
- **File Handling**: Multer, Sharp
- **Validation**: Zod, express-validator
- **Build System**: Turborepo
- **Deployment**: PM2, Nginx
- **Monitoring**: Sentry

## 📋 المميزات

- ✅ دعم ثنائي اللغة (العربية/الإنجليزية)
- ✅ نظام مصادقة متكامل مع JWT
- ✅ إدارة المنتجات والفئات
- ✅ نظام رفع الملفات مع معالجة الصور
- ✅ نظام نماذج الاتصال مع GDPR
- ✅ إدارة المستخدمين مع الصلاحيات
- ✅ تحسين الأداء مع Turborepo
- ✅ توثيق API كامل

## 🆕 المميزات المحسنة

### التحقق من صحة الروابط (Slug Validation)
- **تنسيق صارم**: الروابط يمكن أن تحتوي فقط على أحرف صغيرة وأرقام وشرطات
- **نمط التحقق**: `/^[a-z0-9-]+$/`
- **أمثلة**:
  - ✅ صحيح: `organic-products`, `dried-fruits-123`, `honey-products`
  - ❌ خطأ: `Organic-Products`, `my category`, `my_category`, `my@category`

### نظام رفع الصور المحسن
- **رفع صورة واحدة**: `/api/admin/upload/image`
- **رفع صور متعددة**: `/api/admin/upload/images` (حتى 10 صور)
- **معالجة الصور**: تحجيم وتحسين تلقائي باستخدام Sharp
- **تنسيق الاستجابة المحسن**: استجابة مفصلة مع البيانات الوصفية
- **إدارة الملفات**: نقاط نهاية للحذف والحصول على المعلومات

#### تنسيق الاستجابة المحسن
```json
{
  "success": true,
  "data": {
    "url": "http://localhost:4000/uploads/images/1703123456789-abc123def.jpg",
    "filename": "1703123456789-abc123def.jpg",
    "size": 245760,
    "originalName": "product-image.jpg",
    "mimeType": "image/jpeg",
    "dimensions": {
      "width": 1200,
      "height": 800
    },
    "uploadedAt": "2024-01-15T10:30:45.123Z"
  },
  "message": "Image uploaded successfully"
}
```
- Node.js v18+
- MongoDB
- npm أو yarn

### التثبيت

\`\`\`bash
# استنساخ المشروع
git clone https://github.com/yourusername/professional-backend-api.git
cd professional-backend-api

# تثبيت الاعتماديات
npm install

# نسخ ملف البيئة
cp .env.example .env

# تعديل ملف البيئة بإعداداتك
nano .env

# تهيئة قاعدة البيانات
npm run seed

# تشغيل المشروع في وضع التطوير
npm run dev
\`\`\`

### الأوامر المتاحة

\`\`\`bash
npm run dev       # تشغيل المشروع في وضع التطوير
npm run build     # بناء المشروع للإنتاج
npm run start     # تشغيل المشروع في وضع الإنتاج
npm run test      # تشغيل الاختبارات
npm run lint      # فحص الكود
npm run seed      # تهيئة قاعدة البيانات
npm run clean     # تنظيف ملفات البناء
\`\`\`

## 📁 هيكل المشروع

\`\`\`
src/
├── config/                  # ملفات الإعدادات
│   ├── db.ts                # اتصال MongoDB
│   ├── multer.ts            # إعدادات رفع الملفات
│   └── jwt.ts               # إعدادات JWT
├── models/                  # نماذج Mongoose
│   ├── User.model.ts        # نموذج المستخدمين
│   ├── Category.model.ts    # نموذج الفئات
│   ├── Product.model.ts     # نموذج المنتجات
│   └── Contact.model.ts     # نموذج الاتصالات
├── controllers/             # المتحكمات
│   ├── auth.controller.ts   # متحكم المصادقة
│   ├── product.controller.ts # متحكم المنتجات
│   ├── category.controller.ts # متحكم الفئات
│   ├── contact.controller.ts # متحكم الاتصالات
│   ├── user.controller.ts   # متحكم المستخدمين
│   └── upload.controller.ts # متحكم رفع الملفات
├── routes/
│   ├── admin.routes.ts      # مسارات لوحة التحكم
│   └── public.routes.ts     # مسارات الواجهة العامة
├── middlewares/
│   ├── auth.middleware.ts   # وسيط المصادقة
│   ├── lang.middleware.ts   # وسيط اللغة
│   ├── error.middleware.ts  # وسيط الأخطاء
│   ├── validation.middleware.ts # وسيط التحقق
│   └── rateLimiter.middleware.ts # وسيط تحديد الطلبات
├── types/                   # أنواع TypeScript
├── utils/                   # أدوات مساعدة
├── scripts/                 # سكريبتات
├── app.ts                   # تطبيق Express
└── server.ts                # نقطة الدخول للخادم
\`\`\`

## 📝 التوثيق

يمكنك العثور على توثيق API كامل في ملف `API_DOCUMENTATION.md`.

لاختبار الـ API، استخدم ملف `api.http` مع إضافة REST Client في VS Code.

## 🔧 الإعدادات

قم بتعديل ملف `.env` لتكوين المشروع:

\`\`\`env
NODE_ENV=development
PORT=3000
MONGODB_URI=mongodb://localhost:27017/professional_backend
JWT_SECRET=your-super-secret-jwt-key-here
JWT_REFRESH_SECRET=your-super-secret-refresh-key-here
JWT_EXPIRES_IN=15m
JWT_REFRESH_EXPIRES_IN=7d
BCRYPT_ROUNDS=12
MAX_FILE_SIZE=3145728
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
ALLOWED_ORIGINS=http://localhost:3000
BASE_URL=http://localhost:3000
LOG_LEVEL=info
SENTRY_DSN=your-sentry-dsn-here
API_VERSION=1.0.0
\`\`\`

## 🚀 النشر

### باستخدام PM2

\`\`\`bash
# تثبيت PM2
npm install -g pm2

# بناء المشروع
npm run build

# تشغيل المشروع باستخدام PM2
pm2 start ecosystem.config.js
\`\`\`

### باستخدام Docker

\`\`\`bash
# بناء صورة Docker
docker build -t professional-backend-api .

# تشغيل الحاوية
docker run -p 3000:3000 -d professional-backend-api
\`\`\`

## 📄 الترخيص

هذا المشروع مرخص تحت [MIT License](LICENSE).

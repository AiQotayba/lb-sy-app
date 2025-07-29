# Database Seeders

هذا المجلد يحتوي على ملفات seeder لملء قاعدة البيانات بالبيانات الأولية.

## الملفات المتاحة

### 1. `seed.ts` - Seeder الأساسي
- إنشاء مستخدم admin افتراضي
- إنشاء فئات ومنتجات أساسية
- مناسب للبداية السريعة

### 2. `category-seeder.ts` - Seeder الفئات فقط
- إنشاء فئات مفصلة ومناسبة للشركة
- 8 فئات رئيسية مع صور ووصف
- دعم اللغة العربية والإنجليزية

### 3. `comprehensive-seeder.ts` - Seeder شامل
- إنشاء فئات ومنتجات مفصلة
- بيانات واقعية ومناسبة للشركة
- إحصائيات مفصلة عن العملية

## الفئات المتاحة

1. **العسل العضوي** (Organic Honey)
2. **التمور الفاخرة** (Premium Dates)
3. **المكسرات والبذور** (Nuts and Seeds)
4. **الفواكه المجففة** (Dried Fruits)
5. **التوابل العربية** (Arabic Spices)
6. **الشاي العشبي** (Herbal Teas)
7. **زيت الزيتون** (Olive Oil)
8. **الحلويات التقليدية** (Traditional Sweets)

## المنتجات المتاحة

### العسل العضوي
- عسل الغابة البري (Wild Forest Honey)
- عسل السدر الفاخر (Sidr Honey Premium)

### التمور الفاخرة
- تمور المجهول (Medjool Dates)
- تمور الدهلون (Deglet Noor Dates)

### المكسرات والبذور
- لوز فاخر (Premium Almonds)
- فستق فاخر (Pistachios Premium)

### التوابل العربية
- زعفران فاخر (Premium Saffron)
- هيل أخضر (Cardamom Green)

## كيفية الاستخدام

### تشغيل Seeder الأساسي
```bash
npm run seed:api
```

### تشغيل Seeder الفئات فقط
```bash
npm run seed:categories
```

### تشغيل Seeder الشامل
```bash
npm run seed:comprehensive
```

### مسح جميع البيانات (استخدم بحذر)
```bash
npm run seed:clear
```

## المميزات

### ✅ **بيانات واقعية**
- فئات ومنتجات مناسبة للشركة
- صور عالية الجودة من Unsplash
- أوصاف مفصلة باللغتين

### ✅ **دعم متعدد اللغات**
- أسماء ووصف بالعربية والإنجليزية
- تنسيق مناسب للغة العربية

### ✅ **شهادات معتمدة**
- شهادات HALAL
- شهادات ISO
- شهادات Organic

### ✅ **إحصائيات مفصلة**
- عدد الفئات والمنتجات
- المنتجات المميزة
- تقرير مفصل عن العملية

### ✅ **أمان البيانات**
- فحص البيانات الموجودة قبل الإضافة
- عدم تكرار البيانات
- رسائل واضحة عن العملية

### ✅ **إصلاحات حديثة**
- تحديث validation rules للصور
- دعم query parameters في URLs
- إصلاح مسارات الاستيراد

## بيانات المستخدم الافتراضي

- **Username**: admin
- **Password**: admin123
- **Role**: admin

## ملاحظات مهمة

1. **تأكد من تشغيل قاعدة البيانات** قبل تشغيل الـ seeders
2. **تحقق من متغيرات البيئة** في ملف `.env`
3. **استخدم `seed:clear` بحذر** - سيحذف جميع البيانات
4. **الـ seeders آمنة** - لن تكرر البيانات الموجودة

## الإصلاحات الحديثة

### ✅ **إصلاح مسارات الاستيراد**
- إضافة `tsconfig-paths/register` لجميع scripts
- حل مشكلة `@/` paths

### ✅ **إصلاح validation الصور**
- تحديث validation rules لتسمح بـ query parameters
- دعم URLs مع parameters مثل `?w=400&h=300`

### ✅ **تحسين URLs الصور**
- إزالة query parameters من URLs في الـ seeders
- استخدام URLs نظيفة بدون parameters

## تخصيص البيانات

يمكنك تعديل البيانات في الملفات:
- `categoriesData` - لتغيير الفئات
- `productsData` - لتغيير المنتجات
- إضافة فئات ومنتجات جديدة حسب الحاجة

## استكشاف الأخطاء

### مشكلة: "Cannot find module '@/config/db'"
**الحل**: تأكد من تشغيل الأمر مع `tsconfig-paths/register`:
```bash
npm run seed:comprehensive
```

### مشكلة: "Image validation failed"
**الحل**: تم إصلاح validation rules لتسمح بـ query parameters

### مشكلة: "Database connection failed"
**الحل**: تأكد من تشغيل MongoDB وتحقق من متغيرات البيئة

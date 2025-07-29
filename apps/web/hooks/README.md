# Hooks

هذا المجلد يحتوي على جميع الـ hooks المخصصة للمشروع.

## usePublicData

Hook مخصص لجلب البيانات العامة للصفحة الرئيسية باستخدام React Query.

### الاستخدام

```typescript
import { usePublicData } from '@/hooks/usePublicData'

function MyComponent() {
  const {
    products,
    categories,
    productsLoading,
    categoriesLoading,
    productsError,
    categoriesError,
    isLoading,
    refetchAll
  } = usePublicData()

  return (
    <div>
      {isLoading ? (
        <div>جاري التحميل...</div>
      ) : (
        <div>
          {/* عرض البيانات */}
        </div>
      )}
    </div>
  )
}
```

### القيم المُرجعة

- `products`: مصفوفة المنتجات المميزة
- `categories`: مصفوفة الفئات
- `productsLoading`: حالة تحميل المنتجات
- `categoriesLoading`: حالة تحميل الفئات
- `productsError`: خطأ في تحميل المنتجات
- `categoriesError`: خطأ في تحميل الفئات
- `isLoading`: حالة التحميل العامة
- `refetchProducts`: إعادة تحميل المنتجات
- `refetchCategories`: إعادة تحميل الفئات
- `refetchAll`: إعادة تحميل جميع البيانات

### المميزات

- ✅ إدارة الحالة تلقائياً
- ✅ التخزين المؤقت للبيانات
- ✅ إعادة المحاولة التلقائية
- ✅ إدارة الأخطاء
- ✅ تحسين الأداء

## useApi

Hook مخصص للتعامل مع API مع دعم التوثيق.

### الاستخدام

```typescript
import useApi from '@/hooks/useApi'

function MyComponent() {
  const api = useApi()

  const handleSubmit = async () => {
    const response = await api.post('/endpoint', data)
    // معالجة الاستجابة
  }

  return (
    <button onClick={handleSubmit}>
      إرسال البيانات
    </button>
  )
}
```

### الطرق المتاحة

- `api.get(endpoint, options)`: طلب GET
- `api.post(endpoint, data, options)`: طلب POST
- `api.put(endpoint, data, options)`: طلب PUT
- `api.delete(endpoint, options)`: طلب DELETE

### المميزات

- ✅ دعم التوثيق التلقائي
- ✅ إدارة الأخطاء
- ✅ دعم اللغة العربية
- ✅ إشعارات تلقائية للأخطاء

"use client"

import { useAuth } from "@/components/providers/auth-provider";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import useApi from "@/hooks/useApi";
import { useQuery } from '@tanstack/react-query';
import { FolderOpen, MessageSquare, Package, Users } from "lucide-react";

export default function DashboardPage() {
  const { user } = useAuth()
  const api = useApi()
  const { data: userStats } = useQuery({
    queryKey: ['userStats'],
    queryFn: () => api.get('/admin/users/stats'),
  });
  const { data: categoryStats } = useQuery({
    queryKey: ['categoryStats'],
    queryFn: () => api.get('/admin/categories/stats'),
  });
  const { data: contactStats } = useQuery({
    queryKey: ['contactStats'],
    queryFn: () => api.get('/admin/contacts/stats'),
  });

  const stats = [
    {
      title: "المنتجات",
      value: categoryStats?.data?.totalProducts ?? "-",
      description: "إجمالي المنتجات في الكتالوج",
      icon: Package,
      color: "text-blue-600",
    },
    {
      title: "الفئات",
      value: categoryStats?.data?.totalCategories ?? "-",
      description: "فئات المنتجات",
      icon: FolderOpen,
      color: "text-green-600",
    },
    {
      title: "جهات الاتصال",
      value: contactStats?.data?.totalContacts ?? "-",
      description: "إرسالات التواصل الجديدة",
      icon: MessageSquare,
      color: "text-orange-600",
    },
    {
      title: "المستخدمون",
      value: userStats?.data?.totalUsers ?? "-",
      description: "مستخدمو النظام",
      icon: Users,
      color: "text-purple-600",
    },
  ]

  return (
    <div className="space-y-6" dir="rtl" lang="ar">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">لوحة التحكم</h1>
        <p className="mt-2 text-gray-600">مرحباً بك في لوحة تحكم المدير، {user?.username}</p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <Card key={stat.title}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                <Icon className={`h-4 w-4 ${stat.color}`} />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <p className="text-xs text-muted-foreground">{stat.description}</p>
              </CardContent>
            </Card>
          )
        })}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>النشاطات الأخيرة</CardTitle>
            <CardDescription>أحدث الإجراءات في النظام</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center space-x-4 flex-row-reverse">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <div className="flex-1">
                  <p className="text-sm font-medium">تمت إضافة منتج جديد</p>
                  <p className="text-xs text-gray-500">منذ ساعتين</p>
                </div>
              </div>
              <div className="flex items-center space-x-4 flex-row-reverse">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <div className="flex-1">
                  <p className="text-sm font-medium">تم إرسال نموذج التواصل</p>
                  <p className="text-xs text-gray-500">منذ 4 ساعات</p>
                </div>
              </div>
              <div className="flex items-center space-x-4 flex-row-reverse">
                <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                <div className="flex-1">
                  <p className="text-sm font-medium">تم تحديث الفئة</p>
                  <p className="text-xs text-gray-500">منذ يوم</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>إجراءات سريعة</CardTitle>
            <CardDescription>مهام واختصارات شائعة</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <button className="w-full text-right p-3 rounded-lg border hover:bg-gray-50 transition-colors">
                <div className="font-medium">إضافة منتج جديد</div>
                <div className="text-sm text-gray-500">إنشاء منتج جديد</div>
              </button>
              <button className="w-full text-right p-3 rounded-lg border hover:bg-gray-50 transition-colors">
                <div className="font-medium">إدارة الفئات</div>
                <div className="text-sm text-gray-500">تنظيم فئات المنتجات</div>
              </button>
              <button className="w-full text-right p-3 rounded-lg border hover:bg-gray-50 transition-colors">
                <div className="font-medium">عرض الرسائل</div>
                <div className="text-sm text-gray-500">عرض إرسالات التواصل</div>
              </button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

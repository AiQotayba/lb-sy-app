"use client"

import { ImageUpload } from "@/components/shared/image-upload"
import { RichTextEditor } from "@/components/shared/rich-text-editor"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Skeleton } from "@/components/ui/skeleton"
import { productSchema } from "@/lib/schemas"
import { zodResolver } from "@hookform/resolvers/zod"
import { Loader2, Save } from "lucide-react"
import { useEffect } from "react"
import { Controller, useForm } from "react-hook-form"
import { Switch } from "../ui/switch"

type ProductFormValues = any

interface Category {
    id: string
    name: {
        en: string
        ar: string
    }
}

interface ProductFormProps {
    initialData?: ProductFormValues
    categories: Category[]
    isLoadingCategories: boolean
    onSubmit: (data: ProductFormValues) => Promise<void>
    submitButtonText: string
    loadingButtonText: string
}

export function ProductForm({
    initialData,
    categories,
    isLoadingCategories,
    onSubmit,
    submitButtonText,
    loadingButtonText,
}: ProductFormProps) {
    const {
        register,
        handleSubmit,
        setValue,
        watch,
        control,
        reset,
        formState: { errors, isSubmitting },
    }: any = useForm<ProductFormValues>({
        resolver: zodResolver(productSchema),
        defaultValues: {
            name: { en: initialData?.name?.en || "", ar: initialData?.name?.ar || "" },
            description: { en: initialData?.description?.en || "", ar: initialData?.description?.ar || "" },
            category: initialData?.category || "",
            images: [],
            price: 0,
        },
    })

    // تحميل initialData عند تغييرها
    useEffect(() => {
        if (initialData) {
            reset(initialData)
        }
    }, [initialData, reset])

    const images = watch("images")
    const category = watch("category")

    const handleImageAdd = (newImage: string) => {
        setValue("images", [...images, newImage], { shouldValidate: true })
    }

    const handleImageRemove = (index: number) => {
        setValue(
            "images",
            images.filter((_: any, i: any) => i !== index),
            { shouldValidate: true },
        )
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle>معلومات المنتج</CardTitle>
                <CardDescription>أدخل التفاصيل الأساسية للمنتج الخاص بك</CardDescription>
            </CardHeader>
            <CardContent>
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="name.en">اسم المنتج (بالإنجليزية) *</Label>
                            <Input id="name.en" {...register("name.en")} placeholder="e.g., Organic Honey" />
                            {errors.name?.en && <p className="text-red-500 text-sm">{errors.name.en.message}</p>}
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="name.ar">اسم المنتج (بالعربية) *</Label>
                            <Input id="name.ar" {...register("name.ar")} dir="rtl" placeholder="مثال: عسل عضوي" />
                            {errors.name?.ar && <p className="text-red-500 text-sm">{errors.name.ar.message}</p>}
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="description.en">الوصف (بالإنجليزية)  </Label>
                            <Controller
                                name="description.en"
                                control={control}
                                render={({ field }) => (
                                    <RichTextEditor
                                        value={field.value || ""}
                                        onChange={field.onChange}
                                        placeholder="Detailed description of the product..."
                                    />
                                )}
                            />
                            {errors.description?.en && <p className="text-red-500 text-sm">{errors.description.en.message}</p>}
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="description.ar">الوصف (بالعربية)  </Label>
                            <Controller
                                name="description.ar"
                                control={control}
                                render={({ field }) => (
                                    <RichTextEditor
                                        value={field.value || ""}
                                        onChange={field.onChange}
                                        placeholder="وصف تفصيلي للمنتج..."
                                    />
                                )}
                            />
                            {errors.description?.ar && <p className="text-red-500 text-sm">{errors.description.ar.message}</p>}
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="category">الفئة *</Label>
                            {isLoadingCategories ? (
                                <Skeleton className="h-10 w-full" />
                            ) : (
                                <Select
                                    value={category}
                                    onValueChange={(value) => setValue("category", value, { shouldValidate: true })}
                                    dir="rtl"
                                >
                                    <SelectTrigger id="category">
                                        <SelectValue placeholder="اختر فئة" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {categories?.map((category) => (
                                            <SelectItem key={category.id} value={category.id}>
                                                {category.name.ar}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            )}
                            {errors.category && <p className="text-red-500 text-sm">{errors.category.message}</p>}
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="price">السعر  </Label>
                            <Input
                                id="price"
                                type="number"
                                {...register("price")}
                                placeholder="مثال: 19.99"
                            />
                            {errors.price && <p className="text-red-500 text-sm">{errors.price.message}</p>}
                        </div>

                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2 flex flex-col gap-2">
                            <Label htmlFor="viewHome">عرض المنتج في الصفحة الرئيسية</Label>
                            <Switch id="viewHome" checked={watch("viewHome")} onCheckedChange={(checked) => setValue("viewHome", checked)} />
                            {errors.viewHome && <p className="text-red-500 text-sm">{errors.viewHome.message}</p>}
                        </div>
                    </div>
                    <div className="space-y-2">
                        <Label>صور المنتج</Label>
                        <ImageUpload
                            images={images}
                            onImageAdd={handleImageAdd}
                            onImageRemove={handleImageRemove}
                            maxImages={10}
                            maxSizeMB={15}
                            aspectRatio="square"
                        />
                        {errors.images && <p className="text-red-500 text-sm">{errors.images.message}</p>}
                    </div>

                    <Button type="submit" className="w-full" disabled={isSubmitting}>
                        {isSubmitting ? (
                            <>
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                {loadingButtonText}
                            </>
                        ) : (
                            <>
                                <Save className="mr-2 h-4 w-4" />
                                {submitButtonText}
                            </>
                        )}
                    </Button>
                </form>
            </CardContent>
        </Card>
    )
}
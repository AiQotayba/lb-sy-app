import { ImageUpload } from "@/components/shared/image-upload";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { categorySchema } from "@/lib/schemas";
import { zodResolver } from "@hookform/resolvers/zod";
import { Save } from "lucide-react";
import { useForm } from "react-hook-form";
import type { z } from "zod";

type CategoryFormValues = z.infer<typeof categorySchema>

interface CategoryFormProps {
    initialData?: CategoryFormValues;
    onSubmit: (data: CategoryFormValues) => Promise<void>;
    isSubmitting?: boolean;
    submitText?: string;
}

export function CategoryForm({
    initialData,
    onSubmit,
    isSubmitting = false,
    submitText = "حفظ الفئة"
}: CategoryFormProps) {
    const {
        register,
        handleSubmit,
        setValue,
        watch,
        formState: { errors },
    } = useForm<CategoryFormValues>({
        resolver: zodResolver(categorySchema),
        defaultValues: {
            name: initialData?.name || {
                en: "",
                ar: "",
            },
            slug: initialData?.slug || "",
            image: initialData?.image || null,
        },
    })

    const image = watch("image")

    const handleImageAdd = (newImage: string) => {
        setValue("image", newImage, { shouldValidate: true })
    }

    const handleImageRemove = () => {
        setValue("image", null, { shouldValidate: true })
    }

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label htmlFor="name.en">اسم الفئة (بالإنجليزية) *</Label>
                    <Input id="name.en" {...register("name.en")} placeholder="e.g., Honey Products" />
                    {errors.name?.en && <p className="text-red-500 text-sm">{errors.name.en.message}</p>}
                </div>
                <div className="space-y-2">
                    <Label htmlFor="name.ar">اسم الفئة (بالعربية) *</Label>
                    <Input id="name.ar" {...register("name.ar")} dir="rtl" placeholder="مثال: منتجات العسل" />
                    {errors.name?.ar && <p className="text-red-500 text-sm">{errors.name.ar.message}</p>}
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label htmlFor="slug">الرابط (بالإنجليزية) *</Label>
                    <Input id="slug" {...register("slug")} placeholder="e.g., honey-products" />
                    {errors.slug && <p className="text-red-500 text-sm">{errors.slug.message}</p>}
                </div>
            </div>

            <div className="space-y-2">
                <Label>صورة الفئة</Label>
                <ImageUpload
                    images={image ? [image] : []}
                    onImageAdd={handleImageAdd}
                    onImageRemove={handleImageRemove}
                    maxImages={1}
                    maxSizeMB={15}
                    aspectRatio="video"
                />
                {errors.image && <p className="text-red-500 text-sm">{errors.image.message}</p>}
                <p className="text-sm text-muted-foreground">الحجم الموصى به: 600x400 بكسل</p>
            </div>

            <Button type="submit" className="w-full" disabled={isSubmitting}>
                {isSubmitting ? (
                    <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                        جاري الحفظ...
                    </>
                ) : (
                    <>
                        <Save className="mr-2 h-4 w-4" />
                        {submitText}
                    </>
                )}
            </Button>
        </form>
    )
}
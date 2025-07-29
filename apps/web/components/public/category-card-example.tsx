import CategoryCard from "./category-card"
import { Category } from "./types"

// مثال على كيفية استخدام CategoryCard في أماكن مختلفة

export default function CategoryCardExamples() {
    // بيانات وهمية للفئات
    const sampleCategories: Category[] = [
        {
            id: "1",
            name: "العسل العضوي",
            slug: "organic-honey",
            image: "https://images.unsplash.com/photo-1587049352846-4a222e784d38",
            productCount: 12
        },
        {
            id: "2",
            name: "التمور الفاخرة",
            slug: "premium-dates",
            image: "https://images.unsplash.com/photo-1601493700631-2aa8eb2d2ce8",
            productCount: 8
        }
    ]

    return (
        <div className="space-y-12 p-8">
            {/* مثال 1: الكارد الكامل */}
            <div>
                <h3 className="text-2xl font-bold mb-6">مثال 1: الكارد الكامل</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {sampleCategories.map(cat => (
                        <CategoryCard
                            key={cat.id}
                            category={cat}
                            showBadge={true}
                            showArrow={true}
                            showProductCount={true}
                        />
                    ))}
                </div>
            </div>

            {/* مثال 2: كارد مبسط بدون badge */}
            <div>
                <h3 className="text-2xl font-bold mb-6">مثال 2: كارد مبسط بدون badge</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {sampleCategories.map(cat => (
                        <CategoryCard
                            key={cat.id}
                            category={cat}
                            showBadge={false}
                            showArrow={true}
                            showProductCount={true}
                        />
                    ))}
                </div>
            </div>

            {/* مثال 3: كارد بسيط بدون arrow */}
            <div>
                <h3 className="text-2xl font-bold mb-6">مثال 3: كارد بسيط بدون arrow</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {sampleCategories.map(cat => (
                        <CategoryCard
                            key={cat.id}
                            category={cat}
                            showBadge={true}
                            showArrow={false}
                            showProductCount={true}
                        />
                    ))}
                </div>
            </div>

            {/* مثال 4: كارد مينيمال */}
            <div>
                <h3 className="text-2xl font-bold mb-6">مثال 4: كارد مينيمال</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {sampleCategories.map(cat => (
                        <CategoryCard
                            key={cat.id}
                            category={cat}
                            showBadge={false}
                            showArrow={false}
                            showProductCount={false}
                        />
                    ))}
                </div>
            </div>

            {/* مثال 5: مع className مخصص */}
            <div>
                <h3 className="text-2xl font-bold mb-6">مثال 5: مع className مخصص</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {sampleCategories.map(cat => (
                        <CategoryCard
                            key={cat.id}
                            category={cat}
                            showBadge={true}
                            showArrow={true}
                            showProductCount={true}
                            className="transform hover:rotate-1"
                        />
                    ))}
                </div>
            </div>
        </div>
    )
} 
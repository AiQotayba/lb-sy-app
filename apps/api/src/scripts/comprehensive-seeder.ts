import { connectDB, disconnectDB } from "@/config/db"
import { Category } from "@/models/Category.model"
import { Product } from "@/models/Product.model"
import { User } from "@/models/User.model"
import { logger } from "@/utils/logger"
import dotenv from "dotenv"

// Load environment variables
dotenv.config()

const categoriesData = [
    {
        name: { en: "Organic Honey", ar: "العسل العضوي" },
        slug: "organic-honey",
        image: "https://images.unsplash.com/photo-1587049352846-4a222e784d38"
    },
    {
        name: { en: "Premium Dates", ar: "التمور الفاخرة" },
        slug: "premium-dates",
        image: "https://images.unsplash.com/photo-1601493700631-2aa8eb2d2ce8"
    },
    {
        name: { en: "Nuts and Seeds", ar: "المكسرات والبذور" },
        slug: "nuts-and-seeds",
        image: "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26"
    },
    {
        name: { en: "Dried Fruits", ar: "الفواكه المجففة" },
        slug: "dried-fruits",
        image: "https://images.unsplash.com/photo-1601493700631-2aa8eb2d2ce8"
    },
    {
        name: { en: "Arabic Spices", ar: "التوابل العربية" },
        slug: "arabic-spices",
        image: "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26"
    },
    {
        name: { en: "Herbal Teas", ar: "الشاي العشبي" },
        slug: "herbal-teas",
        image: "https://images.unsplash.com/photo-1587049352846-4a222e784d38"
    },
    {
        name: { en: "Olive Oil", ar: "زيت الزيتون" },
        slug: "olive-oil",
        image: "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26"
    },
    {
        name: { en: "Traditional Sweets", ar: "الحلويات التقليدية" },
        slug: "traditional-sweets",
        image: "https://images.unsplash.com/photo-1601493700631-2aa8eb2d2ce8"
    }
]

const productsData = [
    // Organic Honey Products
    {
        name: { en: "Wild Forest Honey", ar: "عسل الغابة البري" },
        description: {
            en: "Pure wild forest honey collected from pristine forests. Rich in antioxidants and natural enzymes.",
            ar: "عسل غابة بري نقي من الغابات البكر. غني بمضادات الأكسدة والإنزيمات الطبيعية."
        },
        categorySlug: "organic-honey",
        images: [
            "https://images.unsplash.com/photo-1587049352846-4a222e784d38",
            "https://images.unsplash.com/photo-1587049352846-4a222e784d38"
        ],
        certifications: [
            { type: "Organic", image: "https://images.unsplash.com/photo-1587049352846-4a222e784d38" },
            { type: "HALAL", image: "https://images.unsplash.com/photo-1587049352846-4a222e784d38" }
        ],
        hsCode: "0409.00.00",
        isFeatured: true
    },
    {
        name: { en: "Sidr Honey Premium", ar: "عسل السدر الفاخر" },
        description: {
            en: "Premium Sidr honey from Yemen. Known for its unique taste and medicinal properties.",
            ar: "عسل سدر فاخر من اليمن. معروف بمذاقه الفريد وخصائصه الطبية."
        },
        categorySlug: "organic-honey",
        images: [
            "https://images.unsplash.com/photo-1587049352846-4a222e784d38",
            "https://images.unsplash.com/photo-1587049352846-4a222e784d38"
        ],
        certifications: [
            { type: "Organic", image: "https://images.unsplash.com/photo-1587049352846-4a222e784d38" }
        ],
        hsCode: "0409.00.00",
        isFeatured: true
    },

    // Premium Dates Products
    {
        name: { en: "Medjool Dates", ar: "تمور المجهول" },
        description: {
            en: "Premium Medjool dates known as the 'King of Dates'. Large, soft, and incredibly sweet.",
            ar: "تمور مجهول فاخرة تعرف باسم 'ملك التمور'. كبيرة وناعمة وحلوة بشكل لا يصدق."
        },
        categorySlug: "premium-dates",
        images: [
            "https://images.unsplash.com/photo-1601493700631-2aa8eb2d2ce8",
            "https://images.unsplash.com/photo-1601493700631-2aa8eb2d2ce8"
        ],
        certifications: [
            { type: "HALAL", image: "https://images.unsplash.com/photo-1587049352846-4a222e784d38" },
            { type: "ISO", image: "https://images.unsplash.com/photo-1587049352846-4a222e784d38" }
        ],
        hsCode: "0804.10.00",
        isFeatured: true
    },
    {
        name: { en: "Deglet Noor Dates", ar: "تمور الدهلون" },
        description: {
            en: "Semi-dry dates with a golden color and delicate flavor. Perfect for cooking and snacking.",
            ar: "تمور شبه جافة بلون ذهبي ونكهة رقيقة. مثالية للطبخ والوجبات الخفيفة."
        },
        categorySlug: "premium-dates",
        images: [
            "https://images.unsplash.com/photo-1601493700631-2aa8eb2d2ce8",
            "https://images.unsplash.com/photo-1601493700631-2aa8eb2d2ce8"
        ],
        certifications: [
            { type: "HALAL", image: "https://images.unsplash.com/photo-1587049352846-4a222e784d38" }
        ],
        hsCode: "0804.10.00",
        isFeatured: false
    },

    // Nuts and Seeds Products
    {
        name: { en: "Premium Almonds", ar: "لوز فاخر" },
        description: {
            en: "Premium quality almonds, rich in protein and healthy fats. Perfect for snacking and cooking.",
            ar: "لوز عالي الجودة غني بالبروتين والدهون الصحية. مثالي للوجبات الخفيفة والطبخ."
        },
        categorySlug: "nuts-and-seeds",
        images: [
            "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26",
            "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26"
        ],
        certifications: [
            { type: "Organic", image: "https://images.unsplash.com/photo-1587049352846-4a222e784d38" }
        ],
        hsCode: "0802.11.00",
        isFeatured: true
    },
    {
        name: { en: "Pistachios Premium", ar: "فستق فاخر" },
        description: {
            en: "Premium pistachios with perfect shell opening. Rich in nutrients and antioxidants.",
            ar: "فستق فاخر مع فتحة قشرة مثالية. غني بالعناصر الغذائية ومضادات الأكسدة."
        },
        categorySlug: "nuts-and-seeds",
        images: [
            "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26",
            "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26"
        ],
        certifications: [
            { type: "HALAL", image: "https://images.unsplash.com/photo-1587049352846-4a222e784d38" }
        ],
        hsCode: "0802.50.00",
        isFeatured: true
    },

    // Arabic Spices Products
    {
        name: { en: "Premium Saffron", ar: "زعفران فاخر" },
        description: {
            en: "Highest quality saffron threads with intense color and aroma. Perfect for culinary and medicinal uses.",
            ar: "خيوط زعفران بأعلى جودة مع لون ورائحة مكثفة. مثالي للاستخدامات الطبخية والطبية."
        },
        categorySlug: "arabic-spices",
        images: [
            "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26",
            "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26"
        ],
        certifications: [
            { type: "ISO", image: "https://images.unsplash.com/photo-1587049352846-4a222e784d38" }
        ],
        hsCode: "0910.20.00",
        isFeatured: true
    },
    {
        name: { en: "Cardamom Green", ar: "هيل أخضر" },
        description: {
            en: "Premium green cardamom pods with intense aromatic flavor. Essential in Arabic coffee and cooking.",
            ar: "قرون هيل أخضر فاخرة بنكهة عطرية مكثفة. أساسي في القهوة العربية والطبخ."
        },
        categorySlug: "arabic-spices",
        images: [
            "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26",
            "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26"
        ],
        certifications: [
            { type: "HALAL", image: "https://images.unsplash.com/photo-1587049352846-4a222e784d38" }
        ],
        hsCode: "0908.30.00",
        isFeatured: false
    }
]

async function seedDatabase() {
    try {
        await connectDB()
        logger.info("🚀 Starting comprehensive database seeding...")

        // Create admin user
        const adminExists = await User.findOne({ role: "admin" })
        if (!adminExists) {
            const admin = new User({
                username: "admin",
                password: "admin123",
                role: "admin",
            })
            await admin.save()
            logger.info("✅ Admin user created (username: admin, password: admin123)")
        } else {
            logger.info("⏭️ Admin user already exists")
        }

        // Seed categories
        logger.info("📦 Seeding categories...")
        const categoryMap = new Map()

        for (const categoryData of categoriesData) {
            const existingCategory = await Category.findOne({ slug: categoryData.slug })

            if (!existingCategory) {
                const category = new Category(categoryData)
                await category.save()
                categoryMap.set(categoryData.slug, category._id)
                logger.info(`✅ Category created: ${categoryData.name.en} (${categoryData.name.ar})`)
            } else {
                categoryMap.set(categoryData.slug, existingCategory._id)
                logger.info(`⏭️ Category already exists: ${categoryData.name.en} (${categoryData.name.ar})`)
            }
        }

        // Seed products
        logger.info("🛍️ Seeding products...")
        let productsCreated = 0
        let productsSkipped = 0

        for (const productData of productsData) {
            const existingProduct = await Product.findOne({ "name.en": productData.name.en })

            if (!existingProduct) {
                const categoryId = categoryMap.get(productData.categorySlug)
                if (categoryId) {
                    const product = new Product({
                        ...productData,
                        category: categoryId
                    })
                    await product.save()
                    productsCreated++
                    logger.info(`✅ Product created: ${productData.name.en} (${productData.name.ar})`)
                } else {
                    logger.error(`❌ Category not found for product: ${productData.name.en}`)
                }
            } else {
                productsSkipped++
                logger.info(`⏭️ Product already exists: ${productData.name.en} (${productData.name.ar})`)
            }
        }

        // Summary
        const totalCategories = await Category.countDocuments()
        const totalProducts = await Product.countDocuments()
        const featuredProducts = await Product.countDocuments({ isFeatured: true })

        logger.info("=== Seeding Summary ===")
        logger.info(`📊 Total categories: ${totalCategories}`)
        logger.info(`🛍️ Total products: ${totalProducts}`)
        logger.info(`⭐ Featured products: ${featuredProducts}`)
        logger.info(`✅ Products created: ${productsCreated}`)
        logger.info(`⏭️ Products skipped: ${productsSkipped}`)
        logger.info("=======================")

        // Display categories with product counts
        const categories = await Category.find({}).populate('products')
        logger.info("📋 Categories with product counts:")
        categories.forEach((cat, index) => {
            logger.info(`${index + 1}. ${cat.name.en} (${cat.name.ar}) - Products: ${cat.products.length}`)
        })

    } catch (error) {
        logger.error("❌ Error seeding database:", error)
    } finally {
        await disconnectDB()
        logger.info("🔌 Database connection closed")
        process.exit(0)
    }
}

// Function to clear all data (use with caution)
async function clearDatabase() {
    try {
        await connectDB()
        logger.warn("⚠️ Clearing all data...")

        const productResult = await Product.deleteMany({})
        const categoryResult = await Category.deleteMany({})
        const userResult = await User.deleteMany({ role: { $ne: "admin" } })

        logger.info(`🗑️ Deleted ${productResult.deletedCount} products`)
        logger.info(`🗑️ Deleted ${categoryResult.deletedCount} categories`)
        logger.info(`🗑️ Deleted ${userResult.deletedCount} users`)

    } catch (error) {
        logger.error("❌ Error clearing database:", error)
    } finally {
        await disconnectDB()
        logger.info("🔌 Database connection closed")
        process.exit(0)
    }
}

// Check command line arguments
const command = process.argv[2]

if (command === 'clear') {
    logger.warn("⚠️ Clearing all data...")
    clearDatabase()
} else {
    seedDatabase()
} 
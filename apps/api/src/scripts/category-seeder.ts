import { connectDB, disconnectDB } from "@/config/db"
import { Category } from "@/models/Category.model"
import { logger } from "@/utils/logger"
import dotenv from "dotenv"

// Load environment variables
dotenv.config()

const categoriesData = [
    {
        name: {
            en: "Organic Honey",
            ar: "العسل العضوي"
        },
        slug: "organic-honey",
        image: "https://images.unsplash.com/photo-1587049352846-4a222e784d38",
        description: {
            en: "Premium organic honey sourced from pristine forests and certified organic farms",
            ar: "عسل عضوي فاخر من الغابات البكر والمزارع العضوية المعتمدة"
        }
    },
    {
        name: {
            en: "Premium Dates",
            ar: "التمور الفاخرة"
        },
        slug: "premium-dates",
        image: "https://images.unsplash.com/photo-1601493700631-2aa8eb2d2ce8",
        description: {
            en: "High-quality dates from the finest varieties including Medjool, Deglet Noor, and Barhi",
            ar: "تمور عالية الجودة من أفضل الأصناف بما في ذلك المجهول والدهلون والبرحي"
        }
    },
    {
        name: {
            en: "Nuts and Seeds",
            ar: "المكسرات والبذور"
        },
        slug: "nuts-and-seeds",
        image: "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26",
        description: {
            en: "Premium nuts and seeds including almonds, pistachios, walnuts, and pumpkin seeds",
            ar: "مكسرات وبذور فاخرة تشمل اللوز والفستق والجوز وبذور اليقطين"
        }
    },
    {
        name: {
            en: "Dried Fruits",
            ar: "الفواكه المجففة"
        },
        slug: "dried-fruits",
        image: "https://images.unsplash.com/photo-1601493700631-2aa8eb2d2ce8",
        description: {
            en: "Natural dried fruits including apricots, figs, raisins, and prunes",
            ar: "فواكه مجففة طبيعية تشمل المشمش والتين والزبيب والبرقوق"
        }
    },
    {
        name: {
            en: "Arabic Spices",
            ar: "التوابل العربية"
        },
        slug: "arabic-spices",
        image: "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26",
        description: {
            en: "Traditional Arabic spices including saffron, cardamom, cinnamon, and sumac",
            ar: "توابل عربية تقليدية تشمل الزعفران والهيل والقرفة والسماق"
        }
    },
    {
        name: {
            en: "Herbal Teas",
            ar: "الشاي العشبي"
        },
        slug: "herbal-teas",
        image: "https://images.unsplash.com/photo-1587049352846-4a222e784d38",
        description: {
            en: "Natural herbal teas including chamomile, mint, sage, and thyme",
            ar: "شاي عشبي طبيعي يشمل البابونج والنعناع والمرمية والزعتر"
        }
    },
    {
        name: {
            en: "Olive Oil",
            ar: "زيت الزيتون"
        },
        slug: "olive-oil",
        image: "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26",
        description: {
            en: "Extra virgin olive oil from ancient olive groves",
            ar: "زيت زيتون بكر ممتاز من بساتين الزيتون القديمة"
        }
    },
    {
        name: {
            en: "Traditional Sweets",
            ar: "الحلويات التقليدية"
        },
        slug: "traditional-sweets",
        image: "https://images.unsplash.com/photo-1601493700631-2aa8eb2d2ce8",
        description: {
            en: "Traditional Arabic sweets including baklava, kunafa, and maamoul",
            ar: "حلويات عربية تقليدية تشمل البقلاوة والكنافة والمعمول"
        }
    }
]

async function seedCategories() {
    try {
        await connectDB()
        logger.info("Connected to database for category seeding")

        let createdCount = 0
        let skippedCount = 0

        for (const categoryData of categoriesData) {
            // Check if category exists by slug
            const existingCategory = await Category.findOne({ slug: categoryData.slug })

            if (!existingCategory) {
                const category = new Category(categoryData)
                await category.save()
                logger.info(`✅ Category created: ${categoryData.name.en} (${categoryData.name.ar})`)
                createdCount++
            } else {
                logger.info(`⏭️ Category already exists: ${categoryData.name.en} (${categoryData.name.ar})`)
                skippedCount++
            }
        }

        // Get total categories count
        const totalCategories = await Category.countDocuments()

        logger.info("=== Category Seeding Summary ===")
        logger.info(`📊 Total categories in database: ${totalCategories}`)
        logger.info(`✅ New categories created: ${createdCount}`)
        logger.info(`⏭️ Categories skipped (already exist): ${skippedCount}`)
        logger.info("=================================")

        // Display all categories
        const allCategories = await Category.find({}).select('name slug productCount')
        logger.info("📋 All Categories:")
        allCategories.forEach((cat, index) => {
            logger.info(`${index + 1}. ${cat.name.en} (${cat.name.ar}) - Slug: ${cat.slug} - Products: ${cat.productCount || 0}`)
        })

    } catch (error) {
        logger.error("❌ Error seeding categories:", error)
    } finally {
        await disconnectDB()
        logger.info("Database connection closed")
        process.exit(0)
    }
}

// Function to clear all categories (use with caution)
async function clearCategories() {
    try {
        await connectDB()
        logger.info("Connected to database for clearing categories")

        const result = await Category.deleteMany({})
        logger.info(`🗑️ Deleted ${result.deletedCount} categories`)

    } catch (error) {
        logger.error("❌ Error clearing categories:", error)
    } finally {
        await disconnectDB()
        logger.info("Database connection closed")
        process.exit(0)
    }
}

// Check command line arguments
const command = process.argv[2]

if (command === 'clear') {
    logger.warn("⚠️ Clearing all categories...")
    clearCategories()
} else {
    seedCategories()
} 
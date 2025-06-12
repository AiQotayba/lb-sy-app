import dotenv from "dotenv"
import { connectDB, disconnectDB } from "@/config/db"
import { User } from "@/models/User.model"
import { Category } from "@/models/Category.model"
import { Product } from "@/models/Product.model"
import { logger } from "@/utils/logger"

// Load environment variables
dotenv.config()

async function seedDatabase() {
  try {
    await connectDB()
    logger.info("Connected to database for seeding")

    // Create default admin user
    const adminExists = await User.findOne({ role: "admin" })
    if (!adminExists) {
      const admin = new User({
        username: "admin",
        password: "admin123", // Will be hashed automatically
        role: "admin",
      })
      await admin.save()
      logger.info("Default admin user created (username: admin, password: admin123)")
    } else {
      logger.info("Admin user already exists")
    }

    // Create sample categories
    const categoriesData = [
      {
        name: {
          en: "Organic Fruits",
          ar: "الفواكه العضوية",
        },
        image: "/placeholder.svg?height=300&width=400",
      },
      {
        name: {
          en: "Natural Spices",
          ar: "التوابل الطبيعية",
        },
        image: "/placeholder.svg?height=300&width=400",
      },
      {
        name: {
          en: "Herbal Teas",
          ar: "الشاي العشبي",
        },
        image: "/placeholder.svg?height=300&width=400",
      },
    ]

    for (const categoryData of categoriesData) {
      const existingCategory = await Category.findOne({
        "name.en": categoryData.name.en,
      })
      if (!existingCategory) {
        const category = new Category(categoryData)
        await category.save()
        logger.info(`Category created: ${categoryData.name.en}`)
      }
    }

    // Create sample products
    const categories: any[] = await Category.find({})
    if (categories.length > 0) {
      const productsData = [
        {
          name: {
            en: "Premium Organic Dates",
            ar: "تمور عضوية فاخرة",
          },
          description: {
            en: "High-quality organic dates sourced from the finest farms. Rich in nutrients and naturally sweet.",
            ar: "تمور عضوية عالية الجودة من أفضل المزارع. غنية بالعناصر الغذائية وحلوة طبيعياً.",
          },
          category: categories[0]._id,
          images: ["/placeholder.svg?height=600&width=800", "/placeholder.svg?height=600&width=800"],
          certifications: [
            {
              type: "HALAL",
              image: "/placeholder.svg?height=200&width=200",
            },
            {
              type: "EU Organic",
              image: "/placeholder.svg?height=200&width=200",
            },
          ],
          hsCode: "0804.10.00",
          isFeatured: true,
        },
        {
          name: {
            en: "Saffron Premium Grade",
            ar: "زعفران درجة ممتازة",
          },
          description: {
            en: "Finest quality saffron threads with intense aroma and color. Perfect for culinary and medicinal uses.",
            ar: "خيوط زعفران بأعلى جودة مع رائحة ولون مكثف. مثالي للاستخدامات الطبخية والطبية.",
          },
          category: categories[1]._id,
          images: ["/placeholder.svg?height=600&width=800", "/placeholder.svg?height=600&width=800"],
          certifications: [
            {
              type: "ISO",
              image: "/placeholder.svg?height=200&width=200",
            },
          ],
          hsCode: "0910.20.00",
          isFeatured: true,
        },
      ]

      for (const productData of productsData) {
        const existingProduct = await Product.findOne({
          "name.en": productData.name.en,
        })
        if (!existingProduct) {
          const product = new Product(productData)
          await product.save()
          logger.info(`Product created: ${productData.name.en}`)
        }
      }
    }

    logger.info("Database seeding completed successfully")
  } catch (error) {
    logger.error("Error seeding database:", error)
  } finally {
    await disconnectDB()
    process.exit(0)
  }
}

// Run seeding
seedDatabase()

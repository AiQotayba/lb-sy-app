import express from 'express';
import mongoose from 'mongoose';
import bcrypt from 'bcrypt';
import { User } from './models/User.model';
import { Category } from './models/Category.model';
import { Product } from './models/Product.model';
import { Contact } from './models/Contact.model';
const router: express.Router = express.Router();

// وظيفة إنشاء البيانات التجريبية
const createSeedData = async () => {
    try {
        // حذف البيانات القديمة
        await User.deleteMany();
        await Category.deleteMany();
        await Product.deleteMany();
        await Contact.deleteMany();

        // إنشاء مستخدمين
        const adminPassword = await bcrypt.hash('Admin123!', 10);
        const userPassword = await bcrypt.hash('User123!', 10);

        const users = await User.insertMany([
            {
                name: 'محمد أحمد',
                email: 'admin@organic.com',
                password: adminPassword,
                role: 'admin',
                phone: '+966500000001',
                createdAt: new Date('2023-01-15')
            },
            {
                name: 'علي حسن',
                email: 'user@organic.com',
                password: userPassword,
                role: 'user',
                phone: '+966500000002',
                createdAt: new Date('2023-02-20')
            },
            {
                name: 'فاطمة عمر',
                email: 'fatima@organic.com',
                password: userPassword,
                role: 'user',
                phone: '+966500000003',
                createdAt: new Date('2023-03-10')
            }
        ]);

        // إنشاء فئات
        const categories:any = await Category.insertMany([
            {
                name: {
                    en: 'Organic Fruits',
                    ar: 'فواكه عضوية'
                },
                slug: {
                    en: 'organic-fruits',
                    ar: 'فواكه-عضوية'
                },
                description: {
                    en: 'Fresh organic fruits from local farms',
                    ar: 'فواكه عضوية طازجة من مزارع محلية'
                },
                image: 'fruits.jpg',
                createdAt: new Date('2023-01-01')
            },
            {
                name: {
                    en: 'Organic Vegetables',
                    ar: 'خضروات عضوية'
                },
                slug: {
                    en: 'organic-vegetables',
                    ar: 'خضروات-عضوية'
                },
                description: {
                    en: 'Fresh organic vegetables daily harvested',
                    ar: 'خضروات عضوية طازجة محصودة يومياً'
                },
                image: 'vegetables.jpg',
                createdAt: new Date('2023-01-05')
            },
            {
                name: {
                    en: 'Dairy Products',
                    ar: 'منتجات الألبان'
                },
                slug: {
                    en: 'dairy-products',
                    ar: 'منتجات-الألبان'
                },
                description: {
                    en: 'Fresh organic dairy products',
                    ar: 'منتجات ألبان عضوية طازجة'
                },
                image: 'dairy.jpg',
                createdAt: new Date('2023-01-10')
            }
        ]);

        // إنشاء منتجات
        const products = await Product.insertMany([
            {
                name: {
                    en: 'Organic Apples',
                    ar: 'تفاح عضوي'
                },
                description: {
                    en: 'Fresh red apples from Taif farms',
                    ar: 'تفاح أحمر طازج من مزارع الطائف'
                },
                price: 25.99,
                category: categories[0]._id,
                featured: true,
                images: ['apple1.jpg', 'apple2.jpg'],
                createdAt: new Date('2023-02-01')
            },
            {
                name: {
                    en: 'Organic Tomatoes',
                    ar: 'طماطم عضوية'
                },
                description: {
                    en: 'Fresh cherry tomatoes',
                    ar: 'طماطم كرزية طازجة'
                },
                price: 15.50,
                category: categories[1]._id,
                featured: true,
                images: ['tomato.jpg'],
                createdAt: new Date('2023-02-05')
            },
            {
                name: {
                    en: 'Organic Milk',
                    ar: 'حليب عضوي'
                },
                description: {
                    en: 'Fresh organic milk 1L',
                    ar: 'حليب عضوي طازج 1 لتر'
                },
                price: 18.75,
                category: categories[2]._id,
                featured: false,
                images: ['milk.jpg'],
                createdAt: new Date('2023-02-10')
            },
            {
                name: {
                    en: 'Organic Bananas',
                    ar: 'موز عضوي'
                },
                description: {
                    en: 'Sweet organic bananas',
                    ar: 'موز عضوي حلو'
                },
                price: 12.99,
                category: categories[0]._id,
                featured: false,
                images: ['banana.jpg'],
                createdAt: new Date('2023-02-15')
            }
        ]);

        // إنشاء جهات اتصال
        const contacts = await Contact.insertMany([
            {
                name: 'سالم عبدالله',
                email: 'salem@example.com',
                phone: '+966500000003',
                subject: 'طلب استفسار',
                message: 'أرغب في معرفة مواعيد التوصيل لمنطقة الرياض',
                language: 'ar',
                status: 'new',
                createdAt: new Date('2023-03-01')
            },
            {
                name: 'John Smith',
                email: 'john@example.com',
                phone: '+966500000004',
                subject: 'Partnership Opportunity',
                message: 'I want to discuss wholesale partnership opportunities',
                language: 'en',
                status: 'contacted',
                createdAt: new Date('2023-03-05')
            },
            {
                name: 'نورة خالد',
                email: 'nora@example.com',
                phone: '+966500000005',
                subject: 'شكوى على منتج',
                message: 'المنتج الذي وصلني غير مطابق للمواصفات',
                language: 'ar',
                status: 'resolved',
                createdAt: new Date('2023-03-10')
            }
        ]);

        return {
            users: users.length,
            categories: categories.length,
            products: products.length,
            contacts: contacts.length
        };

    } catch (error: any) {
        throw new Error(`فشل في إنشاء البيانات: ${error.message}`);
    }
};

// مسار Seed
router.post('/', async (req, res) => {
    try {
        // التحقق من اتصال قاعدة البيانات
        if (mongoose.connection.readyState !== 1) {
            return res.status(500).json({
                success: false,
                message: 'قاعدة البيانات غير متصلة'
            });
        }

        const results = await createSeedData();

        res.status(201).json({
            success: true,
            message: 'تم إنشاء بيانات التجربة بنجاح',
            data: {
                users: results.users,
                categories: results.categories,
                products: results.products,
                contacts: results.contacts
            }
        });

    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

export default router;
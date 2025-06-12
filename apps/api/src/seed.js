"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
Object.defineProperty(exports, "__esModule", { value: true });
var mongoose_1 = require("mongoose");
var bcrypt_1 = require("bcrypt");
var User_model_1 = require("@/models/User.model");
var Category_model_1 = require("@/models/Category.model");
var Product_model_1 = require("@/models/Product.model");
var Contact_model_1 = require("@/models/Contact.model");
// نماذج Mongoose (يجب استيرادها من ملفاتك)
// الاتصال بقاعدة البيانات
var mongoUri = process.env.MONGODB_URI || "mongodb://localhost:27017/yourdb";
mongoose_1.default.connect(mongoUri, { useNewUrlParser: true, useUnifiedTopology: true });
var db = mongoose_1.default.connection;
db.on('error', console.error.bind(console, 'connection error:'));
db.once('open', function () { return __awaiter(void 0, void 0, void 0, function () {
    var adminPassword, userPassword, users, categories, products, error_1;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 11, , 12]);
                // حذف جميع البيانات القديمة
                return [4 /*yield*/, User_model_1.User.deleteMany()];
            case 1:
                // حذف جميع البيانات القديمة
                _a.sent();
                return [4 /*yield*/, Category_model_1.Category.deleteMany()];
            case 2:
                _a.sent();
                return [4 /*yield*/, Product_model_1.Product.deleteMany()];
            case 3:
                _a.sent();
                return [4 /*yield*/, Contact_model_1.Contact.deleteMany()];
            case 4:
                _a.sent();
                return [4 /*yield*/, bcrypt_1.default.hash('Admin123!', 10)];
            case 5:
                adminPassword = _a.sent();
                return [4 /*yield*/, bcrypt_1.default.hash('User123!', 10)];
            case 6:
                userPassword = _a.sent();
                return [4 /*yield*/, User_model_1.User.insertMany([
                        {
                            name: 'محمد أحمد',
                            email: 'admin@organic.com',
                            password: adminPassword,
                            role: 'admin',
                            phone: '+966500000001'
                        },
                        {
                            name: 'علي حسن',
                            email: 'user@organic.com',
                            password: userPassword,
                            role: 'user',
                            phone: '+966500000002'
                        }
                    ])];
            case 7:
                users = _a.sent();
                return [4 /*yield*/, Category_model_1.Category.insertMany([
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
                                en: 'Fresh organic fruits',
                                ar: 'فواكه عضوية طازجة'
                            },
                            image: 'fruits.jpg'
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
                                en: 'Fresh organic vegetables',
                                ar: 'خضروات عضوية طازجة'
                            },
                            image: 'vegetables.jpg'
                        }
                    ])];
            case 8:
                categories = _a.sent();
                return [4 /*yield*/, Product_model_1.Product.insertMany([
                        {
                            name: {
                                en: 'Organic Apples',
                                ar: 'تفاح عضوي'
                            },
                            description: {
                                en: 'Fresh red apples from Taif',
                                ar: 'تفاح أحمر طازج من الطائف'
                            },
                            price: 25.99,
                            category: categories[0]._id,
                            featured: true,
                            images: ['apple1.jpg', 'apple2.jpg']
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
                            featured: false,
                            images: ['tomato.jpg']
                        }
                    ])];
            case 9:
                products = _a.sent();
                // إنشاء جهات اتصال
                return [4 /*yield*/, Contact_model_1.Contact.insertMany([
                        {
                            name: 'سالم عبدالله',
                            email: 'salem@example.com',
                            phone: '+966500000003',
                            subject: 'طلب استفسار',
                            message: 'أرغب في معرفة مواعيد التوصيل',
                            language: 'ar',
                            status: 'new'
                        },
                        {
                            name: 'John Smith',
                            email: 'john@example.com',
                            phone: '+966500000004',
                            subject: 'Partnership',
                            message: 'I want to discuss business opportunities',
                            language: 'en',
                            status: 'contacted'
                        }
                    ])];
            case 10:
                // إنشاء جهات اتصال
                _a.sent();
                console.log('✅ تمت عملية الـ Seed بنجاح!');
                console.log("\uD83D\uDC65 \u0627\u0644\u0645\u0633\u062A\u062E\u062F\u0645\u0648\u0646: ".concat(users.length));
                console.log("\uD83C\uDFF7\uFE0F \u0627\u0644\u0641\u0626\u0627\u062A: ".concat(categories.length));
                console.log("\uD83D\uDCE6 \u0627\u0644\u0645\u0646\u062A\u062C\u0627\u062A: ".concat(products.length));
                process.exit(0);
                return [3 /*break*/, 12];
            case 11:
                error_1 = _a.sent();
                console.error('❌ خطأ في عملية الـ Seed:', error_1);
                process.exit(1);
                return [3 /*break*/, 12];
            case 12: return [2 /*return*/];
        }
    });
}); });
exports.default = db;

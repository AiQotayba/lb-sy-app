<!-- GET {{baseUrl}}/ -->
<!-- GET {{baseUrl}}/api/public/health -->

# 🔐 AUTHENTICATION ENDPOINTS
<!-- POST {{baseUrl}}/api/admin/auth/login -->
<!-- POST {{baseUrl}}/api/admin/auth/signup  -->
<!-- POST {{baseUrl}}/api/admin/auth/refresh  -->
<!-- GET {{baseUrl}}/api/admin/auth/profile -->
<!-- POST {{baseUrl}}/api/admin/auth/logout -->

# 👥 USER MANAGEMENT (Admin Only)
<!-- GET {{baseUrl}}/api/admin/users?page=1&limit=10&sort=createdAt&order=desc -->
<!-- GET {{baseUrl}}/api/admin/users/stats -->
<!-- GET {{baseUrl}}/api/admin/users/USER_ID_HERE -->
<!-- POST {{baseUrl}}/api/admin/users -->
<!-- PUT {{baseUrl}}/api/admin/users/USER_ID_HERE -->
<!-- PUT {{baseUrl}}/api/admin/users/USER_ID_HERE/password -->
<!-- DELETE {{baseUrl}}/api/admin/users/USER_ID_HERE -->

# 📦 PRODUCT ENDPOINTS
<!-- GET {{baseUrl}}/api/public/products?page=1&limit=10&lang=en -->
<!-- GET {{baseUrl}}/api/public/products?category=CATEGORY_ID&featured=true&search=organic&page=1&limit=5&lang=ar -->
<!-- GET {{baseUrl}}/api/public/products/PRODUCT_ID_HERE?lang=en -->
<!-- GET {{baseUrl}}/api/admin/products?page=1&limit=10&sort=createdAt&order=desc -->
<!-- POST {{baseUrl}}/api/admin/products -->
<!-- PUT {{baseUrl}}/api/admin/products/PRODUCT_ID_HERE -->
<!-- DELETE {{baseUrl}}/api/admin/products/PRODUCT_ID_HERE -->

# 🏷️ CATEGORY ENDPOINTS
<!-- GET {{baseUrl}}/api/public/categories?page=1&limit=10&lang=en -->
<!-- GET {{baseUrl}}/api/public/categories/organic-fruits?page=1&limit=5&lang=ar -->
<!-- GET {{baseUrl}}/api/admin/categories?page=1&limit=10&sort=name.en&order=asc -->
<!-- GET {{baseUrl}}/api/admin/categories/stats -->
<!-- POST {{baseUrl}}/api/admin/categories  -->
<!-- PUT {{baseUrl}}/api/admin/categories/CATEGORY_ID_HERE  -->
<!-- DELETE {{baseUrl}}/api/admin/categories/CATEGORY_ID_HERE -->

# 📞 CONTACT ENDPOINTS
<!-- POST {{baseUrl}}/api/public/contact  -->
<!-- GET {{baseUrl}}/api/admin/contacts?page=1&limit=10&status=new&language=en&sort=createdAt&order=desc -->
<!-- GET {{baseUrl}}/api/admin/contacts/stats -->
<!-- GET {{baseUrl}}/api/admin/contacts/CONTACT_ID_HERE -->
<!-- PATCH {{baseUrl}}/api/admin/contacts/CONTACT_ID_HERE/status  -->
<!-- PATCH {{baseUrl}}/api/admin/contacts/bulk-status  -->
<!-- DELETE {{baseUrl}}/api/admin/contacts/CONTACT_ID_HERE -->

# 📁 FILE UPLOAD ENDPOINTS
<!-- POST {{baseUrl}}/api/admin/upload/image 
POST {{baseUrl}}/api/admin/upload/images  -->
<!-- GET {{baseUrl}}/api/admin/upload/IMAGE_FILENAME.jpg/info -->
<!-- DELETE {{baseUrl}}/api/admin/upload/IMAGE_FILENAME.jpg -->

# 🔍 ADVANCED FILTERING & SEARCH EXAMPLES
<!-- GET {{baseUrl}}/api/public/products?search=عضوي&lang=ar&page=1&limit=5 -->
<!-- GET {{baseUrl}}/api/public/products?featured=true&lang=en&sort=createdAt&order=desc -->
<!-- GET {{baseUrl}}/api/public/products?category=CATEGORY_ID&page=2&limit=8&lang=en -->
<!-- GET {{baseUrl}}/api/admin/categories?sort=productCount&order=desc&page=1&limit=5 -->
<!-- GET {{baseUrl}}/api/admin/contacts?status=new&language=ar&page=1&limit=20 -->
<!-- GET {{baseUrl}}/api/admin/contacts?search=trading&page=1&limit=10 -->

# 🌐 BILINGUAL CONTENT EXAMPLES
<!-- GET {{baseUrl}}/api/public/products?lang=ar
GET {{baseUrl}}/api/public/products?lang=en
GET {{baseUrl}}/api/public/categories/الفواكه-العضوية?lang=ar
GET {{baseUrl}}/api/public/categories/organic-fruits?lang=en -->

# 📊 STATISTICS & ANALYTICS ENDPOINTS
<!-- GET {{baseUrl}}/api/admin/users/stats -->
<!-- GET {{baseUrl}}/api/admin/categories/stats -->
<!-- GET {{baseUrl}}/api/admin/contacts/stats -->

# ⚠️ ERROR TESTING SCENARIOS
<!-- GET {{baseUrl}}/api/public/products/invalid-id
GET {{baseUrl}}/api/public/products/507f1f77bcf86cd799439011
GET {{baseUrl}}/api/admin/users -->

# No Authorization header
<!-- POST {{baseUrl}}/api/admin/auth/login
POST {{baseUrl}}/api/public/contact 
POST {{baseUrl}}/api/admin/products -->

# 🔄 PAGINATION EXAMPLES
<!-- GET {{baseUrl}}/api/public/products?page=1&limit=5 -->
<!-- GET {{baseUrl}}/api/public/products?page=2&limit=5 -->
<!-- GET {{baseUrl}}/api/public/products?page=1&limit=50 -->
<!-- GET {{baseUrl}}/api/public/products?sort=createdAt&order=desc&page=1&limit=10 -->
<!-- GET {{baseUrl}}/api/public/products?sort=name.en&order=asc&page=1&limit=10 -->

# 🎯 SPECIFIC USE CASES
<!-- GET {{baseUrl}}/api/public/products?featured=true&limit=6&lang=en -->
<!-- GET {{baseUrl}}/api/public/categories/organic-fruits?page=1&limit=12&lang=en -->
<!-- GET {{baseUrl}}/api/admin/contacts?status=new&page=1&limit=10&sort=createdAt&order=desc -->
<!-- GET {{baseUrl}}/api/admin/products?featured=true&page=1&limit=5&sort=createdAt&order=desc -->
<!-- GET {{baseUrl}}/api/admin/categories?page=1&limit=100  -->
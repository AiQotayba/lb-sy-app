# Professional Backend API Documentation

## Overview
This is a comprehensive RESTful API for managing products, categories, and contact submissions with bilingual support (English/Arabic).

## Base URL
\`\`\`
Development: http://localhost:3000
Production: https://your-domain.com
\`\`\`

## Authentication
The API uses JWT (JSON Web Tokens) for authentication. Include the token in the Authorization header:
\`\`\`
Authorization: Bearer YOUR_ACCESS_TOKEN
\`\`\`

## Rate Limiting
- **Public APIs**: 100 requests per 15 minutes
- **Authentication**: 5 attempts per 15 minutes  
- **Contact Form**: 3 submissions per hour
- **File Upload**: 20 uploads per 15 minutes

## Response Format

### Success Response
\`\`\`json
{
  "success": true,
  "data": {...},
  "message": "Operation successful"
}
\`\`\`

### Paginated Response
\`\`\`json
{
  "success": true,
  "data": [...],
  "message": "Data retrieved successfully",
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 100,
    "totalPages": 10
  }
}
\`\`\`

### Error Response
\`\`\`json
{
  "success": false,
  "error": {
    "code": "ERROR_CODE",
    "message": "Error description",
    "details": {...}
  }
}
\`\`\`

## Language Support
The API supports bilingual content (English/Arabic). Specify language using:
- Query parameter: `?lang=en` or `?lang=ar`
- Header: `Accept-Language: en` or `Accept-Language: ar`

Default language is English if not specified.

## Endpoints Summary

### Public Endpoints (No Authentication Required)

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/` | Root endpoint |
| `GET` | `/api/public/health` | Health check |
| `GET` | `/api/public/products` | Get all products |
| `GET` | `/api/public/products/:id` | Get single product |
| `GET` | `/api/public/categories` | Get all categories |
| `GET` | `/api/public/categories/:slug` | Get category by slug |
| `POST` | `/api/public/contact` | Submit contact form |

### Authentication Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/admin/auth/login` | Admin login |
| `POST` | `/api/admin/auth/refresh` | Refresh token |
| `POST` | `/api/admin/auth/logout` | Logout |
| `GET` | `/api/admin/auth/profile` | Get profile |

### Admin Endpoints (Authentication Required)

#### User Management (Admin Only)
| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/admin/users` | Get all users |
| `GET` | `/api/admin/users/stats` | User statistics |
| `GET` | `/api/admin/users/:id` | Get single user |
| `POST` | `/api/admin/users` | Create user |
| `PUT` | `/api/admin/users/:id` | Update user |
| `DELETE` | `/api/admin/users/:id` | Delete user |
| `PUT` | `/api/admin/users/:id/password` | Change password |

#### Product Management (Admin/Editor)
| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/admin/products` | Get all products |
| `POST` | `/api/admin/products` | Create product |
| `PUT` | `/api/admin/products/:id` | Update product |
| `DELETE` | `/api/admin/products/:id` | Delete product |
| `PATCH` | `/api/admin/products/:id/featured` | Toggle featured |

#### Category Management (Admin/Editor)
| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/admin/categories` | Get all categories |
| `GET` | `/api/admin/categories/stats` | Category statistics |
| `POST` | `/api/admin/categories` | Create category |
| `PUT` | `/api/admin/categories/:id` | Update category |
| `DELETE` | `/api/admin/categories/:id` | Delete category |

#### Contact Management (Admin/Editor)
| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/admin/contacts` | Get all contacts |
| `GET` | `/api/admin/contacts/stats` | Contact statistics |
| `GET` | `/api/admin/contacts/:id` | Get single contact |
| `PATCH` | `/api/admin/contacts/:id/status` | Update status |
| `PATCH` | `/api/admin/contacts/bulk-status` | Bulk update |
| `DELETE` | `/api/admin/contacts/:id` | Delete contact |

#### File Upload (Admin/Editor)
| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/admin/upload/image` | Upload single image |
| `POST` | `/api/admin/upload/images` | Upload multiple images |
| `GET` | `/api/admin/upload/:filename/info` | Get image info |
| `DELETE` | `/api/admin/upload/:filename` | Delete image |

## Query Parameters

### Pagination
- `page`: Page number (default: 1)
- `limit`: Items per page (default: 10, max: 100)
- `sort`: Sort field (e.g., `createdAt`, `name.en`)
- `order`: Sort order (`asc` or `desc`)

### Filtering
- `category`: Filter by category ID
- `featured`: Filter featured items (`true`/`false`)
- `search`: Text search
- `status`: Filter by status (contacts)
- `language`: Filter by language (`en`/`ar`)

## Error Codes

| Code | Description |
|------|-------------|
| `VALIDATION_ERROR` | Request validation failed |
| `UNAUTHORIZED` | Authentication required |
| `FORBIDDEN` | Insufficient permissions |
| `NOT_FOUND` | Resource not found |
| `CONFLICT` | Resource already exists |
| `RATE_LIMIT_EXCEEDED` | Too many requests |
| `FILE_TOO_LARGE` | File size exceeds limit |
| `INVALID_FILE_TYPE` | Unsupported file type |

## File Upload Specifications

### Supported Formats
- Images: JPG, JPEG, PNG, WebP, GIF

### Size Limits
- Single file: 15MB maximum
- Multiple files: 10 files maximum per request

### Processing
- Images are automatically resized to 1200x800px (maintaining aspect ratio)
- JPEG compression with 80% quality
- Progressive JPEG format

## Security Features

- JWT authentication with refresh tokens
- Role-based access control (Admin/Editor)
- Rate limiting per IP address
- Input validation and sanitization
- CORS protection
- Helmet security headers
- File type validation
- SQL injection protection
- XSS protection

## Database Schema

### User
\`\`\`typescript
{
  username: string
  password: string (hashed)
  role: "admin" | "editor"
  refreshToken?: string
  lastLogin?: Date
  createdAt: Date
  updatedAt: Date
}
\`\`\`

### Category
\`\`\`typescript
{
  name: { en: string, ar: string }
  slug: { en: string, ar: string }
  image?: string
  products: ObjectId[]
  createdAt: Date
  updatedAt: Date
}
\`\`\`

### Product
\`\`\`typescript
{
  name: { en: string, ar: string }
  description: { en: string, ar: string }
  category: ObjectId
  images: string[]
  certifications: Array<{
    type: string
    image: string
  }>
  hsCode: string
  isFeatured: boolean
  createdAt: Date
  updatedAt: Date
}
\`\`\`

### Contact
\`\`\`typescript
{
  companyName: string
  email: string
  products: ObjectId[]
  message: string
  gdprConsent: boolean
  language: "en" | "ar"
  ipAddress?: string
  userAgent?: string
  status: "new" | "read" | "replied" | "archived"
  createdAt: Date
  updatedAt: Date
}
\`\`\`

## Environment Variables

\`\`\`env
NODE_ENV=development
PORT=3000
MONGODB_URI=mongodb://localhost:27017/professional_backend
JWT_SECRET=your-super-secret-jwt-key-here
JWT_REFRESH_SECRET=your-super-secret-refresh-key-here
JWT_EXPIRES_IN=15m
JWT_REFRESH_EXPIRES_IN=7d
BCRYPT_ROUNDS=12
MAX_FILE_SIZE=3145728
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
ALLOWED_ORIGINS=http://localhost:3000
BASE_URL=http://localhost:3000
LOG_LEVEL=info
SENTRY_DSN=your-sentry-dsn-here
API_VERSION=1.0.0
\`\`\`

## Getting Started

1. Clone the repository
2. Install dependencies: `npm install`
3. Copy `.env.example` to `.env` and configure
4. Seed the database: `npm run seed`
5. Start development server: `npm run dev`

## Testing

Use the provided `api.http` file with REST Client extension in VS Code or similar tools to test all endpoints.

## Support

For issues and questions, please contact the development team or create an issue in the repository.

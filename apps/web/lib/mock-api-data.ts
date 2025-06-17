// lib/mock-api-data.ts

export const mockProducts = [
  {
    id: "1",
    name: "Premium Organic Honey",
    description:
      "Pure wildflower honey with natural enzymes. Sourced from pristine wildflower meadows, ensuring the highest quality and purity. This raw, unprocessed honey retains all its natural enzymes, antioxidants, and beneficial compounds. Perfect for both culinary and therapeutic uses.",
    images: [
      "/placeholder.svg?height=300&width=400",
      "/placeholder.svg?height=500&width=600",
      "/placeholder.svg?height=500&width=600",
    ],
    category: { id: "1", name: "Honey Products" },
    hsCode: "0409.00.00",
    isFeatured: true,
    certifications: [
      {
        type: "EU Organic",
        image: "/placeholder.svg?height=100&width=100",
        description: "Certified organic by EU standards",
      },
      { type: "HALAL", image: "/placeholder.svg?height=100&width=100", description: "HALAL certified product" },
      {
        type: "ISO 22000",
        image: "/placeholder.svg?height=100&width=100",
        description: "Food safety management certified",
      },
    ],
    specifications: {
      origin: "European Wildflower Meadows",
      moisture: "< 18%",
      hmf: "< 15 mg/kg",
      diastase: "> 8 Schade units",
      packaging: "Glass jars, 250g, 500g, 1kg",
      shelfLife: "24 months from production date",
    },
    createdAt: "2024-01-15",
  },
  {
    id: "2",
    name: "Medjool Dates Premium",
    description: "Large, soft dates from Jordan. A healthy and delicious selection, perfect for snacking or baking.",
    images: ["/placeholder.svg?height=300&width=400", "/placeholder.svg?height=500&width=600"],
    category: { id: "2", name: "Dried Fruits" },
    hsCode: "0804.10.00",
    isFeatured: true,
    certifications: [
      { type: "Organic", image: "/placeholder.svg?height=100&width=100", description: "Certified organic" },
    ],
    specifications: {
      origin: "Jordan Valley",
      moisture: "< 20%",
      packaging: "Sealed bags, 500g, 1kg",
      shelfLife: "12 months from production date",
    },
    createdAt: "2024-01-10",
  },
  {
    id: "3",
    name: "Roasted Almonds",
    description: "Freshly roasted premium almonds. Packed with nutrients and flavor.",
    images: ["/placeholder.svg?height=300&width=400"],
    category: { id: "3", name: "Nuts & Seeds" },
    hsCode: "0802.12.00",
    isFeatured: false,
    certifications: [
      { type: "HALAL", image: "/placeholder.svg?height=100&width=100", description: "HALAL certified product" },
    ],
    specifications: {
      origin: "California, USA",
      packaging: "Vacuum sealed bags, 200g, 500g",
      shelfLife: "9 months from production date",
    },
    createdAt: "2024-01-05",
  },
  {
    id: "4",
    name: "Dried Apricots",
    description: "Sweet and tangy dried apricots. A delightful snack rich in vitamins.",
    images: ["/placeholder.svg?height=300&width=400"],
    category: { id: "2", name: "Dried Fruits" },
    hsCode: "0813.10.00",
    isFeatured: false,
    certifications: ["Organic", "HALAL"],
    specifications: {
      origin: "Turkey",
      packaging: "Sealed bags, 250g, 500g",
      shelfLife: "18 months from production date",
    },
    createdAt: "2024-01-01",
  },
  {
    id: "5",
    name: "Mixed Nuts Premium",
    description: "Premium mix of nuts and seeds. A healthy and energizing blend.",
    images: ["/placeholder.svg?height=300&width=400"],
    category: { id: "3", name: "Nuts & Seeds" },
    hsCode: "0802.90.00",
    isFeatured: true,
    certifications: ["HALAL"],
    specifications: {
      origin: "Various",
      packaging: "Resealable bags, 300g, 750g",
      shelfLife: "10 months from production date",
    },
    createdAt: "2024-01-20",
  },
  {
    id: "6",
    name: "Acacia Honey",
    description: "Light colored honey with mild flavor. Perfect for sweetening beverages and desserts.",
    images: ["/placeholder.svg?height=300&width=400"],
    category: { id: "1", name: "Honey Products" },
    hsCode: "0409.00.00",
    isFeatured: false,
    certifications: ["Organic"],
    specifications: {
      origin: "Hungary",
      moisture: "< 17%",
      hmf: "< 10 mg/kg",
      diastase: "> 10 Schade units",
      packaging: "Glass jars, 250g, 500g",
      shelfLife: "36 months from production date",
    },
    createdAt: "2024-02-01",
  },
  {
    id: "7",
    name: "Pistachios Roasted & Salted",
    description: "Crunchy pistachios, perfectly roasted and lightly salted.",
    images: ["/placeholder.svg?height=300&width=400"],
    category: { id: "3", name: "Nuts & Seeds" },
    hsCode: "0802.52.00",
    isFeatured: false,
    certifications: ["HALAL"],
    specifications: {
      origin: "Iran",
      packaging: "Bags, 200g, 500g",
      shelfLife: "12 months from production date",
    },
    createdAt: "2024-02-10",
  },
  {
    id: "8",
    name: "Multi-floral Honey",
    description: "Rich and aromatic honey from diverse floral sources.",
    images: ["/placeholder.svg?height=300&width=400"],
    category: { id: "1", name: "Honey Products" },
    hsCode: "0409.00.00",
    isFeatured: false,
    certifications: ["Organic"],
    specifications: {
      origin: "Local Farms",
      moisture: "< 19%",
      hmf: "< 20 mg/kg",
      diastase: "> 8 Schade units",
      packaging: "Glass jars, 500g, 1kg",
      shelfLife: "24 months from production date",
    },
    createdAt: "2024-02-15",
  },
  {
    id: "9",
    name: "Organic Figs",
    description: "Naturally sweet and chewy organic dried figs.",
    images: ["/placeholder.svg?height=300&width=400"],
    category: { id: "2", name: "Dried Fruits" },
    hsCode: "0804.20.00",
    isFeatured: false,
    certifications: ["Organic"],
    specifications: {
      origin: "Turkey",
      packaging: "Bags, 250g, 500g",
      shelfLife: "12 months from production date",
    },
    createdAt: "2024-02-20",
  },
  {
    id: "10",
    name: "Cashew Nuts",
    description: "Creamy and delicious cashew nuts, perfect for snacking.",
    images: ["/placeholder.svg?height=300&width=400"],
    category: { id: "3", name: "Nuts & Seeds" },
    hsCode: "0801.32.00",
    isFeatured: false,
    certifications: ["HALAL"],
    specifications: {
      origin: "Vietnam",
      packaging: "Bags, 200g, 400g",
      shelfLife: "9 months from production date",
    },
    createdAt: "2024-03-01",
  },
]

export const mockCategories = [
  {
    id: "1",
    name: "Honey Products",
    slug: "honey-products",
    description: "Explore our exquisite range of natural and organic honey products, sourced from the finest apiaries.",
    image: "/placeholder.svg?height=400&width=600",
    productCount: 3, // Will be dynamically calculated in API simulation
  },
  {
    id: "2",
    name: "Dried Fruits",
    slug: "dried-fruits",
    description: "A healthy and delicious selection of dried fruits, perfect for snacking or baking.",
    image: "/placeholder.svg?height=400&width=600",
    productCount: 3, // Will be dynamically calculated in API simulation
  },
  {
    id: "3",
    name: "Nuts & Seeds",
    slug: "nuts-seeds",
    description: "Premium quality nuts and seeds, packed with nutrients and flavor.",
    image: "/placeholder.svg?height=400&width=600",
    productCount: 4, // Will be dynamically calculated in API simulation
  },
  {
    id: "4",
    name: "Spices & Herbs",
    slug: "spices-herbs",
    description: "Aromatic spices and herbs to elevate your culinary creations.",
    image: "/placeholder.svg?height=400&width=600",
    productCount: 0, // No mock products for this category yet
  },
]

export const mockUsers = [
  {
    id: "1",
    username: "admin",
    email: "admin@company.com",
    role: "admin",
    lastLogin: "2024-01-15T10:30:00Z",
    createdAt: "2024-01-01T00:00:00Z",
    isActive: true,
  },
  {
    id: "2",
    username: "editor1",
    email: "editor1@company.com",
    role: "editor",
    lastLogin: "2024-01-14T16:45:00Z",
    createdAt: "2024-01-05T00:00:00Z",
    isActive: true,
  },
  {
    id: "3",
    username: "editor2",
    email: "editor2@company.com",
    role: "editor",
    lastLogin: "2024-01-10T09:20:00Z",
    createdAt: "2024-01-10T00:00:00Z",
    isActive: false,
  },
]

export const mockContacts = [
  {
    id: "1",
    companyName: "Acme Corp",
    email: "contact@acmecorp.com",
    phone: "+1234567890",
    message: "Interested in bulk honey products.",
    status: "New",
    createdAt: "2024-05-20T10:00:00Z",
  },
  {
    id: "2",
    companyName: "Widgets Inc",
    email: "info@widgets.com",
    phone: null,
    message: "Requesting samples of dried fruits.",
    status: "Pending",
    createdAt: "2024-05-18T14:30:00Z",
  },
  {
    id: "3",
    companyName: "Global Foods",
    email: "sales@globalfoods.net",
    phone: "+9876543210",
    message: "Inquiry about partnership opportunities.",
    status: "Resolved",
    createdAt: "2024-05-15T09:15:00Z",
  },
]

// Helper to simulate API delay
const simulateDelay = (ms = 700) => new Promise((resolve) => setTimeout(resolve, ms))

// Generic API response type
interface ApiResponse<T> {
  data: T | null
  error: string | null
  loading: boolean
  total?: number
  totalPages?: number
  currentPage?: number
}

// --- API Functions ---

// Products API
export const apiGetProducts = async (
  page = 1,
  limit = 9,
  searchTerm = "",
  categoryId = "all",
  sortBy = "name",
  isFeatured = false,
): Promise<ApiResponse<typeof mockProducts>> => {
  await simulateDelay()
  try {
    const filtered = mockProducts.filter((product) => {
      const matchesSearch =
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesCategory = categoryId === "all" || product.category.id === categoryId
      const matchesFeatured = !isFeatured || product.isFeatured
      return matchesSearch && matchesCategory && matchesFeatured
    })

    filtered.sort((a, b) => {
      if (sortBy === "name") {
        return a.name.localeCompare(b.name)
      }
      if (sortBy === "featured") {
        return b.isFeatured ? -1 : a.isFeatured ? 1 : 0 // Featured first
      }
      return 0
    })

    const total = filtered.length
    const totalPages = Math.ceil(total / limit)
    const startIndex = (page - 1) * limit
    const endIndex = startIndex + limit
    const paginated = filtered.slice(startIndex, endIndex)

    return {
      data: paginated,
      total,
      totalPages,
      currentPage: page,
      error: null,
      loading: false,
    }
  } catch (err) {
    console.error("API Error:", err)
    return { data: null, error: "Failed to fetch products.", loading: false }
  }
}

export const apiGetProductById = async (id: string): Promise<ApiResponse<(typeof mockProducts)[0]>> => {
  await simulateDelay()
  try {
    const product = mockProducts.find((p) => p.id === id)
    if (product) {
      return { data: product, error: null, loading: false }
    }
    return { data: null, error: "Product not found.", loading: false }
  } catch (err) {
    console.error("API Error:", err)
    return { data: null, error: "Failed to fetch product.", loading: false }
  }
}

export const apiCreateProduct = async (productData: any): Promise<ApiResponse<(typeof mockProducts)[0]>> => {
  await simulateDelay()
  try {
    const newProduct = {
      id: String(mockProducts.length + 1),
      createdAt: new Date().toISOString().split("T")[0],
      ...productData,
    }
    mockProducts.push(newProduct) // Add to mock data
    return { data: newProduct, error: null, loading: false }
  } catch (err) {
    console.error("API Error:", err)
    return { data: null, error: "Failed to create product.", loading: false }
  }
}

export const apiUpdateProduct = async (
  id: string,
  productData: any,
): Promise<ApiResponse<(typeof mockProducts)[0]>> => {
  await simulateDelay()
  try {
    const index = mockProducts.findIndex((p) => p.id === id)
    if (index !== -1) {
      const updatedProduct = { ...mockProducts[index], ...productData, id }
      mockProducts[index] = updatedProduct
      return { data: updatedProduct, error: null, loading: false }
    }
    return { data: null, error: "Product not found for update.", loading: false }
  } catch (err) {
    console.error("API Error:", err)
    return { data: null, error: "Failed to update product.", loading: false }
  }
}

export const apiDeleteProduct = async (id: string): Promise<ApiResponse<boolean>> => {
  await simulateDelay()
  try {
    const initialLength = mockProducts.length
    const newProducts = mockProducts.filter((p) => p.id !== id)
    if (newProducts.length < initialLength) {
      // Update the original mockProducts array
      mockProducts.splice(0, mockProducts.length, ...newProducts)
      return { data: true, error: null, loading: false }
    }
    return { data: false, error: "Product not found for deletion.", loading: false }
  } catch (err) {
    console.error("API Error:", err)
    return { data: null, error: "Failed to delete product.", loading: false }
  }
}

// Categories API
export const apiGetCategories = async (
  page = 1,
  limit = 9,
  searchTerm = "",
): Promise<ApiResponse<typeof mockCategories>> => {
  await simulateDelay()
  try {
    const categoriesWithProductCount = mockCategories.map((cat) => ({
      ...cat,
      productCount: mockProducts.filter((p) => p.category.id === cat.id).length,
    }))

    const filtered = categoriesWithProductCount.filter((category) =>
      category.name.toLowerCase().includes(searchTerm.toLowerCase()),
    )

    const total = filtered.length
    const totalPages = Math.ceil(total / limit)
    const startIndex = (page - 1) * limit
    const endIndex = startIndex + limit
    const paginated = filtered.slice(startIndex, endIndex)

    return {
      data: paginated,
      total,
      totalPages,
      currentPage: page,
      error: null,
      loading: false,
    }
  } catch (err) {
    console.error("API Error:", err)
    return { data: null, error: "Failed to fetch categories.", loading: false }
  }
}

export const apiGetCategoryBySlug = async (slug: string): Promise<ApiResponse<(typeof mockCategories)[0]>> => {
  await simulateDelay()
  try {
    const category = mockCategories.find((c) => c.slug === slug)
    if (category) {
      return { data: category, error: null, loading: false }
    }
    return { data: null, error: "Category not found.", loading: false }
  } catch (err) {
    console.error("API Error:", err)
    return { data: null, error: "Failed to fetch category.", loading: false }
  }
}

export const apiCreateCategory = async (categoryData: any): Promise<ApiResponse<(typeof mockCategories)[0]>> => {
  await simulateDelay()
  try {
    const newCategory = { id: String(mockCategories.length + 1), productCount: 0, ...categoryData }
    mockCategories.push(newCategory) // Add to mock data
    return { data: newCategory, error: null, loading: false }
  } catch (err) {
    console.error("API Error:", err)
    return { data: null, error: "Failed to create category.", loading: false }
  }
}

export const apiUpdateCategory = async (
  id: string,
  categoryData: any,
): Promise<ApiResponse<(typeof mockCategories)[0]>> => {
  await simulateDelay()
  try {
    const index = mockCategories.findIndex((c) => c.id === id)
    if (index !== -1) {
      const updatedCategory = { ...mockCategories[index], ...categoryData, id }
      mockCategories[index] = updatedCategory
      return { data: updatedCategory, error: null, loading: false }
    }
    return { data: null, error: "Category not found for update.", loading: false }
  } catch (err) {
    console.error("API Error:", err)
    return { data: null, error: "Failed to update category.", loading: false }
  }
}

export const apiDeleteCategory = async (id: string): Promise<ApiResponse<boolean>> => {
  await simulateDelay()
  try {
    const initialLength = mockCategories.length
    const newCategories = mockCategories.filter((c) => c.id !== id)
    if (newCategories.length < initialLength) {
      mockCategories.splice(0, mockCategories.length, ...newCategories)
      return { data: true, error: null, loading: false }
    }
    return { data: false, error: "Category not found for deletion.", loading: false }
  } catch (err) {
    console.error("API Error:", err)
    return { data: null, error: "Failed to delete category.", loading: false }
  }
}

// Users API
export const apiGetUsers = async (page = 1, limit = 10, searchTerm = ""): Promise<ApiResponse<typeof mockUsers>> => {
  await simulateDelay()
  try {
    const filtered = mockUsers.filter(
      (user) =>
        user.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(searchTerm.toLowerCase()),
    )

    const total = filtered.length
    const totalPages = Math.ceil(total / limit)
    const startIndex = (page - 1) * limit
    const endIndex = startIndex + limit
    const paginated = filtered.slice(startIndex, endIndex)

    return {
      data: paginated,
      total,
      totalPages,
      currentPage: page,
      error: null,
      loading: false,
    }
  } catch (err) {
    console.error("API Error:", err)
    return { data: null, error: "Failed to fetch users.", loading: false }
  }
}

export const apiGetUserById = async (id: string): Promise<ApiResponse<(typeof mockUsers)[0]>> => {
  await simulateDelay()
  try {
    const user = mockUsers.find((u) => u.id === id)
    if (user) {
      return { data: user, error: null, loading: false }
    }
    return { data: null, error: "User not found.", loading: false }
  } catch (err) {
    console.error("API Error:", err)
    return { data: null, error: "Failed to fetch user.", loading: false }
  }
}

export const apiCreateUser = async (userData: any): Promise<ApiResponse<(typeof mockUsers)[0]>> => {
  await simulateDelay()
  try {
    const newUser = {
      id: String(mockUsers.length + 1),
      createdAt: new Date().toISOString(),
      lastLogin: new Date().toISOString(),
      ...userData,
    }
    mockUsers.push(newUser) // Add to mock data
    return { data: newUser, error: null, loading: false }
  } catch (err) {
    console.error("API Error:", err)
    return { data: null, error: "Failed to create user.", loading: false }
  }
}

export const apiUpdateUser = async (id: string, userData: any): Promise<ApiResponse<(typeof mockUsers)[0]>> => {
  await simulateDelay()
  try {
    const index = mockUsers.findIndex((u) => u.id === id)
    if (index !== -1) {
      const updatedUser = { ...mockUsers[index], ...userData, id }
      mockUsers[index] = updatedUser
      return { data: updatedUser, error: null, loading: false }
    }
    return { data: null, error: "User not found for update.", loading: false }
  } catch (err) {
    console.error("API Error:", err)
    return { data: null, error: "Failed to update user.", loading: false }
  }
}

export const apiDeleteUser = async (id: string): Promise<ApiResponse<boolean>> => {
  await simulateDelay()
  try {
    const initialLength = mockUsers.length
    const newUsers = mockUsers.filter((u) => u.id !== id)
    if (newUsers.length < initialLength) {
      mockUsers.splice(0, mockUsers.length, ...newUsers)
      return { data: true, error: null, loading: false }
    }
    return { data: false, error: "User not found for deletion.", loading: false }
  } catch (err) {
    console.error("API Error:", err)
    return { data: null, error: "Failed to delete user.", loading: false }
  }
}

// Contacts API
export const apiGetContacts = async (
  page = 1,
  limit = 10,
  searchTerm = "",
  status = "all",
): Promise<ApiResponse<typeof mockContacts>> => {
  await simulateDelay()
  try {
    const filtered = mockContacts.filter((contact) => {
      const matchesSearch =
        contact.companyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        contact.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (contact.message && contact.message.toLowerCase().includes(searchTerm.toLowerCase()))
      const matchesStatus = status === "all" || contact.status === status
      return matchesSearch && matchesStatus
    })

    const total = filtered.length
    const totalPages = Math.ceil(total / limit)
    const startIndex = (page - 1) * limit
    const endIndex = startIndex + limit
    const paginated = filtered.slice(startIndex, endIndex)

    return {
      data: paginated,
      total,
      totalPages,
      currentPage: page,
      error: null,
      loading: false,
    }
  } catch (err) {
    console.error("API Error:", err)
    return { data: null, error: "Failed to fetch contacts.", loading: false }
  }
}

export const apiUpdateContactStatus = async (
  id: string,
  newStatus: string,
): Promise<ApiResponse<(typeof mockContacts)[0]>> => {
  await simulateDelay()
  try {
    const index = mockContacts.findIndex((c) => c.id === id)
    if (index !== -1) {
      mockContacts[index].status = newStatus
      return { data: mockContacts[index], error: null, loading: false }
    }
    return { data: null, error: "Contact not found for update.", loading: false }
  } catch (err) {
    console.error("API Error:", err)
    return { data: null, error: "Failed to update contact status.", loading: false }
  }
}

export const apiDeleteContact = async (id: string): Promise<ApiResponse<boolean>> => {
  await simulateDelay()
  try {
    const initialLength = mockContacts.length
    const newContacts = mockContacts.filter((c) => c.id !== id)
    if (newContacts.length < initialLength) {
      mockContacts.splice(0, mockContacts.length, ...newContacts)
      return { data: true, error: null, loading: false }
    }
    return { data: false, error: "Contact not found for deletion.", loading: false }
  } catch (err) {
    console.error("API Error:", err)
    return { data: null, error: "Failed to delete contact.", loading: false }
  }
}

export const apiSubmitContactForm = async (formData: any): Promise<ApiResponse<any>> => {
  await simulateDelay()
  try {
    const newContact = {
      id: String(mockContacts.length + 1),
      status: "New",
      createdAt: new Date().toISOString(),
      ...formData,
    }
    mockContacts.push(newContact)
    return { data: newContact, error: null, loading: false }
  } catch (err) {
    console.error("API Error:", err)
    return { data: null, error: "Failed to submit contact form.", loading: false }
  }
}

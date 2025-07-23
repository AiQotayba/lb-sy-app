// Simple mock API for users

let mockUsers = [
  {
    id: "1",
    username: "admin",
    email: "admin@example.com",
    role: "admin",
    isActive: true,
    lastLogin: new Date().toISOString(),
    createdAt: new Date().toISOString(),
  },
  {
    id: "2",
    username: "editor",
    email: "editor@example.com",
    role: "editor",
    isActive: true,
    lastLogin: new Date().toISOString(),
    createdAt: new Date().toISOString(),
  },
]

export async function apiGetUsers(page = 1, limit = 10, search = "") {
  let filtered = mockUsers.filter(u =>
    u.username.includes(search) || u.email.includes(search)
  )
  const totalPages = Math.ceil(filtered.length / limit)
  const start = (page - 1) * limit
  const end = start + limit
  return {
    data: filtered.slice(start, end),
    totalPages,
  }
}

export async function apiDeleteUser(userId) {
  mockUsers = mockUsers.filter(u => u.id !== userId)
  return { data: true }
}

"use client"

import { useAppDispatch } from "@/hooks/useAppDispatch"
import { safeToast } from "@/lib/utils"
import type { RootState } from "@/store"
import { logout, selectCurrentToken, selectCurrentUser, selectIsLoading, setCredentials, setLoading } from "@/store/slices/authSlice"
import { useRouter } from "next/navigation"
import type React from "react"
import { createContext, useContext, useEffect } from "react"
import { useSelector } from "react-redux"

interface AuthContextType {
  user: ReturnType<typeof selectCurrentUser>
  token: ReturnType<typeof selectCurrentToken>
  login: (username: string, password: string) => Promise<void>
  logout: () => void
  isLoading: ReturnType<typeof selectIsLoading>
  refreshToken: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const dispatch = useAppDispatch()
  const user = useSelector((state: RootState) => selectCurrentUser(state))
  const token = useSelector((state: RootState) => selectCurrentToken(state))
  const isLoading = useSelector((state: RootState) => selectIsLoading(state))
  const router = useRouter()

  const getStoredToken = () => {
    if (typeof window === "undefined") return null
    return localStorage.getItem("token")
  }

  const getStoredUser = () => {
    if (typeof window === "undefined") return null
    const storedUser = localStorage.getItem("user")
    return storedUser ? JSON.parse(storedUser) : null
  }

  const validateToken = async (token: string) => {
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_API}/admin/auth/profile`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      return res.ok
    } catch {
      return false
    }
  }

  const refreshToken = async () => {
    try {
      const storedToken = getStoredToken()
      if (!storedToken) return

      const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_API}/admin/auth/refresh`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${storedToken}`,
        },
      })

      if (!res.ok) throw new Error("Failed to refresh token")

      const { data } = await res.json()
      localStorage.setItem("token", data.tokens.accessToken)
      dispatch(setCredentials({ user: getStoredUser()!, token: data.tokens.accessToken }))
      return data.tokens.accessToken
    } catch (error) {
      console.error("Token refresh failed:", error)
      handleLogout()
    }
  }

  const handleLogout = () => {
    try {
      // Call logout endpoint
      const storedToken = getStoredToken()
      if (storedToken) {
        fetch(`${process.env.NEXT_PUBLIC_BASE_API}/admin/auth/logout`, {
          method: "POST",
          headers: {
            Authorization: `Bearer ${storedToken}`,
          },
        }).catch(console.error)
      }
    } catch (error) {
      console.error("Logout failed:", error)
    } finally {
      // Clear local storage and state
      localStorage.removeItem("token")
      localStorage.removeItem("user")
      dispatch(logout())
      router.push("/login")
    }
  }

  useEffect(() => {
    const initializeAuth = async () => {
      try {
        const storedToken = getStoredToken()
        const storedUser = getStoredUser()

        if (storedToken && storedUser) {
          const isValid = await validateToken(storedToken)
          if (isValid) {
            dispatch(setCredentials({ user: storedUser, token: storedToken }))
          } else {
            // Try to refresh the token
            const newToken = await refreshToken()
            if (newToken) {
              dispatch(setCredentials({ user: storedUser, token: newToken }))
            } else {
              handleLogout()
            }
          }
        }
      } catch (error) {
        console.error("Auth initialization failed:", error)
        handleLogout()
      } finally {
        dispatch(setLoading(false))
      }
    }

    initializeAuth()
  }, [dispatch])

  const login = async (username: string, password: string) => {
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_API}/admin/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username, password }),
      })

      if (!res.ok) {
        const error = await res.json()
        throw new Error(error.message || "Login failed")
      }

      const { data } = await res.json()
      localStorage.setItem("token", data.tokens.accessToken)
      localStorage.setItem("user", JSON.stringify(data.user))
      const body = { user: data.user, token: data.tokens.accessToken }
      dispatch(setCredentials(body))
      safeToast('success', "تم تسجيل الدخول بنجاح")
    } catch (error) {
      safeToast('error', error instanceof Error ? error.message : "Login failed")
      throw error
    }
  }

  return (
    <AuthContext.Provider value={{ user, token, login, logout: handleLogout, isLoading, refreshToken }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}

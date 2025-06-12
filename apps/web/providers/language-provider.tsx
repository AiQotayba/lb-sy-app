"use client"

import type React from "react"

import { createContext, useContext, useEffect, useState } from "react"

type Language = "en" | "ar"

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  toggleLanguage: () => void
  t: (key: string, fallback: string) => string
}

const translations = {
  en: {
    "login.title": "Sign in to your account",
    "login.subtitle": "Access your admin dashboard",
    "login.welcome": "Welcome Back",
    "login.description": "Enter your credentials to access the admin panel",
    "login.username": "Username",
    "login.password": "Password",
    "login.signIn": "Sign In",
    "login.usernamePlaceholder": "Enter your username",
    "login.passwordPlaceholder": "Enter your password",
    "login.demoCredentials": "Demo credentials:",
    "dashboard.title": "Dashboard",
    "dashboard.welcome": "Welcome to Admin Dashboard",
    "nav.dashboard": "Dashboard",
    "nav.products": "Products",
    "nav.categories": "Categories",
    "nav.contacts": "Contacts",
    "nav.users": "Users",
    "nav.logout": "Logout",
  },
  ar: {
    "login.title": "تسجيل الدخول إلى حسابك",
    "login.subtitle": "الوصول إلى لوحة التحكم الإدارية",
    "login.welcome": "مرحباً بعودتك",
    "login.description": "أدخل بيانات الاعتماد للوصول إلى لوحة الإدارة",
    "login.username": "اسم المستخدم",
    "login.password": "كلمة المرور",
    "login.signIn": "تسجيل الدخول",
    "login.usernamePlaceholder": "أدخل اسم المستخدم",
    "login.passwordPlaceholder": "أدخل كلمة المرور",
    "login.demoCredentials": "بيانات التجربة:",
    "dashboard.title": "لوحة التحكم",
    "dashboard.welcome": "مرحباً بك في لوحة التحكم الإدارية",
    "nav.dashboard": "لوحة التحكم",
    "nav.products": "المنتجات",
    "nav.categories": "الفئات",
    "nav.contacts": "الرسائل",
    "nav.users": "المستخدمين",
    "nav.logout": "تسجيل الخروج",
  },
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>("en")

  useEffect(() => {
    const savedLang = localStorage.getItem("language") as Language
    if (savedLang && (savedLang === "en" || savedLang === "ar")) {
      setLanguage(savedLang)
      document.documentElement.lang = savedLang
      document.documentElement.dir = savedLang === "ar" ? "rtl" : "ltr"
    }
  }, [])

  const handleSetLanguage = (lang: Language) => {
    setLanguage(lang)
    localStorage.setItem("language", lang)
    document.documentElement.lang = lang
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr"
  }

  const toggleLanguage = () => {
    const newLang = language === "en" ? "ar" : "en"
    handleSetLanguage(newLang)
  }

  const t = (key: string, fallback: string) => {
    return translations[language][key as keyof (typeof translations)["en"]] || fallback
  }

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage: handleSetLanguage,
        toggleLanguage,
        t,
      }}
    >
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider")
  }
  return context
}

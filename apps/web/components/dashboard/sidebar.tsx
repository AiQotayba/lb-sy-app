"use client"

import { cn } from "@/lib/utils"
import { FolderOpen, LayoutDashboard, MessageSquare, Package, Users } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"

const navigation = [
  { name: "لوحة التحكم", href: "/dashboard", icon: LayoutDashboard },
  { name: "المنتجات", href: "/dashboard/products", icon: Package },
  { name: "التصنيفات", href: "/dashboard/categories", icon: FolderOpen },
  { name: "التواصل", href: "/dashboard/contacts", icon: MessageSquare },
  { name: "المستخدمين", href: "/dashboard/users", icon: Users },
  // { name: "الإعدادات", href: "/dashboard/settings", icon: Settings },
]

export function DashboardSidebar({ view = false }: any) {
  const pathname = usePathname()

  return (
    <div className={`${!view && "hidden"} lg:fixed lg:inset-y-0 lg:z-50 lg:flex lg:w-64 lg:!flex-col`}>
      <div className="flex grow !flex-col gap-y-5 overflow-y-auto bg-white px-6 shadow-sm">
        {!view && <div className="flex !flex-col shrink-0 py-4 items-center">
          {/* logo */}
          <Image src="/images/al-louzi-barakat-logo.png" alt="logo" width={100} height={100} />
          <h1 className="text-xl font-bold text-red-500">Al-Louzi & Barakat admin</h1>
        </div>
        }
        <nav className="flex flex-1 flex-col">
          <ul role="list" className="flex flex-1 !flex-col gap-y-7 !gap-2 -mx-2 space-y-1">
            {navigation.map((item) => {
              const Icon = item.icon
              return (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className={cn(
                      pathname === item.href
                        ? "bg-gray-50 text-blue-600"
                        : "text-gray-700 hover:text-blue-600 hover:bg-gray-50",
                      "group flex gap-x-3 rounded-md p-2 text-sm leading-6 font-semibold text-start !flex-row",
                    )}
                  >
                    <Icon
                      className={cn(
                        pathname === item.href ? "text-blue-600" : "text-gray-400 group-hover:text-blue-600",
                        "h-6 w-6 shrink-0",
                      )}
                      aria-hidden="true"
                    />
                    {item.name}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>
      </div>
    </div>
  )
}

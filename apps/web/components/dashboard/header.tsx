"use client"

import { useAuth } from "@/components/providers/auth-provider"
import { Button } from "@/components/ui/button"
import { LogOut, Menu } from "lucide-react"
import { useTranslations } from "next-intl"
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover"
import { DashboardSidebar } from "./sidebar"

export function DashboardHeader() {
  const { user, logout } = useAuth()
  const t = useTranslations('navigation')

  return (
    <div className="sticky top-0 z-40 flex h-16 shrink-0 items-center gap-x-4 border-b border-gray-200 bg-white px-4 shadow-sm sm:gap-x-6 sm:px-6 lg:px-8">
      <div className="flex flex-1 items-center justify-between gap-x-4 self-stretch lg:gap-x-6">
        <Popover>
          <PopoverTrigger asChild>
            <div>
              <Button variant="outline" className="md:hidden">
                <Menu className="w-10 h-10" />
              </Button>
            </div>
          </PopoverTrigger>
          <PopoverContent>
            <DashboardSidebar view />
          </PopoverContent>
        </Popover>
        <div className="flex items-center  gap-x-4 lg:gap-x-6">

          <div className="hidden lg:block lg:h-6 lg:w-px lg:bg-gray-200" />


          <div className="flex items-center gap-x-4">
            <span className="text-sm font-medium text-gray-700">{user?.username}</span>
            <Button variant="outline" size="sm" onClick={logout} className="flex items-center gap-2">
              <LogOut className="h-4 w-4" />
              تسجيل خروج
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

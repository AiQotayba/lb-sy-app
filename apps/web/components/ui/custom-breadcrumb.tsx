import { cn } from "@/lib/utils"
import { ChevronRight } from "lucide-react"
import Link from "next/link"

export interface BreadcrumbItem {
    label: string
    href?: string
}

interface BreadcrumbProps {
    items: BreadcrumbItem[]
    className?: string
}

export function CustomBreadcrumb({ items, className }: BreadcrumbProps) {
    return (
        <nav aria-label="Breadcrumb" className={cn("flex items-center gap-2 text-sm text-gray-600", className)}>
            {items.map((item, index) => {
                const isLast = index === items.length - 1

                return (
                    <div key={item.label} className="flex items-center gap-2">
                        {index > 0 && (
                            <ChevronRight className="h-4 w-4 text-gray-400" aria-hidden="true" />
                        )}
                        {item.href && !isLast ? (
                            <Link
                                href={item.href}
                                className="hover:text-blue-600 transition-colors"
                                aria-current={isLast ? "page" : undefined}
                            >
                                {item.label}
                            </Link>
                        ) : (
                            <span className={cn("text-gray-900", isLast && "font-medium")}>
                                {item.label}
                            </span>
                        )}
                    </div>
                )
            })}
        </nav>
    )
}
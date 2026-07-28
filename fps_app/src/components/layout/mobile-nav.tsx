"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useSession, signOut } from "next-auth/react"
import { LayoutDashboard, Monitor, ArrowUpCircle, Home, LogOut } from "lucide-react"
import { cn } from "@/lib/utils"

export function MobileNav() {
  const pathname = usePathname()
  const { data: session } = useSession()
  const isAdmin = session?.user?.role === "ADMIN"

  const links = [
    { href: "/", label: "Home", icon: Home },
    {
      href: isAdmin ? "/admin" : "/dashboard",
      label: "Dashboard",
      icon: LayoutDashboard,
    },
    { href: "/my-pc", label: "My PC", icon: Monitor },
    { href: "/upgrade-planner", label: "Upgrade", icon: ArrowUpCircle },
  ]

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 md:hidden border-t border-outline-variant bg-surface-container">
      <div className="flex items-center justify-around px-2 py-1">
        {links.map((link) => {
          const isActive =
            link.href === "/"
              ? pathname === "/"
              : pathname === link.href || pathname.startsWith(link.href + "/")
          const Icon = link.icon
          return (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "flex flex-col items-center gap-0.5 rounded-lg px-3 py-1.5 text-[10px] transition-colors min-w-0",
                isActive
                  ? "text-primary-container"
                  : "text-on-surface-variant hover:text-on-surface",
              )}
            >
              <Icon className="size-5" />
              {link.label}
            </Link>
          )
        })}
        <button
          onClick={() => signOut({ callbackUrl: "/" })}
          className="flex flex-col items-center gap-0.5 rounded-lg px-3 py-1.5 text-[10px] text-on-surface-variant hover:text-on-surface transition-colors"
        >
          <LogOut className="size-5" />
          Sign Out
        </button>
      </div>
    </nav>
  )
}

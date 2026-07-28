"use client"

import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { signOut, useSession } from "next-auth/react"
import {
   LayoutDashboard,
  Monitor,
  ArrowUpCircle,
  LogOut,
  Shield,
  Home,
} from "lucide-react"
import { cn } from "@/lib/utils"

export function Sidebar() {
  const pathname = usePathname()
  const { data: session } = useSession()
  const isAdmin = session?.user?.role === "ADMIN"

  const links = [
    { href: "/", label: "Home", icon: Home },
    {
      href: isAdmin ? "/admin" : "/dashboard",
      label: isAdmin ? "Admin Panel" : "Dashboard",
      icon: isAdmin ? Shield : LayoutDashboard,
    },
    { href: "/my-pc", label: "My PC", icon: Monitor },
    { href: "/upgrade-planner", label: "Upgrade Planner", icon: ArrowUpCircle },
  ]

  const isActiveLink = (href: string) => {
    if (href === "/") return pathname === "/"
    if (isAdmin && href === "/admin") return pathname.startsWith("/admin")
    return pathname === href || pathname.startsWith(href + "/")
  }

  return (
    <aside className="hidden md:flex w-64 flex-col border-r border-outline-variant bg-surface-container">
      <div className="flex items-center gap-3 px-5 py-5 border-b border-outline-variant/50">
        <Image
          src="/icon.png"
          alt="FPS Logo"
          width={28}
          height={28}
          className="rounded shrink-0"
        />
        <div className="flex flex-col leading-tight">
          <span className="text-sm font-bold text-foreground">FPS</span>
          <span className="text-[10px] text-on-surface-variant tracking-wide">Performance Analyzer</span>
        </div>
      </div>

      <nav className="flex flex-col gap-0.5 p-3 flex-1">
        <p className="text-label-caps text-on-surface-variant px-3 pt-2 pb-1.5">NAVIGATION</p>
        {links.map((link) => {
          const isActive = isActiveLink(link.href)
          const Icon = link.icon
          return (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-all",
                isActive
                  ? "bg-primary-container/10 text-primary-container font-medium"
                  : "text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high",
              )}
            >
              <Icon className={cn("size-4 shrink-0", isActive && "text-primary-container")} />
              {link.label}
            </Link>
          )
        })}
      </nav>

      <div className="p-3 border-t border-outline-variant/50">
        <button
          onClick={() => signOut({ callbackUrl: "/" })}
          className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high transition-colors"
        >
          <LogOut className="size-4 shrink-0" />
          Sign Out
        </button>
      </div>
    </aside>
  )
}

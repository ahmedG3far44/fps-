import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { cn } from "@/lib/utils"
import { redirect } from "next/navigation"
import Link from "next/link"
import {
  Monitor,
  Cpu,
  Gamepad2,
  MessageSquareText,
  Clock,
  ArrowRight,
  ArrowUpCircle,
  Zap,
  Search,
} from "lucide-react"
import { RegionSelector } from "@/components/region-selector"

export const dynamic = "force-dynamic"

export default async function DashboardPage() {
  const session = await auth()
  if (!session?.user) redirect("/login")
  if (session.user.role === "ADMIN") redirect("/admin")

  const dbUser = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: { onboarded: true },
  })
  if (!dbUser?.onboarded) redirect("/onboarding")

  let hardware: { cpu: string | null; gpu: string | null; ramGB: number | null } | null = null
  let recentSearches: { id: string; query: string; createdAt: Date }[] = []
  let stats: { searchCount: number; aiCount: number } = { searchCount: 0, aiCount: 0 }

  try {
    hardware = await prisma.hardware.findUnique({
      where: { userId: session.user.id },
    })
  } catch {
    // hardware not set up
  }

  try {
    recentSearches = await prisma.searchHistory.findMany({
      where: { userId: session.user.id },
      orderBy: { createdAt: "desc" },
      take: 6,
    })
  } catch {
    // no searches yet
  }

  try {
    const counts = await prisma.user.findUnique({
      where: { id: session.user.id },
      select: {
        _count: { select: { searchHistory: true, aiConversations: true } },
      },
    })
    stats = {
      searchCount: counts?._count.searchHistory ?? 0,
      aiCount: counts?._count.aiConversations ?? 0,
    }
  } catch {
    // counts unavailable
  }

  return (
    <div className="p-4 md:p-8 space-y-6 md:space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-headline-md">Dashboard</h1>
          <p className="text-body-lg text-on-surface-variant mt-0.5">
            Welcome back, {session.user.name || "Gamer"}
          </p>
        </div>
        <Link
          href="/games"
          className="kinetic-btn-primary inline-flex items-center gap-2 px-4 py-2 text-sm shrink-0"
        >
          <Search className="size-4" />
          Browse Games
        </Link>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
        <StatCard
          icon={Gamepad2}
          value={stats.searchCount}
          label="Games Searched"
          accent="text-primary-container"
        />
        <StatCard
          icon={MessageSquareText}
          value={stats.aiCount}
          label="AI Chats"
          accent="text-secondary-container"
        />
        <StatCard
          icon={Cpu}
          value={hardware?.cpu ? "Active" : "Not Set"}
          label="Hardware Profile"
          accent="text-hardware-cpu"
          mono={false}
        />
        <StatCard
          icon={Monitor}
          value={hardware?.gpu ? "Ready" : "Pending"}
          label="Gaming Readiness"
          accent={hardware?.gpu ? "text-fps-excellent" : "text-on-surface-variant"}
          mono={false}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
        <HardwareCard hardware={hardware} />

        <div className="kinetic-card p-4 md:p-5">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2 text-label-caps text-on-surface-variant">
              <Clock className="size-3.5" />
              RECENT SEARCHES
            </div>
            {recentSearches.length > 0 && (
              <Link
                href="/history"
                className="text-xs text-primary-container hover:underline"
              >
                View all
              </Link>
            )}
          </div>
          {recentSearches.length > 0 ? (
            <div className="space-y-1">
              {recentSearches.map((search) => (
                <Link
                  key={search.id}
                  href={`/games/${encodeURIComponent(search.query.toLowerCase().replace(/\s+/g, "-"))}`}
                  className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-on-surface hover:bg-surface-container-high transition-colors group"
                >
                  <Search className="size-3.5 text-on-surface-variant shrink-0" />
                  <span className="truncate flex-1">{search.query}</span>
                  <span className="text-[11px] text-on-surface-variant shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
                    <ArrowRight className="size-3.5" />
                  </span>
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <Search className="size-8 text-on-surface-variant/40 mx-auto mb-2" />
              <p className="text-sm text-on-surface-variant">No games searched yet</p>
              <Link
                href="/games"
                className="inline-flex items-center gap-1 mt-3 text-sm text-primary-container hover:underline"
              >
                Start browsing games <ArrowRight className="size-3.5" />
              </Link>
            </div>
          )}
        </div>
      </div>

      <QuickActions />

      <RegionSelector />
    </div>
  )
}

function StatCard({
  icon: Icon,
  value,
  label,
  accent,
  mono = true,
}: {
  icon: React.ComponentType<{ className?: string }>
  value: string | number
  label: string
  accent: string
  mono?: boolean
}) {
  return (
    <div className="kinetic-card p-4 md:p-5">
      <div className="flex items-center gap-2 mb-3">
        <Icon className={cn("size-4", accent)} />
      </div>
      <p className={cn(mono ? "text-data-mono-lg" : "text-headline-sm", accent)}>
        {value}
      </p>
      <p className="text-label-caps text-on-surface-variant mt-1">{label}</p>
    </div>
  )
}

function HardwareCard({
  hardware,
}: {
  hardware: { cpu: string | null; gpu: string | null; ramGB: number | null } | null
}) {
  return (
    <div className="kinetic-card p-4 md:p-5">
      <div className="flex items-center gap-2 text-label-caps text-on-surface-variant mb-4">
        <Monitor className="size-3.5" />
        HARDWARE PROFILE
      </div>
      {hardware ? (
        <div className="space-y-2.5">
          <div className="flex items-center gap-3 rounded-lg bg-surface-container-low px-3 py-2.5">
            <Cpu className="size-4 text-hardware-cpu shrink-0" />
            <div className="min-w-0">
              <p className="text-label-caps text-hardware-cpu">CPU</p>
              <p className="text-sm text-on-surface truncate">{hardware.cpu || "Not specified"}</p>
            </div>
          </div>
          <div className="flex items-center gap-3 rounded-lg bg-surface-container-low px-3 py-2.5">
            <Monitor className="size-4 text-hardware-gpu shrink-0" />
            <div className="min-w-0">
              <p className="text-label-caps text-hardware-gpu">GPU</p>
              <p className="text-sm text-on-surface truncate">{hardware.gpu || "Not specified"}</p>
            </div>
          </div>
          <div className="flex items-center gap-3 rounded-lg bg-surface-container-low px-3 py-2.5">
            <Zap className="size-4 text-hardware-vram shrink-0" />
            <div className="min-w-0">
              <p className="text-label-caps text-hardware-vram">RAM</p>
              <p className="text-sm text-on-surface truncate">{hardware.ramGB ? `${hardware.ramGB} GB` : "Not specified"}</p>
            </div>
          </div>
          <Link
            href="/my-pc"
            className="flex items-center justify-center gap-2 rounded-lg px-3 py-2.5 text-sm text-primary-container hover:bg-primary-container/5 transition-colors mt-1"
          >
            Update hardware <ArrowRight className="size-3.5" />
          </Link>
        </div>
      ) : (
        <div className="text-center py-8">
          <Monitor className="size-8 text-on-surface-variant/40 mx-auto mb-2" />
          <p className="text-sm text-on-surface-variant mb-1">No hardware profile yet</p>
          <p className="text-xs text-on-surface-variant/60 mb-4">
            Set up your PC specs to see performance predictions
          </p>
          <Link
            href="/my-pc"
            className="kinetic-btn-primary inline-flex items-center gap-2 px-4 py-2 text-sm"
          >
            <Monitor className="size-4" />
            Add your PC
          </Link>
        </div>
      )}
    </div>
  )
}

function QuickActions() {
  return (
    <div>
      <div className="flex items-center gap-2 text-label-caps text-on-surface-variant mb-4">
        <Zap className="size-3.5" />
        QUICK ACTIONS
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
        <Link
          href="/games"
          className="kinetic-card p-4 md:p-5 flex items-center gap-4 hover:border-primary-container/30 transition-colors group"
        >
          <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary-container/10">
            <Search className="size-5 text-primary-container" />
          </div>
          <div className="min-w-0">
            <p className="text-sm font-medium text-on-surface">Browse Games</p>
            <p className="text-xs text-on-surface-variant mt-0.5">Check performance for any game</p>
          </div>
          <ArrowRight className="size-4 text-on-surface-variant ml-auto shrink-0 opacity-0 group-hover:opacity-100 transition-opacity" />
        </Link>
        <Link
          href="/upgrade-planner"
          className="kinetic-card p-4 md:p-5 flex items-center gap-4 hover:border-primary-container/30 transition-colors group"
        >
          <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-secondary-container/10">
            <ArrowUpCircle className="size-5 text-secondary-container" />
          </div>
          <div className="min-w-0">
            <p className="text-sm font-medium text-on-surface">Upgrade Planner</p>
            <p className="text-xs text-on-surface-variant mt-0.5">Find the best upgrades for your budget</p>
          </div>
          <ArrowRight className="size-4 text-on-surface-variant ml-auto shrink-0 opacity-0 group-hover:opacity-100 transition-opacity" />
        </Link>
      </div>
    </div>
  )
}



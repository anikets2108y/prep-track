"use client"

import { useRouter } from "next/router"
import Link from "next/link"
import {
  LayoutDashboard,
  BookOpen,
  BarChart3,
  Settings,
  GraduationCap,
  LogOut,
  User,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { useProgress } from "./progress-context"
import { useAuth } from "./auth-context"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { examSyllabi } from "@/lib/syllabus-data"
import { getOverallProgress } from "@/lib/progress-store"

const navItems = [
  { href: "./", label: "Dashboard", icon: LayoutDashboard },
  { href: "./syllabus/", label: "Syllabus", icon: BookOpen },
  { href: "./analytics/", label: "Analytics", icon: BarChart3 },
  { href: "./settings/", label: "Settings", icon: Settings },
]


export function AppSidebar() {
  const router = useRouter()
  const pathname = router.pathname
  const { exam, examId, setExamId, progress } = useProgress()
  const { user, logout } = useAuth()
  const overallPercent = getOverallProgress(exam, progress)

  return (
    <aside className="hidden md:flex flex-col w-64 bg-sidebar border-r border-sidebar-border min-h-screen">
      {/* Header */}
      <div className="flex items-center gap-3 px-6 py-5 border-b border-sidebar-border">
        <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-sidebar-primary">
          <GraduationCap className="w-5 h-5 text-sidebar-primary-foreground" />
        </div>
        <div>
          <h1 className="text-sm font-semibold text-sidebar-accent-foreground">
            PrepTrack
          </h1>
          <p className="text-xs text-sidebar-foreground">
            JEE / NEET Tracker
          </p>
        </div>
      </div>

      {/* User info */}
      {user && (
        <div className="px-4 py-3 border-b border-sidebar-border">
          <div className="flex items-center gap-2">
            <div className="flex items-center justify-center w-8 h-8 rounded-full bg-sidebar-accent">
              <User className="w-4 h-4 text-sidebar-foreground" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-medium text-sidebar-accent-foreground truncate">
                {user.displayName}
              </p>
              <p className="text-[11px] text-sidebar-foreground truncate">
                @{user.username}
              </p>
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7 text-sidebar-foreground hover:text-sidebar-accent-foreground hover:bg-sidebar-accent"
              onClick={logout}
              title="Sign out"
            >
              <LogOut className="w-3.5 h-3.5" />
            </Button>
          </div>
        </div>
      )}

      {/* Exam selector */}
      <div className="px-4 py-4">
        <label className="text-[11px] font-medium uppercase tracking-wider text-sidebar-foreground mb-2 block">
          Exam
        </label>
        <Select value={examId} onValueChange={setExamId}>
          <SelectTrigger className="bg-sidebar-accent border-sidebar-border text-sidebar-accent-foreground">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {examSyllabi.map((e) => (
              <SelectItem key={e.id} value={e.id}>
                {e.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Progress */}
      <div className="px-4 pb-4">
        <div className="rounded-lg bg-sidebar-accent p-3">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-medium text-sidebar-accent-foreground">
              Overall Progress
            </span>
            <span className="text-xs font-semibold text-sidebar-primary">
              {overallPercent}%
            </span>
          </div>
          <div className="h-2 rounded-full bg-sidebar-border overflow-hidden">
            <div
              className="h-full rounded-full bg-sidebar-primary transition-all duration-500"
              style={{ width: `${overallPercent}%` }}
            />
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3">
        <ul className="flex flex-col gap-1">
          {navItems.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href)
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                    isActive
                      ? "bg-sidebar-primary text-sidebar-primary-foreground"
                      : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                  )}
                >
                  <item.icon className="w-4 h-4" />
                  {item.label}
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>

      <div className="px-4 py-4 border-t border-sidebar-border">
        <p className="text-[11px] text-sidebar-foreground text-center">
          PrepTrack v2.0
        </p>
      </div>
    </aside>
  )
}

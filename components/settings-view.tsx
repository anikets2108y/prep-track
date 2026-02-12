"use client"

import { useTheme } from "next-themes"
import { Sun, Moon, Monitor, Trash2, User, Users } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { useProgress } from "./progress-context"
import { useAuth } from "./auth-context"
import { examSyllabi } from "@/lib/syllabus-data"
import { getUsers } from "@/lib/auth-store"
import { cn } from "@/lib/utils"
import { useState } from "react"

export function SettingsView() {
  const { theme, setTheme } = useTheme()
  const { examId, setExamId } = useProgress()
  const { user, logout } = useAuth()
  const [allUsers] = useState(() => getUsers())

  const handleClearData = () => {
    if (
      window.confirm(
        "Are you sure you want to clear all your progress data? This cannot be undone."
      )
    ) {
      const username = user?.username
      if (username) {
        localStorage.removeItem(`preptrack-progress-${username}`)
      }
      window.location.reload()
    }
  }

  const themeOptions = [
    { value: "light", label: "Light", icon: Sun },
    { value: "dark", label: "Dark", icon: Moon },
    { value: "system", label: "System", icon: Monitor },
  ]

  return (
    <div className="flex-1 p-4 md:p-8 pb-24 md:pb-8 overflow-auto">
      <div className="mb-5">
        <h2 className="text-xl md:text-2xl font-bold text-foreground text-balance">
          Settings
        </h2>
        <p className="text-xs md:text-sm text-muted-foreground mt-1">
          Customize your PrepTrack experience
        </p>
      </div>

      <div className="max-w-2xl flex flex-col gap-4 md:gap-6">
        {/* Account */}
        <Card className="bg-card">
          <CardHeader className="p-4 pb-2">
            <CardTitle className="text-xs md:text-sm font-semibold text-foreground">
              Account
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4 pt-2">
            {user && (
              <div className="flex items-center gap-3 mb-4">
                <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary/10">
                  <User className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    {user.displayName}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    @{user.username}
                  </p>
                </div>
              </div>
            )}
            <Button variant="outline" onClick={logout} className="gap-2 text-xs md:text-sm bg-transparent">
              <User className="w-4 h-4" />
              Switch Account / Sign Out
            </Button>
          </CardContent>
        </Card>

        {/* Registered Users */}
        <Card className="bg-card">
          <CardHeader className="p-4 pb-2">
            <CardTitle className="text-xs md:text-sm font-semibold text-foreground flex items-center gap-2">
              <Users className="w-4 h-4" />
              Registered Users
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4 pt-2">
            <p className="text-xs text-muted-foreground mb-3">
              All users registered on this device. Each has separate progress data.
            </p>
            <div className="flex flex-col gap-2">
              {allUsers.map((u) => (
                <div
                  key={u.username}
                  className={cn(
                    "flex items-center gap-3 p-2.5 rounded-lg border",
                    u.username === user?.username
                      ? "border-primary/30 bg-primary/5"
                      : "border-border"
                  )}
                >
                  <div className="flex items-center justify-center w-8 h-8 rounded-full bg-muted">
                    <User className="w-4 h-4 text-muted-foreground" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs md:text-sm font-medium text-foreground truncate">
                      {u.displayName}
                    </p>
                    <p className="text-[11px] text-muted-foreground">
                      @{u.username}
                    </p>
                  </div>
                  {u.username === user?.username && (
                    <span className="text-[10px] font-medium text-primary bg-primary/10 px-2 py-0.5 rounded-full">
                      Active
                    </span>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Exam Selection */}
        <Card className="bg-card">
          <CardHeader className="p-4 pb-2">
            <CardTitle className="text-xs md:text-sm font-semibold text-foreground">
              Exam Selection
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4 pt-2">
            <p className="text-xs text-muted-foreground mb-3">
              Choose the exam you are preparing for.
            </p>
            <Select value={examId} onValueChange={setExamId}>
              <SelectTrigger className="w-full md:w-48">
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
          </CardContent>
        </Card>

        {/* Theme */}
        <Card className="bg-card">
          <CardHeader className="p-4 pb-2">
            <CardTitle className="text-xs md:text-sm font-semibold text-foreground">
              Appearance
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4 pt-2">
            <p className="text-xs text-muted-foreground mb-3">
              Select a theme for the interface.
            </p>
            <div className="grid grid-cols-3 gap-2 md:gap-3">
              {themeOptions.map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => setTheme(opt.value)}
                  className={cn(
                    "flex flex-col items-center gap-1.5 p-3 md:p-4 rounded-lg border-2 transition-colors",
                    theme === opt.value
                      ? "border-primary bg-primary/5"
                      : "border-border hover:border-primary/30"
                  )}
                >
                  <opt.icon
                    className={cn(
                      "w-4 h-4 md:w-5 md:h-5",
                      theme === opt.value
                        ? "text-primary"
                        : "text-muted-foreground"
                    )}
                  />
                  <span
                    className={cn(
                      "text-xs font-medium",
                      theme === opt.value
                        ? "text-foreground"
                        : "text-muted-foreground"
                    )}
                  >
                    {opt.label}
                  </span>
                </button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Danger zone */}
        <Card className="bg-card border-destructive/30">
          <CardHeader className="p-4 pb-2">
            <CardTitle className="text-xs md:text-sm font-semibold text-destructive">
              Danger Zone
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4 pt-2">
            <p className="text-xs text-muted-foreground mb-3">
              Clear all your progress data. This action is irreversible.
            </p>
            <Button
              variant="destructive"
              onClick={handleClearData}
              className="gap-2 text-xs md:text-sm"
            >
              <Trash2 className="w-4 h-4" />
              Clear My Progress
            </Button>
          </CardContent>
        </Card>

        {/* About */}
        <Card className="bg-card">
          <CardHeader className="p-4 pb-2">
            <CardTitle className="text-xs md:text-sm font-semibold text-foreground">
              About
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4 pt-2">
            <div className="flex flex-col gap-1.5 text-xs text-muted-foreground">
              <p>
                <span className="font-medium text-foreground">PrepTrack</span>{" "}
                - JEE / NEET Progress Tracker
              </p>
              <p>Version 2.0.0</p>
              <p>
                Track your exam preparation with detailed syllabus tracking,
                notes, confidence levels, and visual analytics.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

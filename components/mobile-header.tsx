"use client"

import { GraduationCap, LogOut, User } from "lucide-react"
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

export function MobileHeader() {
  const { examId, setExamId } = useProgress()
  const { user, logout } = useAuth()

  return (
    <header className="md:hidden flex items-center justify-between px-3 py-2.5 border-b border-border bg-card">
      <div className="flex items-center gap-2">
        <div className="flex items-center justify-center w-7 h-7 rounded-lg bg-primary">
          <GraduationCap className="w-3.5 h-3.5 text-primary-foreground" />
        </div>
        <div className="flex flex-col">
          <span className="font-semibold text-xs text-foreground leading-tight">
            PrepTrack
          </span>
          {user && (
            <span className="text-[10px] text-muted-foreground leading-tight">
              {user.displayName}
            </span>
          )}
        </div>
      </div>
      <div className="flex items-center gap-1.5">
        <Select value={examId} onValueChange={setExamId}>
          <SelectTrigger className="w-24 h-7 text-[11px]">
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
        <Button
          variant="ghost"
          size="icon"
          className="h-7 w-7"
          onClick={logout}
          title="Sign out"
        >
          <LogOut className="w-3.5 h-3.5" />
        </Button>
      </div>
    </header>
  )
}

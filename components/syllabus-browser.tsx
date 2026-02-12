"use client"

import React from "react"
import { useState } from "react"
import {
  Calculator,
  Atom,
  FlaskConical,
  Dna,
  BookOpen,
  ChevronRight,
  ChevronDown,
  Check,
  RotateCcw,
  Clock,
  Plus,
  Minus,
  StickyNote,
  ChevronUp,
  CircleDot,
} from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { cn } from "@/lib/utils"
import { useProgress } from "./progress-context"
import {
  getSubjectProgress,
  getUnitProgress,
  getChapterProgress,
  getSubjectCompletedCount,
  getSubjectTotalCount,
  formatTime,
  type ConfidenceLevel,
} from "@/lib/progress-store"
import type { Subject, Unit, Chapter } from "@/lib/syllabus-data"

const subjectIcons: Record<string, React.ElementType> = {
  calculator: Calculator,
  atom: Atom,
  "flask-conical": FlaskConical,
  dna: Dna,
}

const confidenceConfig: Record<
  string,
  { label: string; color: string; bg: string }
> = {
  low: { label: "Low", color: "text-destructive", bg: "bg-destructive/15" },
  medium: { label: "Med", color: "text-chart-3", bg: "bg-chart-3/15" },
  high: { label: "High", color: "text-accent", bg: "bg-accent/15" },
}

export function SyllabusBrowser() {
  const { exam, progress } = useProgress()
  const [selectedSubject, setSelectedSubject] = useState<string | null>(null)

  const subject = exam.subjects.find((s) => s.id === selectedSubject)

  return (
    <div className="flex-1 p-4 md:p-8 pb-24 md:pb-8 overflow-auto">
      <div className="mb-5">
        <h2 className="text-xl md:text-2xl font-bold text-foreground text-balance">
          Syllabus
        </h2>
        <p className="text-xs md:text-sm text-muted-foreground mt-1">
          Browse and track your {exam.name} syllabus
        </p>
      </div>

      {!selectedSubject ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
          {exam.subjects.map((sub) => {
            const pct = getSubjectProgress(sub, progress)
            const completed = getSubjectCompletedCount(sub, progress)
            const total = getSubjectTotalCount(sub)
            const IconComponent = subjectIcons[sub.icon] || BookOpen

            return (
              <Card
                key={sub.id}
                className="bg-card cursor-pointer hover:border-primary/50 transition-colors active:scale-[0.98]"
                onClick={() => setSelectedSubject(sub.id)}
              >
                <CardContent className="p-4 md:p-6">
                  <div className="flex items-start justify-between mb-3">
                    <div
                      className="flex items-center justify-center w-10 h-10 md:w-12 md:h-12 rounded-xl"
                      style={{ backgroundColor: `${sub.color}20` }}
                    >
                      <IconComponent
                        className="w-5 h-5 md:w-6 md:h-6"
                        style={{ color: sub.color }}
                      />
                    </div>
                    <Badge variant="secondary" className="text-[11px]">
                      {sub.units.length} Units
                    </Badge>
                  </div>

                  <h3 className="text-base md:text-lg font-semibold text-foreground mb-1">
                    {sub.name}
                  </h3>
                  <p className="text-xs md:text-sm text-muted-foreground mb-3">
                    {completed} of {total} topics completed
                  </p>

                  <div className="flex items-center gap-3">
                    <Progress value={pct} className="flex-1 h-2" />
                    <span
                      className="text-sm font-semibold"
                      style={{ color: sub.color }}
                    >
                      {pct}%
                    </span>
                  </div>

                  <div className="flex items-center justify-end mt-2">
                    <span className="text-xs text-primary flex items-center gap-1">
                      View chapters <ChevronRight className="w-3 h-3" />
                    </span>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      ) : subject ? (
        <SubjectView
          subject={subject}
          onBack={() => setSelectedSubject(null)}
        />
      ) : null}
    </div>
  )
}

function SubjectView({
  subject,
  onBack,
}: {
  subject: Subject
  onBack: () => void
}) {
  const { progress } = useProgress()
  const [expandedUnits, setExpandedUnits] = useState<Set<string>>(
    new Set([subject.units[0]?.id].filter(Boolean))
  )
  const [expandedChapters, setExpandedChapters] = useState<Set<string>>(
    new Set()
  )

  const toggleUnit = (id: string) => {
    setExpandedUnits((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const toggleChapter = (id: string) => {
    setExpandedChapters((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const IconComponent = subjectIcons[subject.icon] || BookOpen

  return (
    <div>
      <button
        onClick={onBack}
        className="text-sm text-muted-foreground hover:text-foreground flex items-center gap-1 mb-4 transition-colors"
      >
        <ChevronRight className="w-3 h-3 rotate-180" />
        Back to subjects
      </button>

      <div className="flex items-center gap-3 mb-5">
        <div
          className="flex items-center justify-center w-9 h-9 md:w-10 md:h-10 rounded-lg"
          style={{ backgroundColor: `${subject.color}20` }}
        >
          <IconComponent
            className="w-4 h-4 md:w-5 md:h-5"
            style={{ color: subject.color }}
          />
        </div>
        <div>
          <h3 className="text-lg md:text-xl font-bold text-foreground">
            {subject.name}
          </h3>
          <p className="text-xs md:text-sm text-muted-foreground">
            {subject.units.length} Units
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        {subject.units.map((unit) => (
          <UnitItem
            key={unit.id}
            unit={unit}
            expanded={expandedUnits.has(unit.id)}
            onToggle={() => toggleUnit(unit.id)}
            expandedChapters={expandedChapters}
            onToggleChapter={toggleChapter}
            subjectColor={subject.color}
          />
        ))}
      </div>
    </div>
  )
}

function UnitItem({
  unit,
  expanded,
  onToggle,
  expandedChapters,
  onToggleChapter,
  subjectColor,
}: {
  unit: Unit
  expanded: boolean
  onToggle: () => void
  expandedChapters: Set<string>
  onToggleChapter: (id: string) => void
  subjectColor: string
}) {
  const { progress } = useProgress()
  const pct = getUnitProgress(unit, progress)

  return (
    <Card className="bg-card overflow-hidden">
      <button
        onClick={onToggle}
        className="w-full flex items-center gap-3 p-3 md:p-4 text-left hover:bg-muted/50 transition-colors"
      >
        <div className="text-muted-foreground">
          {expanded ? (
            <ChevronDown className="w-4 h-4" />
          ) : (
            <ChevronRight className="w-4 h-4" />
          )}
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-xs md:text-sm font-semibold text-foreground truncate">
            {unit.name}
          </p>
          <p className="text-[11px] md:text-xs text-muted-foreground">
            {unit.chapters.length} chapters
          </p>
        </div>
        <div className="flex items-center gap-2 md:gap-3">
          <div className="w-16 md:w-20 hidden sm:block">
            <Progress value={pct} className="h-1.5" />
          </div>
          <span
            className="text-xs md:text-sm font-semibold min-w-[3ch] text-right"
            style={{ color: subjectColor }}
          >
            {pct}%
          </span>
        </div>
      </button>

      {expanded && (
        <div className="border-t border-border">
          {unit.chapters.map((chapter) => (
            <ChapterItem
              key={chapter.id}
              chapter={chapter}
              expanded={expandedChapters.has(chapter.id)}
              onToggle={() => onToggleChapter(chapter.id)}
            />
          ))}
        </div>
      )}
    </Card>
  )
}

function ChapterItem({
  chapter,
  expanded,
  onToggle,
}: {
  chapter: Chapter
  expanded: boolean
  onToggle: () => void
}) {
  const { progress } = useProgress()
  const pct = getChapterProgress(chapter, progress)

  return (
    <div className="border-b border-border last:border-0">
      <button
        onClick={onToggle}
        className="w-full flex items-center gap-2 md:gap-3 px-3 py-2.5 md:px-4 md:py-3 pl-8 md:pl-10 text-left hover:bg-muted/30 transition-colors"
      >
        <div className="text-muted-foreground">
          {expanded ? (
            <ChevronDown className="w-3.5 h-3.5" />
          ) : (
            <ChevronRight className="w-3.5 h-3.5" />
          )}
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-xs md:text-sm text-foreground truncate">
            {chapter.name}
          </p>
        </div>
        <div className="flex items-center gap-2">
          {pct === 100 && <Check className="w-4 h-4 text-accent" />}
          <span className="text-[11px] md:text-xs text-muted-foreground">
            {pct}%
          </span>
        </div>
      </button>

      {expanded && (
        <div className="px-3 md:pl-14 md:pr-4 pb-3 flex flex-col gap-2">
          {chapter.topics.map((topic) => (
            <TopicItem key={topic.id} topicId={topic.id} topicName={topic.name} />
          ))}
        </div>
      )}
    </div>
  )
}

function TopicItem({ topicId, topicName }: { topicId: string; topicName: string }) {
  const {
    progress,
    toggleTopic,
    updateTime,
    addRevision,
    removeRevision,
    setNotes,
    toggleNotes,
    setConfidence,
  } = useProgress()

  const [expanded, setExpanded] = useState(false)

  const tp = progress[topicId]
  const isCompleted = tp?.completed ?? false
  const timeSpent = tp?.timeSpent ?? 0
  const revisions = tp?.revisionCount ?? 0
  const notes = tp?.notes ?? ""
  const notesCompleted = tp?.notesCompleted ?? false
  const confidence = tp?.confidence ?? null

  const hours = Math.floor(timeSpent / 60)
  const minutes = timeSpent % 60

  const handleHoursChange = (h: number) => {
    updateTime(topicId, Math.max(0, h) * 60 + minutes)
  }
  const handleMinutesChange = (m: number) => {
    updateTime(topicId, hours * 60 + Math.max(0, Math.min(59, m)))
  }

  return (
    <div
      className={cn(
        "rounded-lg border transition-colors",
        isCompleted ? "bg-accent/10 border-accent/30" : "bg-muted/30 border-border"
      )}
    >
      {/* Main row */}
      <div className="flex items-center gap-2 md:gap-3 p-2.5">
        <Checkbox
          checked={isCompleted}
          onCheckedChange={() => toggleTopic(topicId)}
          className="flex-shrink-0"
        />
        <span
          className={cn(
            "text-xs md:text-sm flex-1 min-w-0 truncate",
            isCompleted ? "text-muted-foreground line-through" : "text-foreground"
          )}
        >
          {topicName}
        </span>

        {/* Confidence badge (compact) */}
        {confidence && (
          <span
            className={cn(
              "text-[10px] font-medium px-1.5 py-0.5 rounded",
              confidenceConfig[confidence].bg,
              confidenceConfig[confidence].color
            )}
          >
            {confidenceConfig[confidence].label}
          </span>
        )}

        {/* Notes indicator */}
        {notesCompleted && (
          <StickyNote className="w-3 h-3 text-accent flex-shrink-0" />
        )}

        {/* Expand button */}
        <Button
          variant="ghost"
          size="icon"
          className="h-6 w-6 flex-shrink-0"
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? (
            <ChevronUp className="w-3 h-3" />
          ) : (
            <ChevronDown className="w-3 h-3" />
          )}
        </Button>
      </div>

      {/* Expanded detail panel */}
      {expanded && (
        <div className="px-3 pb-3 pt-1 border-t border-border/50 flex flex-col gap-3">
          {/* Time row */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[11px] font-medium text-muted-foreground flex items-center gap-1">
              <Clock className="w-3 h-3" />
              Time Spent
            </label>
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1">
                <Input
                  type="number"
                  value={hours || ""}
                  onChange={(e) => handleHoursChange(Number.parseInt(e.target.value) || 0)}
                  placeholder="0"
                  className="w-14 h-7 text-xs text-center px-1"
                  min={0}
                />
                <span className="text-[11px] text-muted-foreground">h</span>
              </div>
              <div className="flex items-center gap-1">
                <Input
                  type="number"
                  value={minutes || ""}
                  onChange={(e) => handleMinutesChange(Number.parseInt(e.target.value) || 0)}
                  placeholder="0"
                  className="w-14 h-7 text-xs text-center px-1"
                  min={0}
                  max={59}
                />
                <span className="text-[11px] text-muted-foreground">m</span>
              </div>
              {timeSpent > 0 && (
                <span className="text-[11px] text-muted-foreground ml-1">
                  = {formatTime(timeSpent)}
                </span>
              )}
            </div>
          </div>

          {/* Revision row */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[11px] font-medium text-muted-foreground flex items-center gap-1">
              <RotateCcw className="w-3 h-3" />
              Revisions
            </label>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="icon"
                className="h-7 w-7 bg-transparent"
                onClick={() => removeRevision(topicId)}
                disabled={revisions === 0}
              >
                <Minus className="w-3 h-3" />
              </Button>
              <span className="text-sm font-semibold text-foreground min-w-[2ch] text-center">
                {revisions}
              </span>
              <Button
                variant="outline"
                size="icon"
                className="h-7 w-7 bg-transparent"
                onClick={() => addRevision(topicId)}
              >
                <Plus className="w-3 h-3" />
              </Button>
              {revisions > 0 && (
                <span className="text-[11px] text-muted-foreground">
                  revision{revisions > 1 ? "s" : ""}
                </span>
              )}
            </div>
          </div>

          {/* Confidence row */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[11px] font-medium text-muted-foreground flex items-center gap-1">
              <CircleDot className="w-3 h-3" />
              Confidence Level
            </label>
            <div className="flex items-center gap-1.5">
              {(["low", "medium", "high"] as ConfidenceLevel[]).map((level) => (
                <button
                  key={level}
                  onClick={() =>
                    setConfidence(topicId, confidence === level ? null : level!)
                  }
                  className={cn(
                    "text-[11px] font-medium px-3 py-1 rounded-full border transition-colors",
                    confidence === level
                      ? cn(
                          confidenceConfig[level!].bg,
                          confidenceConfig[level!].color,
                          "border-current"
                        )
                      : "border-border text-muted-foreground hover:border-foreground/30"
                  )}
                >
                  {confidenceConfig[level!].label}
                </button>
              ))}
            </div>
          </div>

          {/* Notes row */}
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between">
              <label className="text-[11px] font-medium text-muted-foreground flex items-center gap-1">
                <StickyNote className="w-3 h-3" />
                Notes
              </label>
              <label className="flex items-center gap-1.5 cursor-pointer">
                <Checkbox
                  checked={notesCompleted}
                  onCheckedChange={() => toggleNotes(topicId)}
                  className="h-3.5 w-3.5"
                />
                <span className="text-[11px] text-muted-foreground">
                  Notes done
                </span>
              </label>
            </div>
            <Textarea
              value={notes}
              onChange={(e) => setNotes(topicId, e.target.value)}
              placeholder="Add your notes here..."
              className="text-xs min-h-[60px] resize-y"
            />
          </div>
        </div>
      )}
    </div>
  )
}

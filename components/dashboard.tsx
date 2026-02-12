"use client"

import React from "react"

import {
  BookOpen,
  CheckCircle2,
  Clock,
  TrendingUp,
  Calculator,
  Atom,
  FlaskConical,
  Dna,
  StickyNote,
  CircleDot,
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { useProgress } from "./progress-context"
import {
  getOverallProgress,
  getSubjectProgress,
  getSubjectCompletedCount,
  getSubjectTotalCount,
  getSubjectTimeSpent,
  getSubjectNotesCount,
  getSubjectConfidenceStats,
  formatTime,
} from "@/lib/progress-store"
import { getTotalTopics } from "@/lib/syllabus-data"
import { SubjectProgressChart } from "./subject-progress-chart"
import { CompletionPieChart } from "./completion-pie-chart"

const subjectIcons: Record<string, React.ElementType> = {
  calculator: Calculator,
  atom: Atom,
  "flask-conical": FlaskConical,
  dna: Dna,
}

export function Dashboard() {
  const { exam, progress } = useProgress()
  const overallPercent = getOverallProgress(exam, progress)
  const totalTopics = getTotalTopics(exam)

  let totalCompleted = 0
  let totalTime = 0
  let totalNotes = 0
  let totalConfHigh = 0
  for (const subject of exam.subjects) {
    totalCompleted += getSubjectCompletedCount(subject, progress)
    totalTime += getSubjectTimeSpent(subject, progress)
    totalNotes += getSubjectNotesCount(subject, progress)
    const conf = getSubjectConfidenceStats(subject, progress)
    totalConfHigh += conf.high
  }

  const statsCards = [
    {
      label: "Overall Progress",
      value: `${overallPercent}%`,
      icon: TrendingUp,
      detail: `${totalCompleted} of ${totalTopics} topics`,
    },
    {
      label: "Time Studied",
      value: formatTime(totalTime),
      icon: Clock,
      detail: "total logged time",
    },
    {
      label: "Notes Made",
      value: totalNotes.toString(),
      icon: StickyNote,
      detail: `out of ${totalTopics} topics`,
    },
    {
      label: "High Confidence",
      value: totalConfHigh.toString(),
      icon: CircleDot,
      detail: `topics mastered`,
    },
  ]

  return (
    <div className="flex-1 p-4 md:p-8 pb-24 md:pb-8 overflow-auto">
      <div className="mb-5">
        <h2 className="text-xl md:text-2xl font-bold text-foreground text-balance">
          Dashboard
        </h2>
        <p className="text-xs md:text-sm text-muted-foreground mt-1">
          Track your {exam.name} preparation progress
        </p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-5">
        {statsCards.map((card) => (
          <Card key={card.label} className="bg-card">
            <CardContent className="p-3 md:p-4">
              <div className="flex items-center justify-between mb-2 md:mb-3">
                <card.icon className="w-4 h-4 md:w-5 md:h-5 text-primary" />
              </div>
              <p className="text-lg md:text-2xl font-bold text-foreground">
                {card.value}
              </p>
              <p className="text-[11px] md:text-xs text-muted-foreground mt-0.5">
                {card.label}
              </p>
              <p className="text-[10px] md:text-[11px] text-muted-foreground">
                {card.detail}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 md:gap-4 mb-5">
        {exam.subjects.map((subject) => {
          const pct = getSubjectProgress(subject, progress)
          const completed = getSubjectCompletedCount(subject, progress)
          const total = getSubjectTotalCount(subject)
          const timeSpent = getSubjectTimeSpent(subject, progress)
          const notesCount = getSubjectNotesCount(subject, progress)
          const confStats = getSubjectConfidenceStats(subject, progress)
          const IconComponent = subjectIcons[subject.icon] || BookOpen

          return (
            <Card key={subject.id} className="bg-card">
              <CardHeader className="pb-2 p-4">
                <div className="flex items-center gap-2 md:gap-3">
                  <div
                    className="flex items-center justify-center w-9 h-9 md:w-10 md:h-10 rounded-lg"
                    style={{ backgroundColor: `${subject.color}20` }}
                  >
                    <IconComponent
                      className="w-4 h-4 md:w-5 md:h-5"
                      style={{ color: subject.color }}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <CardTitle className="text-xs md:text-sm font-semibold text-foreground">
                      {subject.name}
                    </CardTitle>
                    <p className="text-[11px] text-muted-foreground">
                      {completed}/{total} topics
                    </p>
                  </div>
                  <span
                    className="text-base md:text-lg font-bold"
                    style={{ color: subject.color }}
                  >
                    {pct}%
                  </span>
                </div>
              </CardHeader>
              <CardContent className="pt-0 px-4 pb-4">
                <Progress value={pct} className="h-2 mb-3" />
                <div className="grid grid-cols-3 gap-2 text-[10px] md:text-[11px] text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {formatTime(timeSpent)}
                  </div>
                  <div className="flex items-center gap-1">
                    <StickyNote className="w-3 h-3" />
                    {notesCount} notes
                  </div>
                  <div className="flex items-center gap-1">
                    <CircleDot className="w-3 h-3" />
                    {confStats.high} high
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 md:gap-4">
        <Card className="bg-card">
          <CardHeader className="p-4 pb-2">
            <CardTitle className="text-xs md:text-sm font-semibold text-foreground">
              Subject-wise Progress
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4 pt-2">
            <SubjectProgressChart />
          </CardContent>
        </Card>

        <Card className="bg-card">
          <CardHeader className="p-4 pb-2">
            <CardTitle className="text-xs md:text-sm font-semibold text-foreground">
              Completion Overview
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4 pt-2">
            <CompletionPieChart />
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

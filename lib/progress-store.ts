"use client"

import type { ExamSyllabus, Subject, Unit, Chapter } from "./syllabus-data"
import { getCurrentUsername } from "./auth-store"

export type ConfidenceLevel = "low" | "medium" | "high" | null

export interface TopicProgress {
  completed: boolean
  timeSpent: number // in minutes
  revisionCount: number
  lastStudied?: string // ISO date
  notes: string
  notesCompleted: boolean
  confidence: ConfidenceLevel
}

export type ProgressData = Record<string, TopicProgress>

function getUserStorageKey(base: string): string {
  const username = getCurrentUsername()
  return username ? `${base}-${username}` : base
}

const EXAM_KEY = "preptrack-selected-exam"

export function getSelectedExam(): string {
  if (typeof window === "undefined") return "jee"
  return localStorage.getItem(getUserStorageKey(EXAM_KEY)) || "jee"
}

export function setSelectedExam(examId: string): void {
  if (typeof window === "undefined") return
  localStorage.setItem(getUserStorageKey(EXAM_KEY), examId)
}

function getStorageKey(): string {
  return getUserStorageKey("preptrack-progress")
}

export function getProgressData(): ProgressData {
  if (typeof window === "undefined") return {}
  try {
    const data = localStorage.getItem(getStorageKey())
    return data ? JSON.parse(data) : {}
  } catch {
    return {}
  }
}

export function saveProgressData(data: ProgressData): void {
  if (typeof window === "undefined") return
  localStorage.setItem(getStorageKey(), JSON.stringify(data))
}

function ensureTopic(data: ProgressData, topicId: string): TopicProgress {
  if (!data[topicId]) {
    data[topicId] = {
      completed: false,
      timeSpent: 0,
      revisionCount: 0,
      notes: "",
      notesCompleted: false,
      confidence: null,
    }
  }
  // Migrate old data that might not have new fields
  if (data[topicId].notes === undefined) data[topicId].notes = ""
  if (data[topicId].notesCompleted === undefined) data[topicId].notesCompleted = false
  if (data[topicId].confidence === undefined) data[topicId].confidence = null
  return data[topicId]
}

export function toggleTopicCompletion(topicId: string): ProgressData {
  const data = getProgressData()
  const topic = ensureTopic(data, topicId)
  topic.completed = !topic.completed
  if (topic.completed) {
    topic.lastStudied = new Date().toISOString()
  }
  saveProgressData(data)
  return { ...data }
}

export function updateTopicTime(topicId: string, minutes: number): ProgressData {
  const data = getProgressData()
  const topic = ensureTopic(data, topicId)
  topic.timeSpent = Math.max(0, minutes)
  topic.lastStudied = new Date().toISOString()
  saveProgressData(data)
  return { ...data }
}

export function incrementRevision(topicId: string): ProgressData {
  const data = getProgressData()
  const topic = ensureTopic(data, topicId)
  topic.revisionCount += 1
  topic.lastStudied = new Date().toISOString()
  saveProgressData(data)
  return { ...data }
}

export function decrementRevision(topicId: string): ProgressData {
  const data = getProgressData()
  const topic = ensureTopic(data, topicId)
  topic.revisionCount = Math.max(0, topic.revisionCount - 1)
  saveProgressData(data)
  return { ...data }
}

export function updateTopicNotes(topicId: string, notes: string): ProgressData {
  const data = getProgressData()
  const topic = ensureTopic(data, topicId)
  topic.notes = notes
  saveProgressData(data)
  return { ...data }
}

export function toggleNotesCompleted(topicId: string): ProgressData {
  const data = getProgressData()
  const topic = ensureTopic(data, topicId)
  topic.notesCompleted = !topic.notesCompleted
  saveProgressData(data)
  return { ...data }
}

export function updateTopicConfidence(topicId: string, level: ConfidenceLevel): ProgressData {
  const data = getProgressData()
  const topic = ensureTopic(data, topicId)
  topic.confidence = level
  saveProgressData(data)
  return { ...data }
}

// Aggregation functions
export function getChapterProgress(chapter: Chapter, data: ProgressData): number {
  if (chapter.topics.length === 0) return 0
  const completed = chapter.topics.filter((t) => data[t.id]?.completed).length
  return Math.round((completed / chapter.topics.length) * 100)
}

export function getUnitProgress(unit: Unit, data: ProgressData): number {
  let total = 0
  let completed = 0
  for (const chapter of unit.chapters) {
    for (const topic of chapter.topics) {
      total++
      if (data[topic.id]?.completed) completed++
    }
  }
  if (total === 0) return 0
  return Math.round((completed / total) * 100)
}

export function getSubjectProgress(subject: Subject, data: ProgressData): number {
  let total = 0
  let completed = 0
  for (const unit of subject.units) {
    for (const chapter of unit.chapters) {
      for (const topic of chapter.topics) {
        total++
        if (data[topic.id]?.completed) completed++
      }
    }
  }
  if (total === 0) return 0
  return Math.round((completed / total) * 100)
}

export function getOverallProgress(exam: ExamSyllabus, data: ProgressData): number {
  let total = 0
  let completed = 0
  for (const subject of exam.subjects) {
    for (const unit of subject.units) {
      for (const chapter of unit.chapters) {
        for (const topic of chapter.topics) {
          total++
          if (data[topic.id]?.completed) completed++
        }
      }
    }
  }
  if (total === 0) return 0
  return Math.round((completed / total) * 100)
}

export function getSubjectTimeSpent(subject: Subject, data: ProgressData): number {
  let total = 0
  for (const unit of subject.units) {
    for (const chapter of unit.chapters) {
      for (const topic of chapter.topics) {
        total += data[topic.id]?.timeSpent || 0
      }
    }
  }
  return total
}

export function getSubjectCompletedCount(subject: Subject, data: ProgressData): number {
  let count = 0
  for (const unit of subject.units) {
    for (const chapter of unit.chapters) {
      for (const topic of chapter.topics) {
        if (data[topic.id]?.completed) count++
      }
    }
  }
  return count
}

export function getSubjectTotalCount(subject: Subject): number {
  let count = 0
  for (const unit of subject.units) {
    for (const chapter of unit.chapters) {
      count += chapter.topics.length
    }
  }
  return count
}

export function formatTime(minutes: number): string {
  if (minutes < 60) return `${minutes}m`
  const h = Math.floor(minutes / 60)
  const m = minutes % 60
  return m > 0 ? `${h}h ${m}m` : `${h}h`
}

export function getSubjectConfidenceStats(
  subject: Subject,
  data: ProgressData
): { low: number; medium: number; high: number; unset: number } {
  const stats = { low: 0, medium: 0, high: 0, unset: 0 }
  for (const unit of subject.units) {
    for (const chapter of unit.chapters) {
      for (const topic of chapter.topics) {
        const conf = data[topic.id]?.confidence
        if (conf === "low") stats.low++
        else if (conf === "medium") stats.medium++
        else if (conf === "high") stats.high++
        else stats.unset++
      }
    }
  }
  return stats
}

export function getSubjectNotesCount(subject: Subject, data: ProgressData): number {
  let count = 0
  for (const unit of subject.units) {
    for (const chapter of unit.chapters) {
      for (const topic of chapter.topics) {
        if (data[topic.id]?.notesCompleted) count++
      }
    }
  }
  return count
}

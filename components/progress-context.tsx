"use client"

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from "react"
import {
  getProgressData,
  getSelectedExam,
  setSelectedExam as saveExam,
  toggleTopicCompletion as toggleTopic,
  updateTopicTime as updateTime,
  incrementRevision as addRevision,
  decrementRevision as removeRevision,
  updateTopicNotes as setNotes,
  toggleNotesCompleted as toggleNotes,
  updateTopicConfidence as setConfidence,
  type ProgressData,
  type ConfidenceLevel,
} from "@/lib/progress-store"
import { getExam, type ExamSyllabus } from "@/lib/syllabus-data"
import { useAuth } from "./auth-context"

interface ProgressContextType {
  exam: ExamSyllabus
  examId: string
  setExamId: (id: string) => void
  progress: ProgressData
  toggleTopic: (topicId: string) => void
  updateTime: (topicId: string, minutes: number) => void
  addRevision: (topicId: string) => void
  removeRevision: (topicId: string) => void
  setNotes: (topicId: string, notes: string) => void
  toggleNotes: (topicId: string) => void
  setConfidence: (topicId: string, level: ConfidenceLevel) => void
}

const ProgressContext = createContext<ProgressContextType | null>(null)

export function ProgressProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth()
  const [examId, setExamIdState] = useState("jee")
  const [progress, setProgress] = useState<ProgressData>({})
  const [mounted, setMounted] = useState(false)

  // Reload data when user changes
  useEffect(() => {
    setExamIdState(getSelectedExam())
    setProgress(getProgressData())
    setMounted(true)
  }, [user])

  const exam = getExam(examId)!

  const setExamId = useCallback((id: string) => {
    setExamIdState(id)
    saveExam(id)
  }, [])

  const handleToggle = useCallback((topicId: string) => {
    setProgress(toggleTopic(topicId))
  }, [])

  const handleUpdateTime = useCallback((topicId: string, minutes: number) => {
    setProgress(updateTime(topicId, minutes))
  }, [])

  const handleAddRevision = useCallback((topicId: string) => {
    setProgress(addRevision(topicId))
  }, [])

  const handleRemoveRevision = useCallback((topicId: string) => {
    setProgress(removeRevision(topicId))
  }, [])

  const handleSetNotes = useCallback((topicId: string, notes: string) => {
    setProgress(setNotes(topicId, notes))
  }, [])

  const handleToggleNotes = useCallback((topicId: string) => {
    setProgress(toggleNotes(topicId))
  }, [])

  const handleSetConfidence = useCallback((topicId: string, level: ConfidenceLevel) => {
    setProgress(setConfidence(topicId, level))
  }, [])

  if (!mounted || !exam) {
    return null
  }

  return (
    <ProgressContext.Provider
      value={{
        exam,
        examId,
        setExamId,
        progress,
        toggleTopic: handleToggle,
        updateTime: handleUpdateTime,
        addRevision: handleAddRevision,
        removeRevision: handleRemoveRevision,
        setNotes: handleSetNotes,
        toggleNotes: handleToggleNotes,
        setConfidence: handleSetConfidence,
      }}
    >
      {children}
    </ProgressContext.Provider>
  )
}

export function useProgress() {
  const ctx = useContext(ProgressContext)
  if (!ctx) throw new Error("useProgress must be used within ProgressProvider")
  return ctx
}

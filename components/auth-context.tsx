"use client"

import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from "react"
import { getCurrentUser, loginUser, logoutUser, createUser, type UserAccount } from "@/lib/auth-store"

interface AuthContextType {
  user: UserAccount | null
  isLoading: boolean
  login: (username: string, password: string) => { success: boolean; error?: string }
  signup: (username: string, displayName: string, password: string) => { success: boolean; error?: string }
  logout: () => void
}

const AuthContext = createContext<AuthContextType | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserAccount | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    setUser(getCurrentUser())
    setIsLoading(false)
  }, [])

  const login = useCallback((username: string, password: string) => {
    const result = loginUser(username, password)
    if (result.success) {
      setUser(getCurrentUser())
    }
    return result
  }, [])

  const signup = useCallback((username: string, displayName: string, password: string) => {
    const result = createUser(username, displayName, password)
    if (result.success) {
      const loginResult = loginUser(username, password)
      if (loginResult.success) {
        setUser(getCurrentUser())
      }
    }
    return result
  }, [])

  const logout = useCallback(() => {
    logoutUser()
    setUser(null)
  }, [])

  return (
    <AuthContext.Provider value={{ user, isLoading, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error("useAuth must be used within AuthProvider")
  return ctx
}

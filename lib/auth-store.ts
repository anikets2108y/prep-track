"use client"

export interface UserAccount {
  username: string
  displayName: string
  password: string
  createdAt: string
}

const USERS_KEY = "preptrack-users"
const CURRENT_USER_KEY = "preptrack-current-user"

export function getUsers(): UserAccount[] {
  if (typeof window === "undefined") return []
  try {
    const data = localStorage.getItem(USERS_KEY)
    return data ? JSON.parse(data) : []
  } catch {
    return []
  }
}

function saveUsers(users: UserAccount[]): void {
  if (typeof window === "undefined") return
  localStorage.setItem(USERS_KEY, JSON.stringify(users))
}

export function createUser(
  username: string,
  displayName: string,
  password: string
): { success: boolean; error?: string } {
  const users = getUsers()
  const normalized = username.toLowerCase().trim()
  if (normalized.length < 3) {
    return { success: false, error: "Username must be at least 3 characters" }
  }
  if (password.length < 4) {
    return { success: false, error: "Password must be at least 4 characters" }
  }
  if (users.find((u) => u.username === normalized)) {
    return { success: false, error: "Username already exists" }
  }
  users.push({
    username: normalized,
    displayName: displayName.trim() || normalized,
    password,
    createdAt: new Date().toISOString(),
  })
  saveUsers(users)
  return { success: true }
}

export function loginUser(
  username: string,
  password: string
): { success: boolean; error?: string } {
  const users = getUsers()
  const normalized = username.toLowerCase().trim()
  const user = users.find((u) => u.username === normalized)
  if (!user) {
    return { success: false, error: "User not found" }
  }
  if (user.password !== password) {
    return { success: false, error: "Incorrect password" }
  }
  if (typeof window !== "undefined") {
    localStorage.setItem(CURRENT_USER_KEY, normalized)
  }
  return { success: true }
}

export function logoutUser(): void {
  if (typeof window !== "undefined") {
    localStorage.removeItem(CURRENT_USER_KEY)
  }
}

export function getCurrentUser(): UserAccount | null {
  if (typeof window === "undefined") return null
  const username = localStorage.getItem(CURRENT_USER_KEY)
  if (!username) return null
  const users = getUsers()
  return users.find((u) => u.username === username) || null
}

export function getCurrentUsername(): string | null {
  if (typeof window === "undefined") return null
  return localStorage.getItem(CURRENT_USER_KEY)
}

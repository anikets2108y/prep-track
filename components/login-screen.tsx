"use client"

import React from "react"

import { useState } from "react"
import { GraduationCap, User, Lock, ArrowRight, UserPlus } from "lucide-react"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { useAuth } from "./auth-context"

export function LoginScreen() {
  const { login, signup } = useAuth()
  const [isSignup, setIsSignup] = useState(false)
  const [username, setUsername] = useState("")
  const [displayName, setDisplayName] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    if (isSignup) {
      const result = signup(username, displayName, password)
      if (!result.success) {
        setError(result.error || "Signup failed")
      }
    } else {
      const result = login(username, password)
      if (!result.success) {
        setError(result.error || "Login failed")
      }
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <div className="w-full max-w-sm">
        <div className="flex flex-col items-center mb-8">
          <div className="flex items-center justify-center w-16 h-16 rounded-2xl bg-primary mb-4">
            <GraduationCap className="w-8 h-8 text-primary-foreground" />
          </div>
          <h1 className="text-2xl font-bold text-foreground">PrepTrack</h1>
          <p className="text-sm text-muted-foreground mt-1">
            JEE / NEET Progress Tracker
          </p>
        </div>

        <Card className="bg-card">
          <CardHeader className="pb-4">
            <h2 className="text-lg font-semibold text-foreground text-center">
              {isSignup ? "Create Account" : "Welcome Back"}
            </h2>
            <p className="text-xs text-muted-foreground text-center">
              {isSignup
                ? "Set up your profile to start tracking"
                : "Sign in to continue your preparation"}
            </p>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="flex flex-col gap-2">
                <Label htmlFor="username" className="text-sm text-foreground">
                  Username
                </Label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    id="username"
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Enter username"
                    className="pl-10"
                    autoComplete="username"
                    required
                  />
                </div>
              </div>

              {isSignup && (
                <div className="flex flex-col gap-2">
                  <Label htmlFor="displayName" className="text-sm text-foreground">
                    Display Name
                  </Label>
                  <Input
                    id="displayName"
                    type="text"
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    placeholder="Your name"
                    autoComplete="name"
                  />
                </div>
              )}

              <div className="flex flex-col gap-2">
                <Label htmlFor="password" className="text-sm text-foreground">
                  Password
                </Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    id="password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter password"
                    className="pl-10"
                    autoComplete={isSignup ? "new-password" : "current-password"}
                    required
                  />
                </div>
              </div>

              {error && (
                <p className="text-sm text-destructive text-center bg-destructive/10 rounded-lg py-2">
                  {error}
                </p>
              )}

              <Button type="submit" className="w-full gap-2 mt-1">
                {isSignup ? (
                  <>
                    <UserPlus className="w-4 h-4" />
                    Create Account
                  </>
                ) : (
                  <>
                    <ArrowRight className="w-4 h-4" />
                    Sign In
                  </>
                )}
              </Button>

              <div className="relative my-1">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-border" />
                </div>
                <div className="relative flex justify-center text-xs">
                  <span className="px-2 bg-card text-muted-foreground">or</span>
                </div>
              </div>

              <Button
                type="button"
                variant="outline"
                className="w-full bg-transparent"
                onClick={() => {
                  setIsSignup(!isSignup)
                  setError("")
                }}
              >
                {isSignup ? "Already have an account? Sign In" : "New here? Create Account"}
              </Button>
            </form>
          </CardContent>
        </Card>

        <p className="text-[11px] text-muted-foreground text-center mt-6">
          Data is stored locally on this device.
          <br />
          Each user has their own progress.
        </p>
      </div>
    </div>
  )
}

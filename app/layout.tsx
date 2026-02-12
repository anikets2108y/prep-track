import React from "react"
import type { Metadata, Viewport } from "next"
import { Inter } from "next/font/google"

import "./globals.css"
import { Providers } from "@/components/providers"
import { AuthProvider } from "@/components/auth-context"
import { AuthGate } from "@/components/auth-gate"
import { ProgressProvider } from "@/components/progress-context"
import { AppSidebar } from "@/components/app-sidebar"
import { MobileNav } from "@/components/mobile-nav"
import { MobileHeader } from "@/components/mobile-header"
import { RegisterSW } from "@/components/register-sw"
import { PwaInstallPrompt } from "@/components/pwa-install-prompt"

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" })

export const metadata: Metadata = {
  title: "PrepTrack - JEE / NEET Progress Tracker",
  description:
    "Track your JEE and NEET exam preparation with detailed syllabus tracking, visual analytics, and smart progress aggregation.",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "PrepTrack",
  },
  icons: {
    icon: "/icon-192.jpg",
    apple: "/icon-512.jpg",
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f5f7fa" },
    { media: "(prefers-color-scheme: dark)", color: "#0f1318" },
  ],
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased`}>
        <Providers>
          <AuthProvider>
            <AuthGate>
              <ProgressProvider>
                <div className="flex min-h-screen min-h-[100dvh]">
                  <AppSidebar />
                  <div className="flex-1 flex flex-col min-w-0">
                    <MobileHeader />
                    <main className="flex-1 flex flex-col overflow-hidden">{children}</main>
                    <MobileNav />
                  </div>
                </div>
                <PwaInstallPrompt />
                <RegisterSW />
              </ProgressProvider>
            </AuthGate>
          </AuthProvider>
        </Providers>
      </body>
    </html>
  )
}

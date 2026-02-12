import type { AppProps } from "next/app";
import { Inter } from "next/font/google";

import "../app/globals.css";
import { Providers } from "@/components/providers";
import { AuthProvider } from "@/components/auth-context";
import { AuthGate } from "@/components/auth-gate";
import { ProgressProvider } from "@/components/progress-context";
import { AppSidebar } from "@/components/app-sidebar";
import { MobileNav } from "@/components/mobile-nav";
import { MobileHeader } from "@/components/mobile-header";
import { RegisterSW } from "@/components/register-sw";
import { PwaInstallPrompt } from "@/components/pwa-install-prompt";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export default function MyApp({ Component, pageProps }: AppProps) {
  return (
    <Providers>
      <AuthProvider>
        <AuthGate>
          <ProgressProvider>
            <div className={`${inter.variable} font-sans antialiased flex min-h-screen min-h-[100dvh]`}>
              <AppSidebar />
              <div className="flex-1 flex flex-col min-w-0">
                <MobileHeader />
                <main className="flex-1 flex flex-col overflow-hidden">
                  <Component {...pageProps} />
                </main>
                <MobileNav />
              </div>
            </div>
            <PwaInstallPrompt />
            <RegisterSW />
          </ProgressProvider>
        </AuthGate>
      </AuthProvider>
    </Providers>
  );
}

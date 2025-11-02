import type React from "react"
import type { Metadata } from "next"
import { Space_Grotesk, Geist_Mono } from "next/font/google"
import { ThemeProvider } from "@/components/theme-provider"
import "./globals.css"
import { ScrollProgress } from "@/components/motion/scroll-progress"
import { AnimatedCursor } from "@/components/motion/animated-cursor"
import SplashCursor from '@/components/SplashCursor';
import HamburgerMenuOverlay from "@/components/HamburgerMenuOverlay"

export const metadata: Metadata = {
  title: "izband",
  description: "A portfolio website for Izband",
  generator: "v0.app",
}

const geistSans = Space_Grotesk({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-geist-sans",
})

const geistMono = Geist_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-geist-mono",
})

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} antialiased`} suppressHydrationWarning>
      <body className="font-sans bg-background text-foreground">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false} disableTransitionOnChange>
           <HamburgerMenuOverlay items={[{ label: 'Home', href: '/' }, { label: 'About', href: '/about' }, { label: 'Services', href: '/services' }, { label: 'Contact', href: '/contact' }]} />
          <ScrollProgress />

          {children}
          <AnimatedCursor />
          {/* <SplashCursor />  */}
        </ThemeProvider>
      </body>
    </html>
  )
}

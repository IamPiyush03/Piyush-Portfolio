import type React from "react"
import type { Metadata } from "next"
import { Press_Start_2P, JetBrains_Mono, VT323 } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import Navigation from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Toaster } from "@/components/ui/toaster"

const pressStart2P = Press_Start_2P({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-pixel",
  display: "swap",
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
})

const vt323 = VT323({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-vt",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Piyush Dhondge — Full-Stack Engineer",
  description:
    "Full-stack developer from Pune specializing in MERN, Next.js, TypeScript, Django REST, and AI-powered web applications.",
  keywords:
    "Piyush Dhondge, Full-Stack Developer, MERN Stack, Next.js, TypeScript, React, Node.js, MongoDB, Pune Developer",
  authors: [{ name: "Piyush Dhondge" }],
  creator: "Piyush Dhondge",
  openGraph: {
    title: "Piyush Dhondge — Full-Stack Engineer",
    description:
      "Full-stack developer specializing in scalable MERN, Next.js, and AI-powered web applications.",
    type: "website",
    locale: "en_US",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${pressStart2P.variable} ${jetbrainsMono.variable} ${vt323.variable}`}
    >
      <body className="bg-cream text-dark-green font-mono antialiased min-h-screen flex flex-col pixel-grid">
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
          <Navigation />
          <div className="flex-1">{children}</div>
          <Footer />
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  )
}

"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useTheme } from "next-themes"
import { useState, useEffect } from "react"
import { Menu, X, Sun, Moon, Terminal } from "lucide-react"
import { PROFILE } from "@/lib/portfolio-data"

const navItems = [
  { href: "/", label: "HOME" },
  { href: "/about", label: "ABOUT" },
  { href: "/skills", label: "SKILLS" },
  { href: "/experience", label: "EXPERIENCE" },
  { href: "/projects", label: "PROJECTS" },
  { href: "/contact", label: "CONTACT" },
]

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const [mounted, setMounted] = useState(false)
  const pathname = usePathname()
  const { theme, setTheme } = useTheme()

  useEffect(() => {
    setMounted(true)
  }, [])

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/"
    return pathname.startsWith(href)
  }

  return (
    <header className="bg-surface border-b-4 border-border sticky top-0 z-50 shadow-[0_4px_0px_0px_var(--shadow-ink)]">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          {/* Brand Logo */}
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-pixel text-sm sm:text-base text-vibrant-orange hover:text-bright-blue transition-colors"
          >
            <span className="p-1.5 bg-vibrant-orange text-white border-2 border-border shadow-[2px_2px_0px_var(--shadow-ink)]">
              <Terminal size={14} />
            </span>
            <span>{PROFILE.shortName}</span>
          </Link>

          {/* Desktop Navigation + Theme Toggle */}
          <div className="hidden md:flex items-center gap-1.5">
            {navItems.map((item) => {
              const active = isActive(item.href)
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`font-pixel text-[11px] px-3 py-2 border-2 transition-all ${
                    active
                      ? "bg-vibrant-orange text-white border-border shadow-[2px_2px_0px_var(--shadow-ink)]"
                      : "text-dark-green border-transparent hover:bg-surface-alt hover:border-border hover:shadow-[2px_2px_0px_var(--shadow-ink)]"
                  }`}
                >
                  {item.label}
                </Link>
              )
            })}

            {mounted && (
              <button
                type="button"
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                aria-label="Toggle color theme"
                title={theme === "dark" ? "Switch to Light Mode" : "Switch to CRT Dark Mode"}
                className="ml-2 p-2 bg-surface-alt text-dark-green border-2 border-border shadow-[2px_2px_0px_var(--shadow-ink)] hover:bg-gold hover:text-[#1e3a0f] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-all cursor-pointer"
              >
                {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
              </button>
            )}
          </div>

          {/* Mobile Controls */}
          <div className="flex md:hidden items-center gap-2">
            {mounted && (
              <button
                type="button"
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                aria-label="Toggle color theme"
                className="p-2 bg-surface-alt text-dark-green border-2 border-border shadow-[2px_2px_0px_var(--shadow-ink)] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-all"
              >
                {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
              </button>
            )}
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle navigation menu"
              className="p-2 bg-surface text-dark-green border-2 border-border shadow-[2px_2px_0px_var(--shadow-ink)] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-all"
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <nav className="md:hidden border-t-2 border-border bg-surface py-2 space-y-1">
            {navItems.map((item) => {
              const active = isActive(item.href)
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className={`block font-pixel text-xs px-4 py-3 border-l-4 transition-colors ${
                    active
                      ? "bg-vibrant-orange text-white border-border"
                      : "text-dark-green border-transparent hover:bg-surface-alt hover:border-vibrant-orange"
                  }`}
                >
                  {item.label}
                </Link>
              )
            })}
          </nav>
        )}
      </div>
    </header>
  )
}

export default Navigation

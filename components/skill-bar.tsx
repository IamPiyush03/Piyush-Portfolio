"use client"

import { useEffect, useRef, useState } from "react"
import type { Skill } from "@/lib/portfolio-data"

function getLevelMeta(level: number) {
  if (level >= 90) return { label: "Expert", badge: "bg-lime-green text-[#1e3a0f]" }
  if (level >= 80) return { label: "Advanced", badge: "bg-bright-blue text-white" }
  if (level >= 70) return { label: "Intermediate", badge: "bg-gold text-[#1e3a0f]" }
  return { label: "Familiar", badge: "bg-surface-alt text-dark-green" }
}

export function SkillBar({ skill, index }: { skill: Skill; index: number }) {
  const [visible, setVisible] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const meta = getLevelMeta(skill.level)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setVisible(true), index * 60)
          observer.disconnect()
        }
      },
      { threshold: 0.2 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [index])

  return (
    <div ref={ref} className="pixel-card pixel-card-interactive p-5">
      <div className="flex justify-between items-center gap-2 mb-3">
        <h3 className="font-pixel text-xs sm:text-sm text-dark-green leading-snug">
          {skill.name}
        </h3>
        <span
          className={`font-pixel text-[10px] px-2 py-0.5 border border-border shrink-0 ${meta.badge}`}
        >
          {meta.label}
        </span>
      </div>

      <div className="skill-bar mb-3">
        <div
          className="skill-fill"
          style={{ width: visible ? `${skill.level}%` : "0%" }}
        />
      </div>

      <div className="flex justify-between items-center font-mono text-xs text-ink-muted">
        <span className="font-semibold text-dark-green">{skill.level}%</span>
        <span>
          {skill.years} {skill.years === 1 ? "year" : "years"}
        </span>
      </div>
    </div>
  )
}

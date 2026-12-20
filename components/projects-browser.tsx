"use client"

import { useState } from "react"
import type { Project } from "@/lib/portfolio-data"
import { ProjectCard } from "@/components/project-card"

const CATEGORIES = ["All", "Full-Stack", "AI / ML"] as const
type Category = (typeof CATEGORIES)[number]

export function ProjectsBrowser({ projects }: { projects: Project[] }) {
  const [selected, setSelected] = useState<Category>("All")

  const filtered =
    selected === "All"
      ? projects
      : projects.filter((p) => p.category === selected)

  return (
    <div>
      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-3 mb-10">
        {CATEGORIES.map((category) => {
          const count =
            category === "All"
              ? projects.length
              : projects.filter((p) => p.category === category).length
          const active = selected === category
          return (
            <button
              key={category}
              type="button"
              onClick={() => setSelected(category)}
              className={
                active
                  ? "pixel-button-primary gap-2"
                  : "pixel-button gap-2"
              }
            >
              <span>{category.toUpperCase()}</span>
              <span
                className={`px-1.5 py-0.5 text-[10px] border border-border ${
                  active
                    ? "bg-white text-[#1e3a0f]"
                    : "bg-surface-alt text-dark-green"
                }`}
              >
                {count}
              </span>
            </button>
          )
        })}
      </div>

      {/* Projects Grid */}
      <div className="grid md:grid-cols-2 gap-8">
        {filtered.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  )
}

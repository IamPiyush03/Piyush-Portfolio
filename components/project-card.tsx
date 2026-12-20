"use client"

import { useState } from "react"
import { ExternalLink, Github, Info, Layers, CheckCircle2, Server } from "lucide-react"
import type { Project } from "@/lib/portfolio-data"
import { Tilt3D } from "@/components/tilt-3d"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

interface ProjectCardProps {
  project: Project
  compact?: boolean
}

export function ProjectCard({ project, compact = false }: ProjectCardProps) {
  const [open, setOpen] = useState(false)

  return (
    <>
      <Tilt3D maxTilt={3.5} className="h-full">
        <article className="bg-surface border-2 border-border shadow-[6px_6px_0px_var(--shadow-ink)] hover:shadow-[10px_10px_0px_var(--shadow-ink)] hover:-translate-y-0.5 transition-all flex flex-col h-full">
        {/* Retro Window Header */}
        <div className="pixel-window-bar">
          <span className="flex items-center gap-1.5 text-dark-green truncate">
            <Layers size={12} className="text-vibrant-orange shrink-0" />
            <span className="truncate">{project.category.toUpperCase()}.EXE</span>
          </span>
          <div className="flex items-center gap-2 shrink-0">
            {project.badge && (
              <span className="px-2 py-0.5 bg-gold text-[#1e3a0f] border border-border text-[9px]">
                {project.badge}
              </span>
            )}
            <div className="hidden sm:flex items-center gap-1">
              <span className="w-2 h-2 bg-lime-green border border-border inline-block" />
              <span className="w-2 h-2 bg-vibrant-orange border border-border inline-block" />
            </div>
          </div>
        </div>

        {/* Retro Pixel Preview Strip */}
        <div className="px-6 pt-5">
          <div className="border-2 border-border bg-surface-alt p-3 shadow-[3px_3px_0px_var(--shadow-ink)] flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 min-w-0">
              <span className="w-2.5 h-2.5 bg-lime-green border border-border shrink-0" />
              <span className="font-mono text-xs text-dark-green truncate">
                ~/projects/{project.id}
              </span>
            </div>
            <span className="px-2 py-0.5 bg-bright-blue text-white border border-border font-pixel text-[8px] shrink-0">
              {project.liveDemo ? "LIVE" : "REPO"}
            </span>
          </div>
        </div>

        <div className="p-6 flex-1 flex flex-col">
          <div className="mb-3">
            <h3 className="font-pixel text-base md:text-lg text-dark-green leading-snug mb-1.5">
              {project.title}
            </h3>
            <p className="font-mono text-xs sm:text-sm text-bright-blue font-semibold">
              {project.subtitle}
            </p>
          </div>

          <p className="font-mono text-sm text-ink-muted leading-relaxed mb-5 flex-1">
            {compact ? project.description : project.longDescription}
          </p>

          {/* Tech Badges */}
          <div className="flex flex-wrap gap-1.5 mb-5">
            {project.tech.slice(0, compact ? 5 : project.tech.length).map((tech) => (
              <span
                key={tech}
                className="bg-surface-alt text-dark-green px-2 py-1 font-mono text-xs border border-border"
              >
                {tech}
              </span>
            ))}
            {compact && project.tech.length > 5 && (
              <span className="bg-lime-green text-[#1e3a0f] px-2 py-1 font-mono text-xs border border-border font-semibold">
                +{project.tech.length - 5} more
              </span>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-2.5 pt-3 border-t-2 border-border/20">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="pixel-button text-[11px] px-3 py-2 gap-1.5"
              >
                <Github size={14} />
                <span>Code</span>
              </a>
            )}
            {project.liveDemo && (
              <a
                href={project.liveDemo}
                target="_blank"
                rel="noopener noreferrer"
                className="pixel-button-secondary text-[11px] px-3 py-2 gap-1.5"
              >
                <ExternalLink size={14} />
                <span>Live Demo</span>
              </a>
            )}
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="pixel-button text-[11px] px-3 py-2 gap-1.5 ml-auto"
            >
              <Info size={14} />
              <span>Details</span>
            </button>
          </div>
        </div>
        </article>
      </Tilt3D>

      {/* Project Detail Modal */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="bg-surface border-4 border-border shadow-[8px_8px_0px_var(--shadow-ink)] rounded-none max-w-xl">
          <DialogHeader>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2 py-0.5 bg-vibrant-orange text-white font-pixel text-[10px] border border-border">
                {project.category}
              </span>
              {project.badge && (
                <span className="px-2 py-0.5 bg-gold text-[#1e3a0f] font-pixel text-[10px] border border-border">
                  {project.badge}
                </span>
              )}
            </div>
            <DialogTitle className="font-pixel text-lg text-dark-green leading-snug">
              {project.title}
            </DialogTitle>
            <DialogDescription className="font-mono text-sm text-bright-blue font-semibold">
              {project.subtitle}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-5 mt-2">
            <p className="font-mono text-sm text-dark-green leading-relaxed">
              {project.longDescription}
            </p>

            <div>
              <h4 className="font-pixel text-xs text-vibrant-orange mb-2.5">
                KEY HIGHLIGHTS
              </h4>
              <ul className="space-y-2">
                {project.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 font-mono text-sm text-dark-green"
                  >
                    <CheckCircle2
                      size={16}
                      className="text-vibrant-orange shrink-0 mt-0.5"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-pixel text-xs text-vibrant-orange mb-2">
                TECH STACK
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="bg-surface-alt text-dark-green px-2.5 py-1 font-mono text-xs border border-border"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2 p-3 bg-surface-alt border-2 border-border font-mono text-xs text-ink-muted">
              <Server size={15} className="text-bright-blue shrink-0" />
              <span>
                <strong className="text-dark-green">Deployment:</strong>{" "}
                {project.deployment}
              </span>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              {project.liveDemo && (
                <a
                  href={project.liveDemo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pixel-button-primary gap-2"
                >
                  <ExternalLink size={14} />
                  <span>Open Live Demo</span>
                </a>
              )}
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pixel-button gap-2"
                >
                  <Github size={14} />
                  <span>View Source</span>
                </a>
              )}
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}

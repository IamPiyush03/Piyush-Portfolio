import { PROJECTS } from "@/lib/portfolio-data"
import { ProjectsBrowser } from "@/components/projects-browser"

export default function ProjectsPage() {
  return (
    <main className="max-w-6xl mx-auto px-4 py-14 md:py-20">
      <div className="text-center mb-12">
        <h1 className="font-pixel text-2xl sm:text-3xl md:text-4xl text-vibrant-orange mb-4">
          MY PROJECTS
        </h1>
        <div className="w-24 h-1.5 bg-vibrant-orange border border-border mx-auto mb-5" />
        <p className="font-mono text-base sm:text-lg text-ink-muted max-w-2xl mx-auto">
          A collection of production web apps, AI/ML integrations, and full-stack engineering systems.
        </p>
      </div>

      <ProjectsBrowser projects={PROJECTS} />
    </main>
  )
}

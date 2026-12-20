import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { PROJECTS } from "@/lib/portfolio-data"
import { ProjectCard } from "@/components/project-card"

export default function FeaturedProjects() {
  const featured = PROJECTS.filter((p) => p.featured).slice(0, 2)

  return (
    <section className="py-16 md:py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-pixel text-xl md:text-2xl text-vibrant-orange mb-3">
            FEATURED PROJECTS
          </h2>
          <p className="font-mono text-sm sm:text-base text-ink-muted max-w-xl mx-auto">
            Production full-stack &amp; AI/ML applications built with modern web architectures
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {featured.map((project) => (
            <ProjectCard key={project.id} project={project} compact />
          ))}
        </div>

        <div className="text-center mt-12">
          <Link href="/projects" className="pixel-button-primary gap-2 px-6 py-3">
            <span>View All {PROJECTS.length} Projects</span>
            <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </section>
  )
}

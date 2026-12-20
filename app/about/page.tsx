import Link from "next/link"
import { Award, Calendar, GraduationCap, ArrowRight } from "lucide-react"
import { EDUCATION, CERTIFICATIONS } from "@/lib/portfolio-data"

export default function AboutPage() {
  return (
    <main className="max-w-4xl mx-auto px-4 py-14 md:py-20">
      {/* Page Header */}
      <div className="text-center mb-14">
        <h1 className="font-pixel text-2xl sm:text-3xl md:text-4xl text-vibrant-orange mb-4">
          ABOUT ME
        </h1>
        <div className="w-24 h-1.5 bg-vibrant-orange border border-border mx-auto mb-5" />
        <p className="font-mono text-base sm:text-lg text-ink-muted max-w-2xl mx-auto">
          Full-stack engineer passionate about building scalable web applications with clean architecture and thoughtful UI.
        </p>
      </div>

      {/* Personal Journey */}
      <section className="pixel-card mb-12">
        <h2 className="font-pixel text-lg sm:text-xl text-dark-green mb-5">
          MY JOURNEY
        </h2>
        <div className="space-y-4 font-mono text-sm sm:text-base text-dark-green leading-relaxed">
          <p>
            I&apos;m a Computer Engineering graduate from Sinhgad College of Engineering, Pune (8.6 CGPA), focused on building reliable, high-performance full-stack applications.
          </p>
          <p>
            Currently working as a Product Engineer at TCS (Java, Spring Boot, PostgreSQL), I previously completed internships at Symplichain Technologies, Ronin Labs, Webstack Academy, and Bluestock Fintech—building everything from multi-tenant SaaS platforms to MERN &amp; AI/ML applications.
          </p>
          <p>
            I enjoy bridging complex backend engineering—like multi-tenant RBAC, async task queues, and AI/ML pipelines—with crisp, responsive user interfaces.
          </p>
        </div>

        <div className="mt-6 pt-5 border-t-2 border-border/20 flex flex-wrap gap-3">
          <Link href="/experience" className="pixel-button-primary gap-2">
            <span>View Experience</span>
            <ArrowRight size={14} />
          </Link>
          <Link href="/projects" className="pixel-button gap-2">
            <span>Explore Projects</span>
          </Link>
        </div>
      </section>

      {/* Education */}
      <section className="mb-12">
        <h2 className="font-pixel text-lg sm:text-xl text-dark-green mb-6 text-center">
          EDUCATION
        </h2>
        <div className="space-y-5">
          {EDUCATION.map((edu) => (
            <div key={edu.degree} className="pixel-card pixel-card-interactive">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 bg-vibrant-orange text-white border-2 border-border shadow-[3px_3px_0px_var(--shadow-ink)] flex items-center justify-center shrink-0">
                  <GraduationCap size={20} />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-pixel text-sm sm:text-base text-vibrant-orange mb-1.5 leading-snug">
                    {edu.degree}
                  </h3>
                  <p className="font-mono text-sm text-dark-green mb-3">
                    {edu.institution}
                  </p>
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2">
                    <span className="font-mono text-xs sm:text-sm text-bright-blue flex items-center gap-1.5">
                      <Calendar size={14} />
                      {edu.duration}
                    </span>
                    <span className="bg-lime-green text-[#1e3a0f] px-3 py-1 font-pixel text-[10px] border border-border self-start sm:self-auto">
                      {edu.grade}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Certifications */}
      <section>
        <h2 className="font-pixel text-lg sm:text-xl text-dark-green mb-6 text-center">
          CERTIFICATIONS
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {CERTIFICATIONS.map((cert) => (
            <div key={cert.title} className="pixel-card pixel-card-interactive p-5 flex flex-col">
              <div className="flex items-center justify-between gap-2 mb-3">
                <Award size={18} className="text-vibrant-orange shrink-0" />
                <span className="px-2 py-0.5 bg-gold text-[#1e3a0f] font-pixel text-[9px] border border-border">
                  {cert.category}
                </span>
              </div>
              <h3 className="font-pixel text-xs text-dark-green leading-relaxed mb-3 flex-1">
                {cert.title}
              </h3>
              <div className="pt-2 border-t border-border/20 flex items-center justify-between font-mono text-xs text-ink-muted">
                <span className="text-bright-blue font-semibold">{cert.issuer}</span>
                <span>{cert.date}</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}

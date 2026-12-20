import { Calendar, MapPin, Building2, CheckCircle2, Award, GraduationCap } from "lucide-react"
import { EXPERIENCES, EDUCATION, CERTIFICATIONS } from "@/lib/portfolio-data"

export default function ExperiencePage() {
  return (
    <main className="max-w-5xl mx-auto px-4 py-14 md:py-20">
      <div className="text-center mb-14">
        <h1 className="font-pixel text-2xl sm:text-3xl md:text-4xl text-vibrant-orange mb-4">
          EXPERIENCE
        </h1>
        <div className="w-24 h-1.5 bg-vibrant-orange border border-border mx-auto mb-5" />
        <p className="font-mono text-base sm:text-lg text-ink-muted max-w-2xl mx-auto">
          My professional journey building scalable SaaS, fintech, and MERN applications.
        </p>
      </div>

      {/* Work Experience Timeline */}
      <section className="mb-16">
        <h2 className="font-pixel text-lg sm:text-xl text-dark-green mb-8">
          WORK HISTORY
        </h2>

        <div className="relative space-y-8 pl-6 sm:pl-8 border-l-4 border-border">
          {EXPERIENCES.map((exp) => (
            <article
              key={`${exp.company}-${exp.duration}`}
              className="pixel-card pixel-card-interactive relative"
            >
              {/* Timeline Node */}
              <span
                className={`absolute -left-[34px] sm:-left-[42px] top-6 w-4 h-4 border-2 border-border ${
                  exp.current ? "bg-lime-green animate-pulse" : "bg-vibrant-orange"
                }`}
              />

              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5 mb-1.5">
                    <h3 className="font-pixel text-sm sm:text-base text-dark-green">
                      {exp.title}
                    </h3>
                    {exp.current && (
                      <span className="px-2 py-0.5 bg-lime-green text-[#1e3a0f] border border-border font-pixel text-[9px]">
                        CURRENT
                      </span>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-sm text-bright-blue font-semibold">
                    <span className="inline-flex items-center gap-1.5">
                      <Building2 size={14} />
                      {exp.company}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-ink-muted font-normal">
                      <MapPin size={14} className="text-vibrant-orange" />
                      {exp.location}
                    </span>
                  </div>
                </div>

                <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-surface-alt border-2 border-border font-mono text-xs text-dark-green shrink-0 self-start">
                  <Calendar size={13} className="text-vibrant-orange" />
                  {exp.duration}
                </span>
              </div>

              <p className="font-mono text-sm text-ink-muted leading-relaxed mb-4">
                {exp.description}
              </p>

              <ul className="space-y-1.5 mb-5">
                {exp.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 font-mono text-sm text-dark-green"
                  >
                    <CheckCircle2
                      size={15}
                      className="text-vibrant-orange shrink-0 mt-0.5"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-1.5">
                {exp.tech.map((t) => (
                  <span
                    key={t}
                    className="bg-surface-alt text-dark-green px-2 py-0.5 font-mono text-xs border border-border"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Education & Certifications */}
      <div className="grid md:grid-cols-2 gap-8">
        <section>
          <h2 className="font-pixel text-base sm:text-lg text-dark-green mb-6 flex items-center gap-2">
            <GraduationCap size={20} className="text-vibrant-orange" />
            <span>EDUCATION</span>
          </h2>
          <div className="space-y-5">
            {EDUCATION.map((edu) => (
              <div key={edu.degree} className="pixel-card p-5">
                <h3 className="font-pixel text-xs sm:text-sm text-vibrant-orange mb-2 leading-snug">
                  {edu.degree}
                </h3>
                <p className="font-mono text-sm text-dark-green mb-3">
                  {edu.institution}
                </p>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs text-ink-muted flex items-center gap-1.5">
                    <Calendar size={13} />
                    {edu.duration}
                  </span>
                  <span className="bg-lime-green text-[#1e3a0f] px-2.5 py-0.5 font-pixel text-[10px] border border-border">
                    {edu.grade}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="font-pixel text-base sm:text-lg text-dark-green mb-6 flex items-center gap-2">
            <Award size={20} className="text-vibrant-orange" />
            <span>CERTIFICATIONS</span>
          </h2>
          <div className="space-y-5">
            {CERTIFICATIONS.map((cert) => (
              <div key={cert.title} className="pixel-card p-5">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h3 className="font-pixel text-xs sm:text-sm text-dark-green leading-snug">
                    {cert.title}
                  </h3>
                  <span className="px-2 py-0.5 bg-gold text-[#1e3a0f] font-pixel text-[9px] border border-border shrink-0">
                    {cert.category}
                  </span>
                </div>
                <div className="flex items-center justify-between font-mono text-xs text-ink-muted">
                  <span className="text-bright-blue font-semibold">{cert.issuer}</span>
                  <span>{cert.date}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  )
}

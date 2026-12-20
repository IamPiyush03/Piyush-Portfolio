import { SKILL_CATEGORIES } from "@/lib/portfolio-data"
import { SkillBar } from "@/components/skill-bar"
import { LazyTechVoxelUniverse } from "@/components/3d/dynamic-scenes"

export default function SkillsPage() {
  return (
    <main className="max-w-6xl mx-auto px-4 py-14 md:py-20">
      <div className="text-center mb-12">
        <h1 className="font-pixel text-2xl sm:text-3xl md:text-4xl text-vibrant-orange mb-4">
          SKILLS &amp; EXPERTISE
        </h1>
        <div className="w-24 h-1.5 bg-vibrant-orange border border-border mx-auto mb-5" />
        <p className="font-mono text-base sm:text-lg text-ink-muted max-w-2xl mx-auto">
          My technical arsenal built through production internships, continuous learning, and full-stack projects.
        </p>
      </div>

      <LazyTechVoxelUniverse />

      <div className="space-y-14">
        {SKILL_CATEGORIES.map((category) => (
          <section key={category.id}>
            <div className="flex items-center gap-4 mb-6">
              <h2 className="font-pixel text-base sm:text-lg text-dark-green shrink-0">
                {category.title}
              </h2>
              <div className="h-0.5 flex-1 bg-border/30" />
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {category.skills.map((skill, index) => (
                <SkillBar key={skill.name} skill={skill} index={index} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </main>
  )
}

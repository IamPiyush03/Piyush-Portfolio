import { Briefcase, Rocket, Cpu, GraduationCap } from "lucide-react"
import { QUICK_STATS } from "@/lib/portfolio-data"
import { Tilt3D } from "@/components/tilt-3d"

const iconMap = {
  briefcase: Briefcase,
  rocket: Rocket,
  cpu: Cpu,
  graduationCap: GraduationCap,
}

export default function QuickStats() {
  return (
    <section className="py-14 px-4 bg-surface border-y-4 border-border">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="font-pixel text-xl md:text-2xl text-vibrant-orange mb-2">
            QUICK STATS
          </h2>
          <p className="font-mono text-sm text-ink-muted">
            Snapshot of engineering experience &amp; academic record
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
          {QUICK_STATS.map((stat) => {
            const Icon = iconMap[stat.iconName]
            return (
              <Tilt3D key={stat.label} maxTilt={6}>
                <div className="pixel-card pixel-card-interactive flex flex-col items-center text-center p-5 h-full">
                  <div
                    className={`w-11 h-11 border-2 border-border shadow-[3px_3px_0px_var(--shadow-ink)] flex items-center justify-center mb-4 ${stat.accent}`}
                  >
                    <Icon size={20} />
                  </div>
                  <div className="font-pixel text-2xl md:text-3xl text-vibrant-orange mb-1.5">
                    {stat.number}
                  </div>
                  <div className="font-pixel text-[11px] text-dark-green mb-1">
                    {stat.label}
                  </div>
                  <div className="font-mono text-xs text-ink-muted">
                    {stat.sublabel}
                  </div>
                </div>
              </Tilt3D>
            )
          })}
        </div>
      </div>
    </section>
  )
}

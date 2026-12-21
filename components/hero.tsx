"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { AVATAR_PLACEHOLDER } from "@/assets/images"
import { PROFILE } from "@/lib/portfolio-data"
import { Tilt3D } from "@/components/tilt-3d"
import { LazyVoxelBackdrop } from "@/components/3d/dynamic-scenes"
import { Download, Mail, Github, Linkedin, MapPin, ArrowRight, Code2 } from "lucide-react"

export default function Hero() {
  const [currentSkill, setCurrentSkill] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSkill((prev) => (prev + 1) % PROFILE.heroSkills.length)
    }, 2200)
    return () => clearInterval(interval)
  }, [])

  return (
    <section className="relative py-16 md:py-24 px-4 overflow-hidden">
      <LazyVoxelBackdrop />
      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Left Column - Text Content */}
          <div className="lg:col-span-7 space-y-7">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 px-3 py-1 bg-lime-green text-[#1e3a0f] border-2 border-border font-pixel text-[10px] shadow-[3px_3px_0px_var(--shadow-ink)]">
                <span className="w-2 h-2 bg-[#1e3a0f] animate-pulse" />
                {PROFILE.availability}
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-mono text-ink-muted">
                <MapPin size={15} className="text-vibrant-orange shrink-0" />
                {PROFILE.location}
              </span>
            </div>

            <div className="space-y-3">
              <h1 className="font-pixel text-3xl sm:text-4xl md:text-5xl text-vibrant-orange leading-[1.2] tracking-tight">
                PIYUSH
                <br />
                DHONDGE
              </h1>
              <p className="font-pixel text-sm sm:text-base text-dark-green pt-1">
                {PROFILE.role}
              </p>
              <p className="font-mono text-base sm:text-lg text-bright-blue font-semibold">
                {PROFILE.specialty}
              </p>
            </div>

            {/* Animated Skill Cycler */}
            <div className="inline-flex flex-wrap items-center gap-2.5 px-4 py-2.5 bg-surface border-2 border-border shadow-[4px_4px_0px_var(--shadow-ink)]">
              <span className="font-mono text-sm text-ink-muted">
                $ stack --focus
              </span>
              <span
                key={currentSkill}
                className="font-pixel text-xs sm:text-sm text-vibrant-orange skill-reveal"
              >
                {PROFILE.heroSkills[currentSkill]}
              </span>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 pt-1">
              <Link href="/projects" className="pixel-button-primary gap-2">
                <span>View Projects</span>
                <ArrowRight size={15} />
              </Link>
              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="pixel-button gap-2"
              >
                <Download size={15} />
                <span>Resume</span>
              </a>
              <Link href="/contact" className="pixel-button-secondary gap-2">
                <Mail size={15} />
                <span>Contact</span>
              </Link>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-3 pt-1">
              <span className="font-mono text-xs text-ink-muted uppercase tracking-wider">
                Links:
              </span>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="p-2.5 border-2 border-border bg-surface text-dark-green shadow-[3px_3px_0px_var(--shadow-ink)] hover:bg-vibrant-orange hover:text-white hover:-translate-x-0.5 hover:-translate-y-0.5 transition-all"
              >
                <Github size={18} />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="p-2.5 border-2 border-border bg-surface text-dark-green shadow-[3px_3px_0px_var(--shadow-ink)] hover:bg-bright-blue hover:text-white hover:-translate-x-0.5 hover:-translate-y-0.5 transition-all"
              >
                <Linkedin size={18} />
              </a>
            </div>
          </div>

          {/* Right Column - Retro Dev Window Avatar (GIF + 3D Tilt) */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <Tilt3D maxTilt={7} className="w-full max-w-sm">
              <div className="w-full bg-surface border-2 border-border shadow-[8px_8px_0px_var(--shadow-ink)] relative">
              {/* Retro Window Bar */}
              <div className="pixel-window-bar">
                <span className="text-dark-green flex items-center gap-1.5">
                  <Code2 size={13} className="text-vibrant-orange" />
                  PLAYER_01.EXE
                </span>
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 bg-gold border border-border inline-block" />
                  <span className="w-2.5 h-2.5 bg-lime-green border border-border inline-block" />
                  <span className="w-2.5 h-2.5 bg-vibrant-orange border border-border inline-block" />
                </div>
              </div>

              {/* Avatar Frame */}
              <div className="p-5">
                <div className="aspect-square bg-gradient-to-br from-bright-blue to-vibrant-orange p-2 border-2 border-border">
                  <div className="relative w-full h-full bg-surface border-2 border-border overflow-hidden">
                    <Image
                      src={AVATAR_PLACEHOLDER}
                      alt="Piyush Dhondge animated pixel avatar"
                      fill
                      sizes="(max-width: 768px) 80vw, 340px"
                      className="object-cover"
                      unoptimized
                      priority
                    />
                  </div>
                </div>

                {/* Status Footer inside Window */}
                <div className="mt-4 flex items-center justify-between text-xs font-mono">
                  <span className="px-2 py-1 bg-lime-green text-[#1e3a0f] border-2 border-border font-pixel text-[10px]">
                    LVL 23 DEV
                  </span>
                  <span className="text-ink-muted font-semibold">
                    MERN • NEXT • AI
                  </span>
                </div>
              </div>
              </div>
            </Tilt3D>
          </div>
        </div>
      </div>
    </section>
  )
}

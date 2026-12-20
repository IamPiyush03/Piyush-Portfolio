import Link from "next/link"
import { Mail, Download, MapPin, Phone } from "lucide-react"
import { PROFILE } from "@/lib/portfolio-data"

export default function CallToAction() {
  return (
    <section className="py-16 md:py-20 px-4 bg-vibrant-orange border-t-4 border-border">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="font-pixel text-xl sm:text-2xl md:text-3xl text-white mb-5 leading-snug">
          READY TO BUILD SOMETHING AMAZING?
        </h2>

        <p className="font-mono text-base sm:text-lg text-white/95 mb-8 max-w-2xl mx-auto leading-relaxed">
          I&apos;m currently open to full-time SDE / Full-Stack roles and impactful engineering projects. Let&apos;s turn your ideas into fast, scalable products.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link
            href="/contact"
            className="pixel-button bg-white text-[#1e3a0f] hover:bg-cream gap-2 px-6 py-3"
          >
            <Mail size={16} />
            <span>Get In Touch</span>
          </Link>

          <a
            href={PROFILE.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="pixel-button bg-[#1e3a0f] text-white hover:bg-[#2a5016] gap-2 px-6 py-3"
          >
            <Download size={16} />
            <span>Download Resume</span>
          </a>
        </div>

        <div className="mt-10 pt-8 border-t-2 border-white/25">
          <div className="flex flex-wrap gap-6 justify-center items-center font-mono text-sm text-white/95">
            <a
              href={`mailto:${PROFILE.email}`}
              className="flex items-center gap-2 hover:underline"
            >
              <Mail size={15} />
              <span>{PROFILE.email}</span>
            </a>
            <a
              href={`tel:${PROFILE.phone}`}
              className="flex items-center gap-2 hover:underline"
            >
              <Phone size={15} />
              <span>{PROFILE.phone}</span>
            </a>
            <span className="flex items-center gap-2">
              <MapPin size={15} />
              <span>Pune, India</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}

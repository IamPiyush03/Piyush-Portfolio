import Link from "next/link"
import { Github, Linkedin, Mail, MapPin, Phone, FileText } from "lucide-react"
import { PROFILE } from "@/lib/portfolio-data"

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/skills", label: "Skills" },
  { href: "/projects", label: "Projects" },
  { href: "/experience", label: "Experience" },
  { href: "/contact", label: "Contact" },
]

export function Footer() {
  return (
    <footer className="bg-[#1e3a0f] dark:bg-[#0b100a] text-[#f5f5dc] border-t-4 border-border mt-16">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid gap-10 md:grid-cols-3">
          {/* Brand Section */}
          <div>
            <h3 className="font-pixel text-base text-vibrant-orange mb-4">
              {PROFILE.name.toUpperCase()}
            </h3>
            <p className="font-mono text-[#f5f5dc]/85 text-sm leading-relaxed mb-4">
              Full-stack engineer specializing in MERN, Next.js, TypeScript, and AI-integrated web applications.
            </p>
            <span className="inline-flex items-center gap-2 px-2.5 py-1 bg-[#7ce84b] text-[#1e3a0f] font-pixel text-[10px] border-2 border-[#f5f5dc]">
              <span className="w-2 h-2 bg-[#1e3a0f] inline-block" />
              {PROFILE.availability}
            </span>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-pixel text-xs text-gold mb-4">QUICK LINKS</h4>
            <nav className="grid grid-cols-2 gap-y-2 gap-x-4">
              {quickLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="font-mono text-[#f5f5dc]/80 hover:text-vibrant-orange transition-colors text-sm"
                >
                  &gt; {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact & Social */}
          <div>
            <h4 className="font-pixel text-xs text-gold mb-4">CONNECT</h4>
            <div className="space-y-2.5 mb-6 text-sm font-mono text-[#f5f5dc]/85">
              <a
                href={`mailto:${PROFILE.email}`}
                className="hover:text-vibrant-orange transition-colors flex items-center gap-2"
              >
                <Mail className="w-4 h-4 text-vibrant-orange shrink-0" />
                <span className="truncate">{PROFILE.email}</span>
              </a>
              <a
                href={`tel:${PROFILE.phone}`}
                className="hover:text-vibrant-orange transition-colors flex items-center gap-2"
              >
                <Phone className="w-4 h-4 text-vibrant-orange shrink-0" />
                <span>{PROFILE.phone}</span>
              </a>
              <p className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-vibrant-orange shrink-0" />
                <span>{PROFILE.location}</span>
              </p>
            </div>

            <div className="flex gap-3">
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="bg-[#3b7ddd] text-white border-2 border-[#f5f5dc] shadow-[3px_3px_0px_#000] hover:-translate-x-0.5 hover:-translate-y-0.5 p-2.5 transition-transform"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="bg-[#f5f5dc] text-[#1e3a0f] border-2 border-[#f5f5dc] shadow-[3px_3px_0px_#ff6b35] hover:-translate-x-0.5 hover:-translate-y-0.5 p-2.5 transition-transform"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Resume"
                className="bg-vibrant-orange text-white border-2 border-[#f5f5dc] shadow-[3px_3px_0px_#000] hover:-translate-x-0.5 hover:-translate-y-0.5 p-2.5 transition-transform"
              >
                <FileText className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t-2 border-[#f5f5dc]/20 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs font-mono text-[#f5f5dc]/70">
          <p>© {new Date().getFullYear()} {PROFILE.name}. All rights reserved.</p>
          <p>Built with Next.js, TypeScript &amp; Tailwind CSS</p>
        </div>
      </div>
    </footer>
  )
}

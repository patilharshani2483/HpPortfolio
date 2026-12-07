import { motion } from 'framer-motion'
import { ArrowUp, ArrowUpRight, Mail, ChevronRight } from 'lucide-react'
import { FaHeart } from 'react-icons/fa'
import { NAV_LINKS, PROFILE, SOCIAL_LINKS } from '../data/portfolioData'

export default function Footer() {
  return (
    <footer className="relative z-10 overflow-hidden bg-black">
      {/* Top Glowing Cyan Accent Line */}
      <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-cyan-400/60 to-transparent" />

      {/* Subtle Ambient Bottom Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/2 -translate-x-1/2 w-[560px] h-48 rounded-full bg-cyan-500/10 blur-[110px]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 pt-14 pb-8">
        {/* Top CTA Banner */}
        <div className="rounded-3xl border border-cyan-400/20 bg-white/[0.03] backdrop-blur-xl p-6 sm:p-8 mb-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-[0_0_50px_rgba(34,211,238,0.06)]">
          <div>
            <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-cyan-300 font-semibold mb-2">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
              {PROFILE.badge}
            </span>
            <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
              Have a project or role in mind?{' '}
              <span className="text-cyan-400">Let&apos;s connect.</span>
            </h3>
          </div>

          <div className="flex flex-wrap gap-3 shrink-0">
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-white/15 bg-white/[0.04] text-white text-sm font-semibold hover:border-cyan-400/45 hover:text-cyan-300 transition-colors"
            >
              <Mail size={16} className="text-cyan-400" />
              Email Me
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-cyan-300 to-cyan-400 text-black text-sm font-bold shadow-[0_8px_24px_rgba(34,211,238,0.28)] hover:brightness-105 transition-all"
            >
              Send Message
              <ArrowUpRight size={16} />
            </a>
          </div>
        </div>

        {/* Main Footer Columns */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 items-start">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-300 via-cyan-400 to-cyan-500 p-[1.5px] shadow-[0_0_20px_rgba(34,211,238,0.35)]">
                <div className="w-full h-full rounded-[10px] bg-black flex items-center justify-center">
                  <span className="font-display text-sm font-extrabold text-cyan-400">
                    HP
                  </span>
                </div>
              </div>

              <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight">
                <span className="text-cyan-400">{PROFILE.brand}</span>
                <span className="text-white">.</span>
              </h2>
            </div>

            <p className="text-white/75 leading-relaxed text-sm sm:text-base max-w-md">
              <span className="text-cyan-300 font-semibold">{PROFILE.role}</span>{' '}
              building scalable Java backends, clean REST APIs, and responsive
              React interfaces.
            </p>
          </div>

          <div className="flex flex-col items-start lg:items-center">
            <h3 className="font-display text-lg font-bold mb-4 text-white">
              Quick <span className="text-cyan-400">Links</span>
            </h3>

            <div className="grid grid-cols-2 gap-x-8 gap-y-2.5">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="group flex items-center gap-1.5 text-white/80 hover:text-cyan-400 transition-colors duration-200 text-sm sm:text-base font-medium"
                >
                  <ChevronRight
                    size={15}
                    className="text-cyan-400 group-hover:translate-x-1 transition-transform"
                  />
                  <span>{item.label}</span>
                </a>
              ))}
            </div>
          </div>

          <div className="lg:text-right">
            <h3 className="font-display text-lg font-bold mb-3 text-white">
              Connect <span className="text-cyan-400">With Me</span>
            </h3>

            <p className="text-white/75 text-sm leading-relaxed mb-5 max-w-sm lg:ml-auto">
              Stay connected for projects, collaborations, and developer
              updates.
            </p>

            <div className="flex lg:justify-end gap-3 flex-wrap">
              {SOCIAL_LINKS.map((social) => {
                const Icon = social.icon
                return (
                  <motion.a
                    key={social.name}
                    href={social.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    whileHover={{ y: -4, scale: 1.06 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-11 h-11 rounded-xl border border-white/15 bg-white/[0.04] backdrop-blur-xl flex items-center justify-center text-white hover:text-cyan-400 hover:border-cyan-400/50 hover:bg-cyan-400/10 transition-colors duration-200"
                  >
                    <Icon size={19} />
                  </motion.a>
                )
              })}
            </div>
          </div>
        </div>

        <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent my-8" />

        {/* Bottom Copyright Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/75 text-xs sm:text-sm flex flex-wrap items-center justify-center gap-1.5 text-center">
            <span>
              &copy; {new Date().getFullYear()}{' '}
              <span className="text-cyan-400 font-semibold">{PROFILE.name}</span>.
              Crafted with
            </span>
            <FaHeart className="text-cyan-400 animate-pulse" size={12} />
            <span>using React &amp; Tailwind CSS</span>
          </p>

          <a
            href="#home"
            className="group inline-flex items-center gap-2.5 px-4 py-2 rounded-xl border border-white/15 bg-white/[0.04] hover:bg-cyan-400/10 hover:border-cyan-400/40 transition-colors duration-200"
          >
            <span className="text-xs sm:text-sm font-medium text-white group-hover:text-cyan-300 transition-colors">
              Back to Top
            </span>
            <span className="w-7 h-7 rounded-lg bg-cyan-400 text-black flex items-center justify-center group-hover:-translate-y-0.5 transition-transform">
              <ArrowUp size={15} strokeWidth={2.4} />
            </span>
          </a>
        </div>
      </div>
    </footer>
  )
}

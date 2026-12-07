import { useState, useEffect } from 'react'
import { Menu, X, ArrowUpRight, Download } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { NAV_LINKS, PROFILE } from '../data/portfolioData'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenu, setMobileMenu] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    const handleScroll = () => {
      const next = window.scrollY > 24
      setScrolled((prev) => (prev === next ? prev : next))
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })

    const sections = NAV_LINKS.map((item) => document.getElementById(item.id)).filter(
      Boolean
    )
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        })
      },
      { rootMargin: '-40% 0px -50% 0px', threshold: 0.01 }
    )

    sections.forEach((section) => observer.observe(section))

    return () => {
      window.removeEventListener('scroll', handleScroll)
      observer.disconnect()
    }
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-colors duration-300 ease-out ${
        scrolled
          ? 'bg-black/85 backdrop-blur-md border-b border-white/10 shadow-[0_10px_35px_rgba(0,0,0,0.8)]'
          : 'bg-gradient-to-b from-black/85 via-black/40 to-transparent'
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className={`max-w-7xl mx-auto px-5 sm:px-6 flex items-center justify-between gap-6 transition-all duration-300 ease-out ${
          scrolled ? 'py-3.5' : 'py-4'
        }`}
      >
        {/* Brand Emblem & Wordmark */}
        <a
          href="#home"
          className="group flex items-center gap-3 select-none shrink-0"
        >
          <div className="relative w-9 h-9 rounded-lg bg-gradient-to-br from-cyan-300 via-cyan-400 to-cyan-500 p-[1.5px] shadow-[0_0_18px_rgba(34,211,238,0.28)] group-hover:shadow-[0_0_28px_rgba(34,211,238,0.6)] group-hover:-translate-y-0.5 transition-all duration-300 ease-out">
            <div className="w-full h-full rounded-[6px] bg-black flex items-center justify-center">
              <span className="font-display text-sm font-extrabold tracking-tight text-cyan-400">
                HP
              </span>
            </div>
          </div>

          <div className="flex items-center gap-1 font-display text-2xl sm:text-[1.65rem] font-bold tracking-tight">
            <span className="bg-gradient-to-r from-white via-cyan-100 to-cyan-400 bg-clip-text text-transparent transition-all duration-300 ease-out">
              {PROFILE.brand}
            </span>
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.95)] mt-2.5" />
          </div>
        </a>

        {/* Clean Borderless Desktop Links */}
        <div className="hidden md:flex items-center gap-7 lg:gap-9">
          {NAV_LINKS.map((item) => {
            const isActive = activeSection === item.id
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`group relative py-1.5 font-display text-[15px] tracking-[0.02em] font-medium transition-all duration-300 ease-out ${
                  isActive
                    ? 'text-cyan-400 font-semibold'
                    : 'text-white/85 hover:text-cyan-300 hover:-translate-y-0.5'
                }`}
              >
                <span className="relative z-10">{item.label}</span>

                {!isActive && (
                  <span className="absolute left-0 -bottom-0.5 w-full h-[2px] bg-gradient-to-r from-cyan-300 to-cyan-400 scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-300 ease-out" />
                )}

                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute left-0 -bottom-0.5 w-full h-[2px] bg-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.85)]"
                  />
                )}
              </a>
            )
          })}
        </div>

        {/* Right Action Controls (Desktop) */}
        <div className="hidden md:flex items-center gap-3 shrink-0">
          <a
            href={PROFILE.resumeUrl}
            download={PROFILE.resumeFilename}
            className="hidden xl:inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-white/15 bg-white/[0.03] text-white/90 font-display text-sm font-medium hover:border-cyan-400/50 hover:text-cyan-300 hover:bg-cyan-400/10 hover:-translate-y-0.5 transition-all duration-300 ease-out"
          >
            <Download size={14} className="text-cyan-400" />
            <span>Resume</span>
          </a>

          <a
            href="#contact"
            className="group inline-flex items-center gap-1.5 px-5 py-2 rounded-lg bg-cyan-400 text-black font-display text-sm font-bold shadow-[0_6px_22px_rgba(34,211,238,0.28)] hover:bg-cyan-300 hover:shadow-[0_10px_28px_rgba(34,211,238,0.45)] hover:-translate-y-0.5 transition-all duration-300 ease-out"
          >
            <span>Hire Me</span>
            <ArrowUpRight
              size={15}
              strokeWidth={2.5}
              className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300 ease-out"
            />
          </a>
        </div>

        {/* Mobile Right Controls */}
        <div className="flex md:hidden items-center gap-2">
          <a
            href="#contact"
            className="inline-flex items-center gap-1 px-3.5 py-2 rounded-lg bg-cyan-400 text-black font-display text-xs font-bold shadow-[0_4px_16px_rgba(34,211,238,0.3)]"
          >
            Hire Me
            <ArrowUpRight size={13} strokeWidth={2.5} />
          </a>

          <button
            type="button"
            aria-label={mobileMenu ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenu}
            onClick={() => setMobileMenu((prev) => !prev)}
            className="p-2 rounded-lg border border-white/15 bg-white/[0.05] text-white hover:border-cyan-400/40 transition-colors duration-200"
          >
            {mobileMenu ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {scrolled && (
        <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-cyan-400/45 to-transparent" />
      )}

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenu && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="md:hidden overflow-hidden bg-black/95 border-t border-white/10"
          >
            <div className="flex flex-col px-5 py-5 gap-1.5">
              {NAV_LINKS.map((item, idx) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMobileMenu(false)}
                  className={`flex items-center justify-between px-4 py-3 rounded-lg font-display text-sm font-medium transition-colors duration-200 ${
                    activeSection === item.id
                      ? 'bg-cyan-400/15 text-cyan-300 border border-cyan-400/30 font-semibold'
                      : 'text-white/85 hover:bg-white/5 hover:text-cyan-400'
                  }`}
                >
                  <span>{item.label}</span>
                  <span className="text-[11px] font-mono text-cyan-400/70">
                    0{idx + 1}
                  </span>
                </a>
              ))}

              <div className="grid grid-cols-2 gap-3 mt-3 pt-3 border-t border-white/10">
                <a
                  href={PROFILE.resumeUrl}
                  download={PROFILE.resumeFilename}
                  onClick={() => setMobileMenu(false)}
                  className="flex items-center justify-center gap-2 px-4 py-3 rounded-lg border border-white/15 bg-white/[0.04] text-white font-display text-sm font-semibold"
                >
                  <Download size={15} className="text-cyan-400" />
                  Resume
                </a>
                <a
                  href="#contact"
                  onClick={() => setMobileMenu(false)}
                  className="flex items-center justify-center gap-1.5 px-4 py-3 rounded-lg bg-cyan-400 text-black font-display text-sm font-bold"
                >
                  Hire Me
                  <ArrowUpRight size={15} strokeWidth={2.5} />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

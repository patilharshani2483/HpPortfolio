import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowRight,
  Download,
  Copy,
  Check,
  Server,
  MousePointer2,
} from 'lucide-react'
import { HERO_STATS, PROFILE } from '../data/portfolioData'

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      delay,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
}

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0)
  const [copiedEmail, setCopiedEmail] = useState(false)

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PROFILE.rolesList.length)
    }, 2800)
    return () => clearInterval(timer)
  }, [])

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setCopiedEmail(true)
      setTimeout(() => setCopiedEmail(false), 2000)
    } catch {
      setCopiedEmail(false)
    }
  }

  return (
    <section
      id="home"
      className="relative min-h-[82vh] overflow-hidden flex items-center px-5 sm:px-6 pt-24 pb-8 lg:pt-28 lg:pb-10"
    >
      <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-12 lg:gap-16 items-center relative z-10">
        {/* Left Side */}
        <div className="text-center lg:text-left">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={0.08}
            className="inline-flex items-center gap-3 px-4 sm:px-5 py-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 backdrop-blur-2xl text-cyan-300 shadow-[0_0_24px_rgba(34,211,238,0.15)]"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-cyan-400" />
            </span>
            <span className="text-xs sm:text-sm font-medium tracking-wide">
              {PROFILE.badge}
            </span>
          </motion.div>

          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={0.16}
            className="mt-7 font-display text-4xl sm:text-6xl xl:text-[4.35rem] font-extrabold leading-[1.03] text-white"
          >
            Crafting
            <span className="block mt-1.5 gradient-text">
              Future-Ready
            </span>
            Digital Products
          </motion.h1>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={0.28}
            className="mt-7 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-2 sm:gap-3"
          >
            <div className="hidden sm:block w-10 h-[2px] bg-gradient-to-r from-cyan-400 to-transparent" />
            <h2 className="text-lg sm:text-2xl text-white font-medium">
              Hi, I&apos;m{' '}
              <span className="font-display font-bold text-cyan-400">
                {PROFILE.name}
              </span>
            </h2>
          </motion.div>

          {/* Smooth Animated Role Line */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={0.34}
            className="mt-3 h-7 overflow-hidden flex items-center justify-center lg:justify-start"
          >
            <AnimatePresence mode="wait">
              <motion.span
                key={PROFILE.rolesList[roleIndex]}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35 }}
                className="text-sm sm:text-base font-semibold tracking-wide text-cyan-300"
              >
                {PROFILE.rolesList[roleIndex]}
              </motion.span>
            </AnimatePresence>
          </motion.div>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={0.42}
            className="mt-5 max-w-xl mx-auto lg:mx-0 text-base sm:text-lg leading-relaxed text-white/80"
          >
            Focused on building scalable{' '}
            <span className="text-cyan-300 font-medium">Java &amp; Spring Boot</span>{' '}
            backends, RESTful APIs, and responsive{' '}
            <span className="text-cyan-300 font-medium">React</span> interfaces
            engineered for speed and clean user experience.
          </motion.p>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={0.5}
            className="flex flex-wrap justify-center lg:justify-start gap-3.5 sm:gap-4 mt-9"
          >
            <motion.a
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              href="#projects"
              className="group relative overflow-hidden px-6 sm:px-7 py-3.5 sm:py-4 rounded-2xl bg-cyan-400 text-black font-bold shadow-[0_10px_40px_rgba(34,211,238,0.32)] hover:bg-cyan-300 transition-colors"
            >
              <span className="relative flex items-center gap-2.5 text-sm sm:text-base">
                Explore Projects
                <ArrowRight
                  size={18}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </span>
            </motion.a>

            <motion.a
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              href={PROFILE.resumeUrl}
              download={PROFILE.resumeFilename}
              className="group px-6 sm:px-7 py-3.5 sm:py-4 rounded-2xl border border-white/20 bg-white/[0.04] backdrop-blur-2xl hover:bg-white/10 hover:border-cyan-400/50 transition-colors duration-300 text-white font-semibold flex items-center gap-2.5 text-sm sm:text-base"
            >
              Resume
              <Download
                size={18}
                className="text-cyan-400 group-hover:translate-y-0.5 transition-transform"
              />
            </motion.a>

            <motion.button
              type="button"
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              onClick={handleCopyEmail}
              className="px-5 py-3.5 sm:py-4 rounded-2xl border border-cyan-400/25 bg-cyan-400/10 hover:bg-cyan-400/20 transition-colors text-cyan-300 font-semibold flex items-center gap-2 text-sm sm:text-base"
            >
              {copiedEmail ? (
                <>
                  <Check size={17} />
                  Copied!
                </>
              ) : (
                <>
                  <Copy size={16} />
                  Copy Email
                </>
              )}
            </motion.button>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={0.62}
            className="grid grid-cols-3 gap-5 sm:gap-10 mt-12 pt-8 border-t border-white/10 max-w-lg mx-auto lg:mx-0"
          >
            {HERO_STATS.map((item) => (
              <motion.div
                key={item.label}
                whileHover={{ y: -4 }}
                className="group"
              >
                <h3 className="font-display text-2xl sm:text-4xl font-extrabold text-cyan-400">
                  {item.number}
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm text-white/80">
                  {item.label}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Right Side */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex justify-center py-6"
        >
          <div className="relative">
            <div className="hidden sm:block absolute -inset-4 rounded-full bg-cyan-400/15 blur-2xl pointer-events-none" />
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-300 via-cyan-400 to-cyan-500 opacity-70 will-change-transform"
            />

            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              className="hidden sm:block absolute -inset-7 rounded-full border border-cyan-400/20 pointer-events-none"
            >
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-cyan-400 shadow-[0_0_20px_rgba(34,211,238,0.95)]" />
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-3.5 h-3.5 rounded-full bg-cyan-300 shadow-[0_0_20px_rgba(103,232,249,0.85)]" />
            </motion.div>

            <div className="relative z-10">
              <div className="hidden sm:block absolute inset-0 bg-cyan-400/15 blur-[90px] rounded-full" />

              <div className="relative p-2.5 sm:p-3 rounded-full bg-black border border-cyan-400/30 shadow-[0_0_70px_rgba(34,211,238,0.2)]">
                <div className="p-1.5 sm:p-2 rounded-full bg-gradient-to-r from-cyan-400/50 via-cyan-300/40 to-cyan-500/50">
                  <img
                    src={PROFILE.avatar}
                    alt={PROFILE.name}
                    className="w-56 h-56 sm:w-80 sm:h-80 lg:w-[410px] lg:h-[410px] rounded-full object-cover object-top"
                  />
                </div>
              </div>

              <motion.div
                animate={{ y: [-6, 6, -6] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="hidden md:flex absolute top-8 -left-10 items-center gap-3 px-4 py-3 rounded-2xl bg-black/90 border border-cyan-400/35 backdrop-blur-md shadow-[0_12px_32px_rgba(34,211,238,0.18)]"
              >
                <div className="w-9 h-9 rounded-xl bg-cyan-400/15 border border-cyan-400/35 flex items-center justify-center shrink-0">
                  <Server size={18} className="text-cyan-400" />
                </div>
                <div>
                  <p className="text-sm text-white font-semibold">
                    Java &amp; <span className="text-cyan-400">Spring Boot</span>
                  </p>
                  <p className="text-xs text-white/75">REST APIs &bull; MySQL</p>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [6, -6, 6] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="hidden md:flex absolute bottom-8 -right-8 items-center gap-3 px-4 py-3 rounded-2xl bg-black/90 border border-cyan-400/25 backdrop-blur-2xl shadow-xl"
              >
                <MousePointer2 size={18} className="text-cyan-400" />
                <div>
                  <p className="text-sm text-white font-semibold">Smooth Experience</p>
                  <p className="text-xs text-white/75">Fast &amp; Responsive</p>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

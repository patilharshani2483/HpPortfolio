import { useState } from 'react'
import { motion } from 'framer-motion'
import { Calendar, BookOpen, Sparkles } from 'lucide-react'
import { EDUCATION_TIMELINE } from '../data/portfolioData'

export default function Education() {
  const [activeIndex, setActiveIndex] = useState(null)

  const handleToggle = (index) => {
    setActiveIndex((prev) => (prev === index ? null : index))
  }

  return (
    <section
      id="education"
      className="py-8 md:py-10 px-5 sm:px-6 relative overflow-hidden scroll-mt-20"
    >
      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          viewport={{ once: true, amount: 0.12 }}
          className="text-center mb-7 md:mb-9"
        >
          <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 text-cyan-300 mb-4">
            <Sparkles size={15} />
            <span className="uppercase tracking-[0.25em] text-xs sm:text-sm font-semibold">
              My Academic Journey
            </span>
          </div>

          <h2 className="font-display text-4xl sm:text-5xl font-extrabold text-white">
            My <span className="text-cyan-400">Education</span>
          </h2>
        </motion.div>

        <div className="relative border-l border-cyan-400/35 ml-3 sm:ml-6 space-y-6 sm:space-y-7">
          {EDUCATION_TIMELINE.map((item, index) => {
            const Icon = item.icon
            const isActive = activeIndex === index

            return (
              <motion.div
                key={item.degree}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                viewport={{ once: true, amount: 0.12 }}
                className="relative pl-7 sm:pl-10"
              >
                {/* Timeline Dot */}
                <div
                  className={`absolute -left-[10px] top-5 w-5 h-5 rounded-full ring-4 ring-black transition-all duration-300 ${
                    isActive
                      ? 'bg-cyan-300 scale-125 shadow-[0_0_24px_rgba(34,211,238,1)]'
                      : 'bg-cyan-400 shadow-[0_0_16px_rgba(34,211,238,0.8)]'
                  }`}
                />

                {/* Clickable + Hoverable Card */}
                <motion.div
                  role="button"
                  tabIndex={0}
                  aria-pressed={isActive}
                  onClick={() => handleToggle(index)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      handleToggle(index)
                    }
                  }}
                  whileTap={{ scale: 0.99 }}
                  className={`group cursor-pointer select-none rounded-[2rem] p-6 sm:p-8 transition-all duration-300 ease-out transform-gpu glass-panel ${
                    isActive
                      ? '-translate-y-1.5 border-cyan-400/75 bg-cyan-400/[0.08] shadow-[0_14px_40px_rgba(34,211,238,0.2)]'
                      : 'hover:-translate-y-1.5 hover:border-cyan-400/50 hover:shadow-[0_12px_35px_rgba(34,211,238,0.12)]'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-5">
                    <div
                      className={`w-14 h-14 sm:w-16 sm:h-16 shrink-0 rounded-2xl border flex items-center justify-center transition-all duration-300 ${
                        isActive
                          ? 'bg-cyan-400 border-cyan-300 text-black shadow-[0_0_22px_rgba(34,211,238,0.6)] scale-105'
                          : 'bg-cyan-400/15 border-cyan-400/30 text-cyan-400 group-hover:bg-cyan-400/25 group-hover:scale-105'
                      }`}
                    >
                      <Icon size={30} />
                    </div>

                    <div>
                      <h3
                        className={`font-display text-xl sm:text-2xl font-bold transition-colors ${
                          isActive
                            ? 'text-cyan-300'
                            : 'text-cyan-400 group-hover:text-cyan-300'
                        }`}
                      >
                        {item.degree}
                      </h3>
                      <p className="text-white font-medium">{item.field}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-4 sm:gap-6 text-sm text-white/80">
                    <div className="flex items-center gap-2">
                      <Calendar size={17} className="text-cyan-400" />
                      <span>{item.period}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <BookOpen size={17} className="text-cyan-400" />
                      <span>{item.badge}</span>
                    </div>
                  </div>

                  <p className="mt-5 text-sm sm:text-base text-white/85 leading-relaxed">
                    {item.description}
                  </p>
                </motion.div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

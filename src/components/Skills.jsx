import { useState } from 'react'
import { motion } from 'framer-motion'
import { Layers3, Sparkles, Cpu, Rocket } from 'lucide-react'
import { SKILL_CATEGORIES, TECHNICAL_PROFICIENCY } from '../data/portfolioData'

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState(null)
  const [activeSkill, setActiveSkill] = useState(null)

  const handleCategoryClick = (title) => {
    setActiveCategory((prev) => (prev === title ? null : title))
  }

  const handleSkillClick = (e, name) => {
    e.stopPropagation()
    setActiveSkill((prev) => (prev === name ? null : name))
  }

  return (
    <section
      id="skills"
      className="relative py-8 md:py-10 px-5 sm:px-6 overflow-hidden scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          viewport={{ once: true, amount: 0.12 }}
          className="text-center mb-7 md:mb-9"
        >
          <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 text-cyan-300 mb-4">
            <Sparkles size={16} />
            <span className="uppercase tracking-[0.25em] text-xs sm:text-sm font-semibold">
              My Expertise
            </span>
          </div>

          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white">
            Skills &amp; <span className="text-cyan-400">Technologies</span>
          </h2>

          <p className="mt-4 max-w-2xl mx-auto text-white/80 text-base sm:text-lg leading-relaxed">
            Combining frontend creativity with backend architecture to build
            scalable, fast, and modern web applications.
          </p>
        </motion.div>

        {/* Interactive Skill Category Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7 sm:gap-8">
          {SKILL_CATEGORIES.map((category, index) => {
            const Icon = category.icon
            const isCatActive = activeCategory === category.title

            return (
              <motion.div
                key={category.title}
                role="button"
                tabIndex={0}
                aria-pressed={isCatActive}
                onClick={() => handleCategoryClick(category.title)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    handleCategoryClick(category.title)
                  }
                }}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                viewport={{ once: true, amount: 0.12 }}
                whileTap={{ scale: 0.99 }}
                className={`group cursor-pointer relative overflow-hidden rounded-[2rem] glass-panel p-7 sm:p-8 transition-all duration-300 ease-out transform-gpu ${
                  isCatActive
                    ? '-translate-y-2 border-cyan-400/75 bg-cyan-400/[0.08] shadow-[0_14px_45px_rgba(34,211,238,0.2)]'
                    : 'shadow-[0_0_35px_rgba(34,211,238,0.05)] hover:-translate-y-1.5 hover:border-cyan-400/50 hover:shadow-[0_12px_35px_rgba(34,211,238,0.12)]'
                }`}
              >
                <div
                  className={`relative z-10 w-16 h-16 rounded-2xl border flex items-center justify-center mb-7 transition-all duration-300 ${
                    isCatActive
                      ? 'bg-cyan-400 border-cyan-300 text-black shadow-[0_0_24px_rgba(34,211,238,0.6)] scale-105'
                      : 'bg-cyan-400/15 border-cyan-400/30 text-cyan-400 group-hover:bg-cyan-400/25 group-hover:scale-105'
                  }`}
                >
                  <Icon size={30} />
                </div>

                <h3 className="font-display text-2xl font-bold mb-6 relative z-10 text-cyan-400 group-hover:text-cyan-300 transition-colors">
                  {category.title}
                </h3>

                <div className="flex flex-wrap gap-3 relative z-10">
                  {category.skills.map((item) => {
                    const SkillIcon = item.icon
                    const isSkillActive = activeSkill === item.name
                    return (
                      <motion.button
                        type="button"
                        key={item.name}
                        onClick={(e) => handleSkillClick(e, item.name)}
                        whileHover={{ y: -2, scale: 1.04 }}
                        whileTap={{ scale: 0.95 }}
                        aria-pressed={isSkillActive}
                        className={`flex items-center gap-2 px-4 py-2 rounded-xl border text-sm font-medium transition-all duration-200 cursor-pointer ${
                          isSkillActive
                            ? 'bg-cyan-400 border-cyan-300 text-black font-bold shadow-[0_0_20px_rgba(34,211,238,0.55)]'
                            : 'border-cyan-400/25 bg-cyan-400/10 text-white hover:border-cyan-400/60 hover:bg-cyan-400/20'
                        }`}
                      >
                        <SkillIcon
                          className={`text-lg shrink-0 ${
                            isSkillActive ? 'text-black' : 'text-cyan-400'
                          }`}
                        />
                        {item.name}
                      </motion.button>
                    )
                  })}
                </div>

                <Cpu
                  size={18}
                  className={`absolute top-6 right-6 transition-colors ${
                    isCatActive ? 'text-cyan-400/70' : 'text-cyan-400/20'
                  }`}
                />
              </motion.div>
            )
          })}
        </div>

        {/* Technical Proficiency */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          viewport={{ once: true, amount: 0.1 }}
          className="relative mt-8 md:mt-10 rounded-3xl md:rounded-[2.5rem] glass-panel p-6 sm:p-8 md:p-10 overflow-hidden"
        >
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-5 mb-7 md:mb-9">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-cyan-400/15 border border-cyan-400/30 flex items-center justify-center">
                <Layers3 className="text-cyan-400" size={28} />
              </div>
              <div>
                <h3 className="font-display text-2xl sm:text-3xl md:text-4xl font-extrabold text-white">
                  Technical <span className="text-cyan-400">Proficiency</span>
                </h3>
                <p className="text-white/80 text-sm sm:text-base mt-1.5">
                  Expertise across frontend, backend &amp; tools
                </p>
              </div>
            </div>

            <div className="hidden md:flex items-center gap-3 px-5 py-3 rounded-2xl bg-cyan-400/10 border border-cyan-400/25 text-cyan-300 font-medium">
              <Rocket size={18} />
              <span className="tracking-wide">Performance Optimized</span>
            </div>
          </div>

          <div className="relative z-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {TECHNICAL_PROFICIENCY.map((skill, index) => {
              const isSelected = activeSkill === skill.name
              return (
                <motion.button
                  type="button"
                  key={skill.name}
                  onClick={() =>
                    setActiveSkill((prev) =>
                      prev === skill.name ? null : skill.name
                    )
                  }
                  aria-pressed={isSelected}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: index * 0.03 }}
                  viewport={{ once: true, amount: 0.15 }}
                  whileTap={{ scale: 0.98 }}
                  className={`group text-left rounded-2xl border p-5 transition-all duration-300 ease-out transform-gpu cursor-pointer ${
                    isSelected
                      ? '-translate-y-1.5 border-cyan-400/80 bg-cyan-400/[0.1] shadow-[0_10px_30px_rgba(34,211,238,0.22)]'
                      : 'border-white/15 bg-white/[0.03] hover:-translate-y-1 hover:border-cyan-400/50 hover:bg-white/[0.05] hover:shadow-[0_8px_24px_rgba(34,211,238,0.12)]'
                  }`}
                >
                  <div className="flex justify-between items-center mb-3.5">
                    <span
                      className={`font-semibold text-base sm:text-lg transition-colors ${
                        isSelected
                          ? 'text-cyan-300'
                          : 'text-white group-hover:text-cyan-300'
                      }`}
                    >
                      {skill.name}
                    </span>
                    <span className="text-cyan-400 font-bold">
                      {skill.level}%
                    </span>
                  </div>

                  <div className="relative w-full h-3 bg-white/10 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      transition={{ duration: 0.9, ease: 'easeOut' }}
                      viewport={{ once: true }}
                      className={`h-full rounded-full bg-gradient-to-r from-cyan-300 via-cyan-400 to-cyan-500 ${
                        isSelected
                          ? 'shadow-[0_0_24px_rgba(34,211,238,0.85)] brightness-110'
                          : 'shadow-[0_0_16px_rgba(34,211,238,0.45)]'
                      }`}
                    />
                  </div>
                </motion.button>
              )
            })}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

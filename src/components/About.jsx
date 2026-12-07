import { motion } from 'framer-motion'
import { Sparkles, Layers3, ShieldCheck } from 'lucide-react'
import { ABOUT_FEATURES, HERO_STATS, PROFILE } from '../data/portfolioData'

export default function About() {
  return (
    <section
      id="about"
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
            <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-cyan-400/10 border border-cyan-400/30 text-cyan-300 mb-4">
            <Sparkles size={16} />
            <span className="tracking-[0.25em] uppercase text-xs sm:text-sm font-semibold">
              Get To Know Me
            </span>
          </div>

          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white">
            About <span className="text-cyan-400">Me</span>
          </h2>

          <p className="mt-4 text-white/80 max-w-2xl mx-auto text-base sm:text-lg leading-relaxed">
            Passionate about crafting scalable applications, modern user
            experiences, and visually polished digital products with clean
            architecture.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          viewport={{ once: true, amount: 0.1 }}
          className="relative rounded-3xl md:rounded-[2.5rem] glass-panel overflow-hidden shadow-[0_0_60px_rgba(34,211,238,0.06)]"
        >
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 p-6 sm:p-10 md:p-16 items-center">
            <div>
              <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white/5 border border-cyan-400/20 mb-8">
                <Layers3 size={16} className="text-cyan-400" />
                <span className="text-xs sm:text-sm text-cyan-300 font-medium tracking-wide">
                  Full Stack Java Developer
                </span>
              </div>

              <h3 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight tracking-tight text-white">
                Crafting <span className="text-cyan-400">Modern</span>
                <br />
                Digital Experiences
              </h3>

              <p className="mt-7 text-white/80 leading-relaxed text-base sm:text-lg">
                I am a passionate{' '}
                <span className="text-cyan-300 font-semibold">{PROFILE.role}</span>{' '}
                focused on building responsive, scalable, and visually engaging
                applications. I enjoy transforming ideas into modern digital
                experiences through clean architecture and creative UI systems.
              </p>

              <p className="mt-5 text-white/80 leading-relaxed text-base sm:text-lg">
                My expertise includes React.js, Tailwind CSS, Java, Spring Boot,
                REST APIs, and modern frontend technologies. I continuously
                improve my skills through real-world projects and innovative
                design.
              </p>

              <div className="grid grid-cols-3 gap-3 sm:gap-5 mt-10">
                {HERO_STATS.map((item) => (
                  <motion.div
                    key={item.label}
                    whileHover={{ y: -5 }}
                    className="rounded-2xl border border-white/15 bg-white/[0.04] backdrop-blur-xl p-4 sm:p-5 text-center hover:border-cyan-400/40 transition-colors"
                  >
                    <h4 className="font-display text-2xl sm:text-3xl font-extrabold text-cyan-400">
                      {item.number}
                    </h4>
                    <p className="mt-1.5 text-xs sm:text-sm text-white/80">
                      {item.label}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              {ABOUT_FEATURES.map((feature, index) => {
                const Icon = feature.icon
                return (
                  <motion.div
                    key={feature.title}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, delay: index * 0.08 }}
                    viewport={{ once: true, amount: 0.12 }}
                    className="group relative overflow-hidden rounded-3xl border border-white/15 bg-white/[0.04] p-6 sm:p-8 hover:-translate-y-1.5 hover:border-cyan-400/40 transition-all duration-300 ease-out transform-gpu"
                  >
                    <div className="relative z-10 flex flex-col sm:flex-row gap-5 items-start">
                      <div className="w-14 h-14 sm:w-16 sm:h-16 shrink-0 rounded-2xl bg-cyan-400/15 border border-cyan-400/30 text-cyan-400 flex items-center justify-center">
                        <Icon size={28} />
                      </div>

                      <div className="pr-6">
                        <h4 className="font-display text-xl sm:text-2xl font-bold mb-2 text-cyan-300">
                          {feature.title}
                        </h4>
                        <p className="text-sm sm:text-base text-white/80 leading-relaxed">
                          {feature.desc}
                        </p>
                      </div>
                    </div>

                    <ShieldCheck
                      size={18}
                      className="absolute top-6 right-6 text-cyan-400/30"
                    />
                  </motion.div>
                )
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

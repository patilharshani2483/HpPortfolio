import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  ExternalLink,
  FolderKanban,
  Sparkles,
  ArrowUpRight,
  Code2,
  Server,
} from 'lucide-react'
import { FaGithub } from 'react-icons/fa'
import { PROJECTS } from '../data/portfolioData'

const MAX_CARD_TECH = 3

function ProjectCard({ project, index }) {
  const [showAllTech, setShowAllTech] = useState(false)
  const visibleTech = showAllTech
    ? project.tech
    : project.tech.slice(0, MAX_CARD_TECH)
  const extraCount = project.tech.length - MAX_CARD_TECH

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.45,
        delay: Math.min(index * 0.06, 0.2),
        ease: [0.22, 1, 0.36, 1],
      }}
      viewport={{ once: true, amount: 0.1 }}
      className="group relative h-full flex flex-col overflow-hidden rounded-2xl glass-panel border-white/15 hover:border-cyan-400/45 hover:-translate-y-1 shadow-[0_10px_30px_rgba(0,0,0,0.45)] transition-all duration-300 ease-out transform-gpu"
    >
      {/* Project Image */}
      <div className="relative overflow-hidden h-44 sm:h-48 bg-black shrink-0">
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          className="w-full h-full object-cover object-top group-hover:scale-[1.04] transition-transform duration-500 ease-out"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent pointer-events-none" />

        <div className="absolute top-3 left-3 z-10 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-black/80 border border-cyan-400/30 text-[11px] font-semibold text-cyan-300">
          <FolderKanban className="text-cyan-400" size={13} />
          {project.category}
        </div>

        {project.live && (
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${project.title} live demo`}
            className="absolute top-3 right-3 z-10 w-9 h-9 rounded-xl bg-cyan-400 text-black flex items-center justify-center shadow-lg group-hover:scale-105 group-hover:bg-cyan-300 transition-all duration-200"
          >
            <ArrowUpRight size={17} strokeWidth={2.4} />
          </a>
        )}
      </div>

      {/* Card Content */}
      <div className="relative z-10 flex-1 flex flex-col p-5">
        <h3 className="font-display text-lg sm:text-xl font-bold mb-2 text-white group-hover:text-cyan-400 transition-colors duration-200 line-clamp-1">
          {project.title}
        </h3>

        <p className="text-xs sm:text-sm text-white/80 leading-relaxed mb-4 line-clamp-3 min-h-[3.75rem]">
          {project.desc}
        </p>

        {/* Expandable Tech Tags */}
        <div className="flex flex-wrap gap-1.5 mb-4 mt-auto">
          {visibleTech.map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 rounded-lg border border-cyan-400/25 bg-cyan-400/10 text-cyan-300 text-[11px] font-medium"
            >
              {tech}
            </span>
          ))}
          {extraCount > 0 && (
            <button
              type="button"
              onClick={() => setShowAllTech((prev) => !prev)}
              aria-expanded={showAllTech}
              className="px-2.5 py-1 rounded-lg border border-cyan-400/35 bg-white/[0.06] text-cyan-200 hover:bg-cyan-400/20 hover:border-cyan-400/60 text-[11px] font-semibold transition-colors cursor-pointer"
            >
              {showAllTech ? 'Show less' : `+${extraCount}`}
            </button>
          )}
        </div>

        {(project.live || project.github) && (
          <>
            <div className="w-full h-[1px] bg-gradient-to-r from-cyan-400/30 via-white/15 to-transparent mb-4" />

            <div className="flex flex-wrap items-center gap-2.5">
              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-cyan-400 text-black font-bold shadow-[0_6px_18px_rgba(34,211,238,0.22)] hover:bg-cyan-300 hover:-translate-y-0.5 transition-all duration-200 text-xs sm:text-sm"
                >
                  <ExternalLink size={14} />
                  Live Demo
                </a>
              )}

              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-white/20 bg-white/[0.04] text-white font-semibold hover:border-cyan-400/45 hover:bg-white/[0.08] hover:-translate-y-0.5 transition-all duration-200 text-xs sm:text-sm"
                >
                  <FaGithub size={14} className="text-cyan-400" />
                  GitHub
                </a>
              )}
            </div>
          </>
        )}
      </div>
    </motion.article>
  )
}

export default function Projects() {
  const frontendProjects = PROJECTS.filter((p) => p.category === 'Frontend')
  const javaProjects = PROJECTS.filter((p) => p.category === 'Java Full Stack')

  return (
    <section
      id="projects"
      className="relative py-8 md:py-10 px-5 sm:px-6 overflow-hidden scroll-mt-20"
    >
      <div className="max-w-6xl mx-auto relative z-10">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          viewport={{ once: true, amount: 0.15 }}
          className="text-center mb-7 md:mb-9"
        >
          <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 text-cyan-300 mb-4">
            <Sparkles size={15} />
            <span className="uppercase tracking-[0.22em] text-xs sm:text-sm font-semibold">
              My Recent Work
            </span>
          </div>

          <h2 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-white">
            Featured <span className="text-cyan-400">Projects</span>
          </h2>

          <p className="mt-4 max-w-2xl mx-auto text-white/80 text-sm sm:text-base leading-relaxed">
            A collection of responsive frontend websites and Java Full Stack
            applications focused on clean UI and scalable backend systems.
          </p>
        </motion.div>

        {/* 1. Frontend Projects */}
        <div className="mb-9">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-9 h-9 rounded-xl bg-cyan-400/15 border border-cyan-400/30 flex items-center justify-center text-cyan-400">
              <Code2 size={18} />
            </div>
            <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
              Frontend <span className="text-cyan-400">Projects</span>
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
            {frontendProjects.map((project, index) => (
              <ProjectCard key={project.title} project={project} index={index} />
            ))}
          </div>
        </div>

        {/* 2. Java Full Stack Projects */}
        <div>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-9 h-9 rounded-xl bg-cyan-400/15 border border-cyan-400/30 flex items-center justify-center text-cyan-400">
              <Server size={18} />
            </div>
            <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
              Java Full Stack <span className="text-cyan-400">Projects</span>
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
            {javaProjects.map((project, index) => (
              <ProjectCard key={project.title} project={project} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

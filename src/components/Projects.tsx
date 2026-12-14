import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { HiArrowRight, HiOutlineCalendar, HiCheckCircle, HiX } from 'react-icons/hi'
import { projects, type Project } from '../data'
import { Glow, Reveal, SectionHeading, Tag } from './ui'

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [onClose])

  return (
    <motion.div
      className="fixed inset-0 z-[60] bg-black/70 backdrop-blur-sm overflow-y-auto flex justify-center items-start px-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label={project.title}
        className="relative w-full max-w-4xl my-8 rounded-3xl border border-slate-700 bg-[#0a1324] shadow-2xl overflow-hidden"
        initial={{ opacity: 0, y: 40, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 40, scale: 0.97 }}
        transition={{ duration: 0.25 }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="h-1.5 bg-gradient-to-r from-emerald-400 via-cyan-400 to-blue-500" />
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute top-6 right-6 w-10 h-10 rounded-xl bg-slate-900 border border-slate-700 flex items-center justify-center text-slate-300 hover:border-cyan-400 hover:text-cyan-400 transition"
        >
          <HiX />
        </button>
        <div className="p-7 md:p-10">
          {project.client && (
            <p className="uppercase tracking-[4px] text-emerald-400 text-xs font-semibold mb-2">
              Client · {project.client}
            </p>
          )}
          <h3 className="text-3xl md:text-4xl font-bold text-white pr-12">{project.title}</h3>
          <p className="text-lg text-cyan-400 font-medium mt-1">{project.subtitle}</p>
          <p className="mt-3 inline-flex items-center gap-2 text-sm text-slate-400">
            <HiOutlineCalendar className="text-cyan-400" /> {project.period}
          </p>

          <p className="text-slate-300 leading-relaxed mt-6">{project.description}</p>

          <h4 className="text-lg font-semibold text-white mt-8 mb-4 flex items-center gap-2">
            <span className="w-1.5 h-6 rounded-full bg-gradient-to-b from-emerald-400 to-cyan-400" />
            Key Contributions
          </h4>
          <ul className="space-y-3">
            {project.highlights.map((h) => (
              <li key={h} className="flex items-start gap-3">
                <HiCheckCircle className="text-cyan-400 mt-1 flex-shrink-0" />
                <span className="text-slate-300 text-sm md:text-base leading-relaxed">{h}</span>
              </li>
            ))}
          </ul>

          <h4 className="text-lg font-semibold text-white mt-8 mb-4 flex items-center gap-2">
            <span className="w-1.5 h-6 rounded-full bg-gradient-to-b from-emerald-400 to-cyan-400" />
            Tech Stack
          </h4>
          <div className="flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <Tag key={t}>{t}</Tag>
            ))}
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function Projects() {
  const [selected, setSelected] = useState<Project | null>(null)

  return (
    <section id="projects" className="section-padding relative overflow-hidden bg-[#050b18]">
      <Glow />
      <div className="container-max relative z-10">
        <SectionHeading
          eyebrow="What I've built"
          title="Featured"
          highlight="Projects"
          description="Enterprise platforms delivered end to end, from database design and REST APIs to responsive React interfaces."
        />

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((p, i) => (
            <Reveal key={p.title} delay={(i % 2) * 0.1}>
              <button
                onClick={() => setSelected(p)}
                className="group text-left w-full h-full flex flex-col rounded-2xl border border-slate-800 bg-slate-900/80 backdrop-blur-xl overflow-hidden shadow-lg hover:border-cyan-500/40 hover:-translate-y-1 hover:shadow-cyan-500/10 transition-all duration-300"
              >
                <div className="h-1.5 bg-gradient-to-r from-emerald-400 via-cyan-400 to-blue-500" />
                <div className="p-7 md:p-8 flex-1">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-2xl font-bold text-white group-hover:text-cyan-400 transition duration-300">
                        {p.title}
                      </h3>
                      <p className="text-sm font-medium text-cyan-400 mt-1">{p.subtitle}</p>
                    </div>
                    {p.client && (
                      <span className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-semibold whitespace-nowrap">
                        {p.client}
                      </span>
                    )}
                  </div>
                  <p className="mt-3 inline-flex items-center gap-2 text-xs text-slate-400">
                    <HiOutlineCalendar className="text-cyan-400" /> {p.period}
                  </p>
                  <p className="text-slate-300 text-sm leading-relaxed mt-4">{p.description}</p>
                  <div className="flex flex-wrap gap-2 mt-5">
                    {p.tech.map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-1 rounded-lg bg-slate-800/80 border border-slate-700 text-xs text-slate-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="px-7 md:px-8 pb-7 pt-4 border-t border-slate-800/80 mt-auto flex items-center justify-between">
                  <span className="text-sm font-semibold text-slate-300 group-hover:text-white transition">
                    View Details
                  </span>
                  <HiArrowRight className="text-slate-500 transition duration-300 group-hover:text-cyan-400 group-hover:translate-x-1 flex-shrink-0" />
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </section>
  )
}

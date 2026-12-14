import type { ReactNode } from 'react'
import { HiOutlineDesktopComputer, HiOutlineServer, HiOutlineDatabase, HiOutlineSparkles, HiOutlineCog } from 'react-icons/hi'
import { skillGroups } from '../data'
import { Glow, Reveal, SectionHeading } from './ui'

const icons: Record<string, ReactNode> = {
  frontend: <HiOutlineDesktopComputer />,
  backend: <HiOutlineServer />,
  database: <HiOutlineDatabase />,
  ai: <HiOutlineSparkles />,
  tools: <HiOutlineCog />,
}

export default function Skills() {
  return (
    <section
      id="skills"
      className="section-padding relative overflow-hidden bg-gradient-to-b from-[#060d1a] via-[#081224] to-[#050b18]"
    >
      <Glow />
      <div className="container-max relative z-10">
        <SectionHeading eyebrow="What I work with" title="Technical" highlight="Skills" />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillGroups.map((g, i) => (
            <Reveal key={g.title} delay={i * 0.08} className={g.icon === 'tools' ? 'lg:col-span-2' : ''}>
              <div className="h-full rounded-2xl border border-slate-800 bg-slate-900/80 backdrop-blur-xl p-6 hover:border-cyan-500/40 transition-all duration-300 shadow-lg">
                <h3 className="text-xl font-bold text-white mb-5 flex items-center gap-3">
                  <span className="w-12 h-12 rounded-xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center text-2xl flex-shrink-0">
                    {icons[g.icon]}
                  </span>
                  {g.title}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {g.skills.map((s) => (
                    <span
                      key={s}
                      className="flex items-center gap-2 bg-slate-800/80 px-4 py-2 rounded-xl border border-slate-700 text-sm text-slate-200 hover:border-cyan-400 hover:text-white transition duration-300"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

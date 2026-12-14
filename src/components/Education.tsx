import { HiOutlineAcademicCap, HiOutlineCalendar } from 'react-icons/hi'
import { education } from '../data'
import { Glow, Reveal, SectionHeading } from './ui'

export default function Education() {
  return (
    <section id="education" className="relative section-padding overflow-hidden bg-[#060d1a]">
      <Glow />
      <div className="container-max relative z-10">
        <SectionHeading
          eyebrow="Academic background"
          title="My"
          highlight="Education"
          description="A strong academic foundation in computer applications, database management, and modern web application development."
        />

        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {education.map((e, i) => (
            <Reveal key={e.degree} delay={i * 0.1}>
              <div className="h-full rounded-2xl border border-slate-800 bg-slate-900/80 backdrop-blur-xl p-7 hover:border-cyan-500/40 hover:-translate-y-1 transition-all duration-300 shadow-lg">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-cyan-500/20 border border-cyan-500/40 text-cyan-400 text-2xl flex items-center justify-center flex-shrink-0">
                    <HiOutlineAcademicCap />
                  </div>
                  <div>
                    <h3 className="text-lg md:text-xl font-bold text-white leading-snug">{e.degree}</h3>
                    <p className="text-cyan-400 text-sm font-medium mt-1">{e.school}</p>
                  </div>
                </div>
                <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 text-sm text-slate-400">
                    <HiOutlineCalendar className="text-cyan-400" /> {e.period}
                  </span>
                  <span className="text-white bg-cyan-500/20 px-3 py-1 rounded-lg border border-cyan-500/30 text-sm font-semibold">
                    {e.score}
                  </span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

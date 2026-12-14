import { HiOutlineBriefcase, HiOutlineCalendar, HiOutlineLocationMarker, HiCheckCircle } from 'react-icons/hi'
import { experience } from '../data'
import { Glow, Reveal, SectionHeading, Tag } from './ui'

export default function Experience() {
  return (
    <section id="experience" className="relative section-padding overflow-hidden bg-[#060d1a]">
      <Glow />
      <div className="container-max relative z-10">
        <SectionHeading
          eyebrow="Where I've worked"
          title="Work"
          highlight="Experience"
          description="Delivering enterprise web applications and production REST APIs for clients across education, sustainability and energy."
        />

        <div className="relative max-w-5xl mx-auto">
          {experience.map((job) => (
            <Reveal key={job.company}>
              <div className="relative rounded-3xl border border-slate-800 bg-slate-900/80 backdrop-blur-xl overflow-hidden shadow-xl">
                <div className="h-1.5 bg-gradient-to-r from-emerald-400 via-cyan-400 to-blue-500" />
                <div className="p-7 md:p-10">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
                    <div className="flex items-start gap-4">
                      <div className="w-14 h-14 rounded-2xl bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center text-cyan-400 text-2xl flex-shrink-0">
                        <HiOutlineBriefcase />
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold text-white leading-snug">{job.role}</h3>
                        <p className="text-lg text-cyan-400 font-semibold">{job.company}</p>
                      </div>
                    </div>
                    <div className="flex flex-col gap-2 text-sm text-slate-300 md:items-end">
                      <span className="px-4 py-2 rounded-full bg-cyan-500/20 border border-cyan-500/40 text-cyan-300 text-sm font-semibold whitespace-nowrap inline-flex items-center gap-2">
                        <HiOutlineCalendar /> {job.period}
                      </span>
                      <span className="inline-flex items-center gap-2 text-slate-400">
                        <HiOutlineLocationMarker className="text-cyan-400" /> {job.location}
                      </span>
                    </div>
                  </div>

                  <ul className="mt-8 grid md:grid-cols-2 gap-x-8 gap-y-3.5">
                    {job.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-3">
                        <HiCheckCircle className="text-cyan-400 mt-1 flex-shrink-0" />
                        <span className="text-slate-300 text-sm leading-relaxed">{h}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8 pt-6 border-t border-slate-800/80">
                    <p className="text-xs uppercase tracking-wider font-semibold text-slate-400 mb-3">
                      Technologies & Tools Utilized
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {job.tech.map((t) => (
                        <Tag key={t}>{t}</Tag>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

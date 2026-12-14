import { HiOutlineCode, HiOutlineDatabase, HiOutlineChip, HiOutlineDesktopComputer } from 'react-icons/hi'
import { profile } from '../data'
import { Glow, Reveal, SectionHeading } from './ui'

const strengths = [
  {
    icon: <HiOutlineCode />,
    title: 'Backend & REST APIs',
    text: 'Secure, well-documented RESTful APIs and business logic with C#, ASP.NET Core, EF Core and LINQ.',
  },
  {
    icon: <HiOutlineDesktopComputer />,
    title: 'Responsive Frontends',
    text: 'React.js and TypeScript interfaces with reusable components, validation and full CRUD workflows.',
  },
  {
    icon: <HiOutlineDatabase />,
    title: 'Database Engineering',
    text: 'Optimized queries, stored procedures, views and normalized schemas on SQL Server, MySQL and PostgreSQL.',
  },
  {
    icon: <HiOutlineChip />,
    title: 'AI-Assisted Development',
    text: 'GitHub Copilot, OpenAI GPT and Claude to speed up delivery while keeping code quality high.',
  },
]

export default function About() {
  return (
    <section id="about" className="relative section-padding overflow-hidden bg-[#060d1a]">
      <Glow />
      <div className="container-max relative z-10">
        <SectionHeading eyebrow="Get to know me" title="About" highlight="Me" />

        <div className="grid lg:grid-cols-2 gap-10 items-start">
          <Reveal x={-30} y={0}>
            <div className="rounded-3xl border border-cyan-500/30 bg-gradient-to-r from-slate-900 via-[#071428] to-slate-900 px-8 py-8 backdrop-blur-xl shadow-xl">
              <h3 className="text-2xl md:text-3xl font-bold leading-snug text-white">
                Full Stack .NET Developer building{' '}
                <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-sky-300 bg-clip-text text-transparent">
                  enterprise web applications
                </span>
              </h3>
              <p className="text-slate-300 leading-relaxed mt-5">{profile.summary}</p>
              {profile.about.map((p) => (
                <p key={p} className="text-slate-300 leading-relaxed mt-4">
                  {p}
                </p>
              ))}

            </div>
          </Reveal>

          <div className="grid sm:grid-cols-2 gap-5">
            {strengths.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.1}>
                <div className="h-full rounded-2xl border border-slate-800 bg-slate-900/80 backdrop-blur-xl p-6 hover:border-cyan-500/40 hover:-translate-y-1 transition-all duration-300 shadow-lg">
                  <div className="w-12 h-12 rounded-xl bg-cyan-500/10 text-cyan-400 text-xl flex items-center justify-center flex-shrink-0 border border-cyan-500/20">
                    {s.icon}
                  </div>
                  <h4 className="text-lg font-semibold text-white mt-4 mb-2">{s.title}</h4>
                  <p className="text-gray-400 text-sm leading-relaxed">{s.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

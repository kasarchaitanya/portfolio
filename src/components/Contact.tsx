import type { ReactNode } from 'react'
import { FaLinkedinIn } from 'react-icons/fa'
import { HiMail, HiPhone, HiLocationMarker, HiArrowRight } from 'react-icons/hi'
import { profile } from '../data'
import { Glow, Reveal, SectionHeading } from './ui'

type ContactItem = { icon: ReactNode; label: string; value: string; href: string; external?: boolean }

const contactItems: ContactItem[] = [
  { icon: <HiMail />, label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
  { icon: <HiPhone />, label: 'Phone', value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, '')}` },
  {
    icon: <HiLocationMarker />,
    label: 'Location',
    value: `${profile.location}, India`,
    href: `https://www.google.com/maps/search/${encodeURIComponent(profile.location)}`,
    external: true,
  },
  {
    icon: <FaLinkedinIn />,
    label: 'LinkedIn',
    value: profile.linkedin.replace('https://www.', ''),
    href: profile.linkedin,
    external: true,
  },
]

export default function Contact() {
  return (
    <section id="contact" className="relative section-padding overflow-hidden bg-[#060d1a]">
      <Glow />
      <div className="container-max relative z-10">
        <SectionHeading
          eyebrow="Get in touch"
          title="Happy to"
          highlight="Connect!"
          description={
            <>
              I'm a Full Stack .NET Developer with hands-on experience building{' '}
              <span className="text-cyan-300 font-semibold">production RESTful APIs</span>, enterprise web applications
              and responsive UIs using ASP.NET Core, EF Core, React.js and SQL Server.
              <br />
              Whether you have a new opportunity, project, or technical discussion, I'm always happy to connect!
            </>
          }
        />

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {contactItems.map((c, i) => (
            <Reveal key={c.label} delay={(i % 2) * 0.1}>
              <a
                href={c.href}
                target={c.external ? '_blank' : undefined}
                rel={c.external ? 'noreferrer' : undefined}
                className="group flex items-center gap-5 rounded-3xl border border-slate-800 bg-slate-900/70 backdrop-blur-xl px-6 md:px-10 py-8 shadow-lg hover:border-cyan-500/40 hover:-translate-y-1 transition-all duration-300"
              >
                <span className="w-14 h-14 rounded-2xl bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center text-cyan-400 text-2xl flex-shrink-0 group-hover:scale-110 transition duration-300">
                  {c.icon}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-xs uppercase tracking-[4px] font-bold text-slate-400">{c.label}</span>
                  <span className="block mt-1.5 text-lg md:text-xl font-bold text-white truncate group-hover:text-cyan-300 transition duration-300">
                    {c.value}
                  </span>
                </span>
                <HiArrowRight className="text-xl text-slate-500 flex-shrink-0 transition duration-300 group-hover:text-cyan-400 group-hover:translate-x-1" />
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

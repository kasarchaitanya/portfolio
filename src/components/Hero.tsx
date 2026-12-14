import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { FaLinkedinIn } from 'react-icons/fa'
import { HiOutlineMail, HiOutlineDownload, HiArrowRight, HiOutlineLocationMarker } from 'react-icons/hi'
import { SiDotnet, SiReact } from 'react-icons/si'
import { TbDatabase } from 'react-icons/tb'
import { profile, roles} from '../data'

function useTypewriter(words: string[]) {
  const [index, setIndex] = useState(0)
  const [text, setText] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const word = words[index % words.length]
    const done = !deleting && text === word
    const cleared = deleting && text === ''
    const delay = done ? 1600 : deleting ? 40 : 80

    const t = setTimeout(() => {
      if (done) setDeleting(true)
      else if (cleared) {
        setDeleting(false)
        setIndex((i) => i + 1)
      } else setText(word.slice(0, text.length + (deleting ? -1 : 1)))
    }, delay)
    return () => clearTimeout(t)
  }, [text, deleting, index, words])

  return text
}

export default function Hero() {
  const typed = useTypewriter(roles)

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden bg-gradient-to-b from-[#050b18] via-[#091325] to-[#060d1a]"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-[10%] w-[28rem] h-[28rem] rounded-full bg-blue-600/15 blur-3xl" />
        <div className="absolute bottom-10 right-[5%] w-[24rem] h-[24rem] rounded-full bg-cyan-500/15 blur-3xl" />
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              'linear-gradient(rgb(148 163 184) 1px, transparent 1px), linear-gradient(90deg, rgb(148 163 184) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
            maskImage: 'radial-gradient(ellipse at center, black 30%, transparent 75%)',
          }}
        />
      </div>

      <div className="container-max relative z-10 grid lg:grid-cols-[1.25fr_1fr] gap-14 items-center">
        <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7 }}>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/30 mb-6">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs md:text-sm font-medium text-cyan-300">Open to new opportunities</span>
          </div>

          <p className="text-gray-400 text-sm md:text-base font-semibold uppercase tracking-[6px] mb-3">Hello, I'm</p>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold leading-tight text-white">
            Chaitanya{' '}
            <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-sky-300 bg-clip-text text-transparent">
              Kasar
            </span>
          </h1>

          <p className="mt-4 text-2xl md:text-3xl font-bold text-white h-10">
            <span className="text-cyan-400">{typed}</span>
            <span className="text-cyan-400 animate-pulse">|</span>
          </p>

          <p className="mt-6 text-gray-300 leading-relaxed text-base md:text-lg max-w-2xl">
            I build enterprise web applications with{' '}
            <span className="text-cyan-300 font-semibold">C#, ASP.NET Core, React.js and SQL Server</span>, from
            database design and RESTful APIs to responsive UIs, for ERP, sustainability, and energy-sector platforms.
          </p>

          <p className="mt-4 flex items-center gap-2 text-sm text-slate-400">
            <HiOutlineLocationMarker className="text-cyan-400" /> {profile.location}
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <a
              href="#projects"
              className="w-full sm:w-auto text-center group inline-flex items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-blue-600 via-cyan-500 to-sky-500 px-10 py-4 font-bold text-white shadow-lg shadow-cyan-500/20 transition-all duration-300 hover:shadow-cyan-500/40 hover:scale-[1.02]"
            >
              View Projects
              <HiArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <a
              href={profile.resume}
              download
              className="w-full sm:w-auto text-center group inline-flex items-center justify-center gap-3 rounded-xl border border-slate-700 bg-slate-900/90 px-10 py-4 font-bold text-slate-200 backdrop-blur-xl transition-all duration-300 hover:border-cyan-400 hover:text-white hover:scale-[1.02]"
            >
              <HiOutlineDownload className="transition-transform duration-300 group-hover:-translate-y-0.5" />
              Download Resume
            </a>
          </div>

          <div className="mt-8 flex items-center gap-3">
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="w-11 h-11 rounded-xl bg-slate-900/90 border border-slate-700 flex items-center justify-center text-gray-300 hover:border-cyan-400 hover:text-cyan-400 hover:scale-110 transition duration-300"
            >
              <FaLinkedinIn />
            </a>
            <a
              href={`mailto:${profile.email}`}
              aria-label="Email"
              className="w-11 h-11 rounded-xl bg-slate-900/90 border border-slate-700 flex items-center justify-center text-gray-300 hover:border-cyan-400 hover:text-cyan-400 hover:scale-110 transition duration-300"
            >
              <HiOutlineMail />
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="relative flex justify-center items-center mt-6 lg:mt-0"
        >
          <div className="relative p-2 rounded-3xl bg-gradient-to-b from-cyan-500/30 via-blue-500/20 to-transparent border border-white/10 shadow-2xl animate-float">
            <div className="w-[300px] md:w-[360px] h-[360px] md:h-[420px] rounded-2xl border border-slate-700/80 bg-gradient-to-br from-[#0a1a33] via-[#071428] to-[#050b18] flex flex-col items-center justify-center overflow-hidden relative">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(34,211,238,0.18),transparent_60%)]" />
              <div className="relative w-36 h-36 md:w-44 md:h-44 rounded-full bg-gradient-to-br from-blue-600 via-cyan-500 to-sky-400 p-1 shadow-2xl shadow-cyan-500/30">
                <div className="w-full h-full rounded-full bg-[#071428] flex items-center justify-center">
                  <span className="text-5xl md:text-6xl font-extrabold bg-gradient-to-r from-blue-400 via-cyan-400 to-sky-300 bg-clip-text text-transparent">
                    {profile.initials}
                  </span>
                </div>
              </div>
              <p className="relative mt-6 text-xl font-bold text-white">{profile.shortName}</p>
              <p className="relative text-sm font-medium text-cyan-400 mt-1">{profile.role}</p>
              <div className="relative mt-6 flex gap-3 text-2xl">
                <span className="w-12 h-12 rounded-xl bg-cyan-500/10 text-purple-400 flex items-center justify-center border border-cyan-500/20">
                  <SiDotnet />
                </span>
                <span className="w-12 h-12 rounded-xl bg-cyan-500/10 text-cyan-400 flex items-center justify-center border border-cyan-500/20">
                  <SiReact />
                </span>
                <span className="w-12 h-12 rounded-xl bg-cyan-500/10 text-amber-300 flex items-center justify-center border border-cyan-500/20">
                  <TbDatabase />
                </span>
              </div>
            </div>

            <div className="absolute -left-6 md:-left-14 top-10 rounded-2xl border border-cyan-500/30 bg-slate-900/90 backdrop-blur-xl px-4 py-3 shadow-xl">
              <p className="text-2xl font-extrabold text-cyan-400">3+</p>
              <p className="text-xs text-slate-400">Years Experience</p>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-0 inset-x-0 hidden md:block">
        <div className="container-max">
          <div className="grid grid-cols-4 gap-4 pb-6">
          
          </div>
        </div>
      </div>
    </section>
  )
}

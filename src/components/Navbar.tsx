import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { HiMenuAlt3, HiX } from 'react-icons/hi'
import { navLinks, profile } from '../data'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id))
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    navLinks.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-[#050b18]/85 backdrop-blur-xl border-b border-white/10 shadow-lg' : 'bg-transparent'
      }`}
    >
      <nav className="container-max flex items-center justify-between h-18 py-4">
        <a href="#home" className="group flex items-center gap-3">
          <span className="w-10 h-10 rounded-2xl bg-gradient-to-r from-blue-500 via-cyan-500 to-sky-400 flex items-center justify-center text-sm font-extrabold text-white shadow-lg shadow-cyan-500/20 group-hover:scale-105 transition duration-300">
            {profile.initials}
          </span>
          <span className="leading-tight">
            <span className="block text-sm font-bold text-white group-hover:text-cyan-400 transition duration-300">
              {profile.shortName}
            </span>
            <span className="block text-[11px] text-cyan-400 font-medium tracking-wide">{profile.role}</span>
          </span>
        </a>

        <ul className="hidden lg:flex items-center gap-1">
          {navLinks.map(({ id, label }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                className={`relative block px-4 py-1.5 text-sm font-medium transition duration-300 ${
                  active === id ? 'text-white' : 'text-slate-300 hover:text-white'
                }`}
              >
                {active === id && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full border border-cyan-500/40 bg-cyan-500/10"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                  />
                )}
                <span className="relative">{label}</span>
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden lg:flex items-center gap-3">
          <a
            href={profile.resume}
            download="Chaitanya_Kasar_Resume.pdf"
            className="px-5 py-2 rounded-xl border border-slate-700 bg-slate-900 text-xs font-bold text-slate-200 hover:border-cyan-400 hover:text-white transition duration-300"
          >
            Resume
          </a>
          <a
            href="#contact"
            className="px-5 py-2 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-sky-500 text-xs font-bold text-white shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/40 hover:scale-[1.03] transition duration-300"
          >
            Hire Me
          </a>
        </div>

        <button
          aria-label="Toggle menu"
          onClick={() => setOpen((o) => !o)}
          className="lg:hidden w-11 h-11 rounded-xl bg-slate-900/90 border border-slate-700 flex items-center justify-center text-gray-300 text-2xl"
        >
          {open ? <HiX /> : <HiMenuAlt3 />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden overflow-hidden bg-[#050b18]/95 backdrop-blur-xl border-b border-white/10"
          >
            <ul className="container-max py-4 flex flex-col gap-1">
              {navLinks.map(({ id, label }) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    onClick={() => setOpen(false)}
                    className={`block px-4 py-3 rounded-xl text-sm font-medium ${
                      active === id ? 'bg-cyan-500/10 text-cyan-400' : 'text-slate-300'
                    }`}
                  >
                    {label}
                  </a>
                </li>
              ))}
              <li className="grid grid-cols-2 gap-3 pt-3">
                <a
                  href={profile.resume}
                  download="Chaitanya_Kasar_Resume.pdf"
                  className="px-6 py-2.5 rounded-xl border border-slate-700 bg-slate-900 text-center text-sm font-semibold text-slate-200"
                >
                  Resume
                </a>
                <a
                  href="#contact"
                  onClick={() => setOpen(false)}
                  className="px-6 py-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-xl text-center font-bold text-white text-sm shadow-md"
                >
                  Hire Me
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

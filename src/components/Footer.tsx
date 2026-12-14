import { FaLinkedinIn } from 'react-icons/fa'
import { HiOutlineMail, HiArrowUp } from 'react-icons/hi'
import { profile } from '../data'

export default function Footer() {
  return (
    <footer className="relative bg-[#050B1A] py-12 border-t border-white/10">
      <div className="container-max flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="text-center md:text-left">
          <a href="#home" className="inline-flex items-center gap-3">
            <span className="w-10 h-10 rounded-2xl bg-gradient-to-r from-blue-500 via-cyan-500 to-sky-400 flex items-center justify-center text-sm font-extrabold text-white">
              {profile.initials}
            </span>
            <span className="text-lg text-white font-bold">{profile.shortName}</span>
          </a>
          <p className="text-gray-400 text-sm mt-3">{profile.role} · {profile.location}</p>
        </div>

        <div className="flex items-center gap-3">
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="w-11 h-11 rounded-xl bg-slate-900/90 border border-slate-700 flex items-center justify-center text-gray-300 hover:border-cyan-400 hover:text-cyan-400 hover:scale-110 transition duration-300">
            <FaLinkedinIn />
          </a>
          <a href={`mailto:${profile.email}`} aria-label="Email" className="w-11 h-11 rounded-xl bg-slate-900/90 border border-slate-700 flex items-center justify-center text-gray-300 hover:border-cyan-400 hover:text-cyan-400 hover:scale-110 transition duration-300">
            <HiOutlineMail />
          </a>
          <a href="#home" aria-label="Back to top" className="w-11 h-11 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 flex items-center justify-center text-white hover:scale-110 transition duration-300">
            <HiArrowUp />
          </a>
        </div>
      </div>
      <div className="container-max mt-10 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
        <p>© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
        <p>Built with React.js, Tailwind CSS & Framer Motion</p>
      </div>
    </footer>
  )
}

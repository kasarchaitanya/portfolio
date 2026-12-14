import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

export function Reveal({
  children,
  delay = 0,
  x = 0,
  y = 30,
  className,
}: {
  children: ReactNode
  delay?: number
  x?: number
  y?: number
  className?: string
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  )
}

export function SectionHeading({
  eyebrow,
  title,
  highlight,
  description,
}: {
  eyebrow: string
  title: string
  highlight: string
  description?: ReactNode
}) {
  return (
    <Reveal className="text-center mb-16">
      <p className="uppercase tracking-[5px] text-cyan-400 text-sm font-semibold mb-2">{eyebrow}</p>
      <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white">
        {title}{' '}
        <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-sky-300 bg-clip-text text-transparent">
          {highlight}
        </span>
      </h2>
      <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 mx-auto mt-4 rounded-full" />
      {description && (
        <p className="mt-6 text-gray-300 max-w-3xl mx-auto text-base md:text-lg leading-relaxed">
          {description}
        </p>
      )}
    </Reveal>
  )
}

export function Glow() {
  return (
    <div className="absolute inset-0 pointer-events-none">
      <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-blue-600/10 blur-3xl" />
      <div className="absolute -bottom-32 -right-32 w-96 h-96 rounded-full bg-cyan-500/10 blur-3xl" />
    </div>
  )
}

export function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="px-3.5 py-1.5 rounded-full border border-slate-700/80 text-xs md:text-sm bg-slate-900/90 text-slate-300 hover:border-cyan-400 hover:text-white transition duration-300 shadow-sm">
      {children}
    </span>
  )
}

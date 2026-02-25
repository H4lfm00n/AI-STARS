'use client'

import { motion } from 'framer-motion'

const skills = [
  'TypeScript',
  'React',
  'Next.js',
  'Tailwind CSS',
  'Node.js',
  'Framer Motion',
  'Accessibility',
  'REST APIs',
]

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative border-t border-white/5 bg-surface/50 py-24 px-6"
    >
      <div className="mx-auto max-w-6xl">
        <motion.h2
          id="about-heading"
          className="text-3xl font-bold text-neutral-100 sm:text-4xl"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.4 }}
        >
          About
        </motion.h2>

        <div className="mt-12 flex flex-col items-center gap-12 lg:flex-row lg:items-start lg:gap-16">
          <motion.div
            className="relative h-48 w-48 shrink-0 overflow-hidden rounded-2xl bg-surface ring-1 ring-white/10"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            aria-hidden
          >
            <div
              className="absolute inset-0 flex items-center justify-center bg-surface text-neutral-500 text-sm"
              role="img"
              aria-label="Profile image placeholder"
            >
              Photo
            </div>
          </motion.div>

          <motion.div
            className="max-w-xl flex-1"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.4, delay: 0.1 }}
          >
            <p className="text-neutral-400 leading-relaxed">
              I&apos;m a developer focused on building fast, accessible, and
              maintainable web applications. I care about clean code, thoughtful
              UX, and inclusive design. When I&apos;m not coding, I enjoy
              learning new tools and contributing to open source.
            </p>
          </motion.div>
        </div>

        <motion.div
          className="mt-16 overflow-hidden"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          aria-label="Skills"
        >
          <div className="flex w-max animate-marquee gap-8 py-4">
            {[...skills, ...skills].map((skill, i) => (
              <span
                key={`${skill}-${i}`}
                className="shrink-0 rounded-full bg-surface px-4 py-2 text-sm font-medium text-neutral-300 ring-1 ring-white/10"
              >
                {skill}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

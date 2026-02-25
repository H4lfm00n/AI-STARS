'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowDown } from 'lucide-react'

export function Hero() {
  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="relative flex min-h-screen flex-col items-center justify-center px-6 pt-20 text-center"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="max-w-2xl"
      >
        <h1
          id="hero-heading"
          className="text-4xl font-bold tracking-tight text-neutral-100 sm:text-5xl md:text-6xl"
        >
          Hi, I&apos;m a Developer
        </h1>
        <p className="mt-4 text-lg text-neutral-400 sm:text-xl">
          I build clean, accessible web experiences with modern tools.
        </p>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.4 }}
          className="mt-8"
        >
          <Link
            href="#projects"
            className="focus-ring inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3 text-sm font-medium text-white transition hover:bg-accent/90"
          >
            View my work
            <ArrowDown size={18} aria-hidden className="mt-0.5" />
          </Link>
        </motion.div>
      </motion.div>

      <motion.a
        href="#about"
        aria-label="Scroll to About section"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 rounded-full p-2 text-neutral-500 hover:text-accent focus-ring"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
      >
        <ArrowDown size={24} aria-hidden />
      </motion.a>
    </section>
  )
}

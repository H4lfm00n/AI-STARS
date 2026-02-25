'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Github, ExternalLink } from 'lucide-react'

const projects = [
  {
    title: 'Project One',
    description:
      'A full-stack application with authentication, real-time updates, and a modern UI built with Next.js and Tailwind.',
    tags: ['Next.js', 'TypeScript', 'Tailwind'],
    href: 'https://github.com',
  },
  {
    title: 'Project Two',
    description:
      'REST API and dashboard for managing resources. Includes filtering, pagination, and export features.',
    tags: ['Node.js', 'React', 'PostgreSQL'],
    href: 'https://github.com',
  },
  {
    title: 'Project Three',
    description:
      'Landing page and blog with MDX, dark mode, and optimized performance. Deployed on Vercel.',
    tags: ['Next.js', 'MDX', 'Vercel'],
    href: 'https://github.com',
  },
]

export function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-t border-white/5 py-24 px-6"
    >
      <div className="mx-auto max-w-6xl">
        <motion.h2
          id="projects-heading"
          className="text-3xl font-bold text-neutral-100 sm:text-4xl"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.4 }}
        >
          Projects
        </motion.h2>

        <ul
          className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          role="list"
        >
          {projects.map((project, i) => (
            <li key={project.title}>
              <motion.article
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="group flex h-full flex-col rounded-xl border border-white/10 bg-surface/50 p-6 transition hover:border-white/20 hover:bg-surface/80"
              >
                <h3 className="text-lg font-semibold text-neutral-100">
                  {project.title}
                </h3>
                <p className="mt-2 flex-1 text-sm text-neutral-400 leading-relaxed">
                  {project.description}
                </p>
                <ul
                  className="mt-4 flex flex-wrap gap-2"
                  role="list"
                  aria-label="Technologies used"
                >
                  {project.tags.map((tag) => (
                    <li key={tag}>
                      <span className="rounded-md bg-white/5 px-2 py-1 text-xs text-neutral-400 ring-1 ring-white/10">
                        {tag}
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="mt-4 flex gap-3">
                  <Link
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="focus-ring inline-flex items-center gap-2 text-sm text-accent hover:underline"
                    aria-label={`View ${project.title} on GitHub`}
                  >
                    <Github size={18} aria-hidden />
                    GitHub
                  </Link>
                  <Link
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="focus-ring inline-flex items-center gap-2 text-sm text-neutral-400 hover:text-accent"
                    aria-label={`Open ${project.title} (external)`}
                  >
                    <ExternalLink size={18} aria-hidden />
                  </Link>
                </div>
              </motion.article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

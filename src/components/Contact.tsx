'use client'

import { useState, FormEvent } from 'react'
import { motion } from 'framer-motion'
import { Github, Linkedin, Mail, Send } from 'lucide-react'

const socialLinks = [
  { href: 'https://github.com', label: 'GitHub', icon: Github },
  { href: 'https://linkedin.com', label: 'LinkedIn', icon: Linkedin },
]

export function Contact() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>(
    'idle'
  )

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setStatus('sending')
    await new Promise((r) => setTimeout(r, 800))
    setStatus('sent')
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t border-white/5 bg-surface/50 py-24 px-6"
    >
      <div className="mx-auto max-w-6xl">
        <motion.h2
          id="contact-heading"
          className="text-3xl font-bold text-neutral-100 sm:text-4xl"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.4 }}
        >
          Contact
        </motion.h2>

        <div className="mt-12 grid gap-12 lg:grid-cols-2 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
          >
            <p className="text-neutral-400">
              Have a project in mind or want to say hi? Send a message or reach
              out on socials.
            </p>
            <ul className="mt-6 flex gap-4" role="list">
              {socialLinks.map(({ href, label, icon: Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="focus-ring flex h-10 w-10 items-center justify-center rounded-lg bg-surface text-neutral-400 transition hover:bg-accent hover:text-white"
                    aria-label={label}
                  >
                    <Icon size={20} aria-hidden />
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="mailto:hello@example.com"
                  className="focus-ring flex h-10 w-10 items-center justify-center rounded-lg bg-surface text-neutral-400 transition hover:bg-accent hover:text-white"
                  aria-label="Email"
                >
                  <Mail size={20} aria-hidden />
                </a>
              </li>
            </ul>
          </motion.div>

          <motion.form
            onSubmit={handleSubmit}
            className="flex flex-col gap-4"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.1 }}
          >
            <label htmlFor="contact-name" className="sr-only">
              Name
            </label>
            <input
              id="contact-name"
              type="text"
              name="name"
              placeholder="Name"
              required
              className="focus-ring w-full rounded-lg border border-white/10 bg-surface px-4 py-3 text-neutral-100 placeholder:text-neutral-500"
              disabled={status === 'sending'}
              aria-required="true"
            />
            <label htmlFor="contact-email" className="sr-only">
              Email
            </label>
            <input
              id="contact-email"
              type="email"
              name="email"
              placeholder="Email"
              required
              className="focus-ring w-full rounded-lg border border-white/10 bg-surface px-4 py-3 text-neutral-100 placeholder:text-neutral-500"
              disabled={status === 'sending'}
              aria-required="true"
            />
            <label htmlFor="contact-message" className="sr-only">
              Message
            </label>
            <textarea
              id="contact-message"
              name="message"
              placeholder="Message"
              rows={4}
              required
              className="focus-ring w-full resize-none rounded-lg border border-white/10 bg-surface px-4 py-3 text-neutral-100 placeholder:text-neutral-500"
              disabled={status === 'sending'}
              aria-required="true"
            />
            <button
              type="submit"
              disabled={status === 'sending'}
              className="focus-ring inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-6 py-3 text-sm font-medium text-white transition hover:bg-accent/90 disabled:opacity-50"
              aria-busy={status === 'sending'}
              aria-live="polite"
            >
              {status === 'sending' ? (
                'Sending…'
              ) : status === 'sent' ? (
                'Sent'
              ) : (
                <>
                  Send
                  <Send size={18} aria-hidden />
                </>
              )}
            </button>
            {status === 'error' && (
              <p className="text-sm text-red-400" role="alert">
                Something went wrong. Please try again.
              </p>
            )}
          </motion.form>
        </div>

        <footer className="mt-20 border-t border-white/5 pt-8 text-center text-sm text-neutral-500">
          <p>© {new Date().getFullYear()} Portfolio. All rights reserved.</p>
        </footer>
      </div>
    </section>
  )
}

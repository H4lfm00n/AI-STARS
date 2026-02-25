import { Navigation } from '@/components/Navigation'
import { Hero } from '@/components/Hero'
import { About } from '@/components/About'
import { Projects } from '@/components/Projects'
import { Contact } from '@/components/Contact'

export default function Home() {
  return (
    <>
      <Navigation />
      <main id="main-content" role="main">
        <Hero />
        <About />
        <Projects />
        <Contact />
      </main>
    </>
  )
}

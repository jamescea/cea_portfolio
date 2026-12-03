import { LazyMotion, MotionConfig, domAnimation } from 'motion/react'
import Nav from './components/Nav'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Journey from './components/Journey'
import Contact from './components/Contact'
import Footer from './components/Footer'
import { GroovyWaves } from './components/ui/graphics'

export default function App() {
  return (
    <LazyMotion features={domAnimation} strict>
    <MotionConfig reducedMotion="user">
      <Nav />
      <main id="main">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        {/* psychedelic hand-off from the work section into the journey */}
        <div className="bg-cream" aria-hidden="true">
          <GroovyWaves
            className="h-20 md:h-32"
            colors={['var(--color-red)', 'var(--color-orange)', 'var(--color-mustard)', 'var(--color-paper)']}
          />
        </div>
        <Journey />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
    </LazyMotion>
  )
}

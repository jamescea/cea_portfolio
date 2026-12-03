import { useEffect, useState } from 'react'
import { ArrowUp, Github, Linkedin } from 'lucide-react'
import { profile } from '../data/content'
import { Sparkle } from './ui/graphics'

/* global __BUILD_YEAR__ */
export default function Footer() {
  // Prerendered with the build year (identical on server and client, so no hydration
  // mismatch), then corrected to the visitor's current year once the page is live.
  const [year, setYear] = useState(__BUILD_YEAR__)
  useEffect(() => setYear(new Date().getFullYear()), [])
  const toTop = () => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
  }

  return (
    <footer className="cv-auto relative overflow-hidden border-t-[3px] border-ink bg-ink text-cream">
      <div className="mx-auto max-w-7xl px-5 pt-14 pb-8 md:px-8">
        <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <p className="font-display text-[clamp(4rem,16vw,11rem)] leading-[0.8] uppercase" aria-hidden="true">
            James <span className="text-mustard">Cea</span>
          </p>
          <button
            type="button"
            onClick={toTop}
            className="group flex w-fit items-center gap-3 border-[3px] border-cream px-5 py-3 font-mono text-xs font-bold tracking-[0.2em] uppercase shadow-[5px_5px_0_0_var(--color-red)] transition-transform hover:-translate-y-1"
          >
            Back to top
            <ArrowUp className="h-4 w-4 transition-transform group-hover:-translate-y-0.5" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-12 flex flex-col gap-6 border-t-2 border-cream/20 pt-6 font-mono text-xs tracking-[0.15em] uppercase sm:flex-row sm:items-center sm:justify-between">
          <p className="flex flex-wrap items-center gap-2 text-cream/70">
            © {year} {profile.fullName}
            <Sparkle className="h-2.5 w-2.5 text-red" />
            Designed &amp; built in Metro Manila
          </p>
          <ul className="flex gap-3">
            <li>
              <a href={profile.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 border-2 border-cream/40 px-3 py-2 transition-colors hover:border-mustard hover:text-mustard">
                <Github className="h-4 w-4" aria-hidden="true" /> GitHub<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
            <li>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 border-2 border-cream/40 px-3 py-2 transition-colors hover:border-mustard hover:text-mustard">
                <Linkedin className="h-4 w-4" aria-hidden="true" /> LinkedIn<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  )
}

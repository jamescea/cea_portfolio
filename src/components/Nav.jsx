import { useEffect, useState } from 'react'
import { AnimatePresence, m } from 'motion/react'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import { nav, profile } from '../data/content'

export default function Nav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Highlight the section currently in view
  useEffect(() => {
    const els = ['top', ...nav.map((n) => n.id)].map((id) => document.getElementById(id)).filter(Boolean)
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id === 'top' ? '' : e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-300 ${
        scrolled ? 'border-b-[3px] border-ink bg-cream' : 'border-b-[3px] border-transparent bg-transparent'
      }`}
    >
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-[60] focus:bg-ink focus:px-4 focus:py-2 focus:text-cream">
        Skip to content
      </a>
      <nav aria-label="Primary" className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:h-[4.5rem] md:px-8">
        <a href="#top" className="group flex items-center gap-2.5">
          <span aria-hidden="true" className="relative grid h-10 w-10 place-items-center rounded-full border-[3px] border-ink bg-red-ink shadow-print-sm transition-transform group-hover:-rotate-12">
            <span className="font-display text-base leading-none text-cream">JC</span>
          </span>
          <span className="font-display text-xl tracking-wide uppercase">James Cea</span>
          <span className="sr-only">— back to top</span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {nav.map((n) => (
            <li key={n.id}>
              <a
                href={`#${n.id}`}
                aria-current={active === n.id ? 'true' : undefined}
                className={`relative px-3 py-2 font-mono text-xs font-bold tracking-[0.18em] uppercase transition-colors hover:text-red-ink ${
                  active === n.id ? 'text-red-ink' : ''
                }`}
              >
                {n.label}
                {active === n.id && (
                  <span className="absolute -bottom-0.5 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-red-ink" aria-hidden="true" />
                )}
              </a>
            </li>
          ))}
        </ul>

        <a
          href={`mailto:${profile.email}`}
          className="hidden items-center gap-1.5 border-[3px] border-ink bg-mustard px-4 py-2 font-mono text-xs font-bold tracking-wider uppercase shadow-print-sm transition-transform hover:-translate-y-0.5 md:inline-flex"
        >
          Say hello <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </a>

        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          className="relative z-[55] grid h-11 w-11 place-items-center border-[3px] border-ink bg-cream shadow-print-sm md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <m.div
            id="mobile-menu"
            initial={{ clipPath: 'circle(0% at 92% 4%)' }}
            animate={{ clipPath: 'circle(150% at 92% 4%)' }}
            exit={{ clipPath: 'circle(0% at 92% 4%)' }}
            transition={{ duration: 0.5, ease: [0.7, 0, 0.2, 1] }}
            className="fixed inset-0 z-50 flex flex-col overflow-hidden bg-red-poster text-cream md:hidden"
          >
            <div className="sunburst pointer-events-none absolute -top-1/4 -right-1/2 aspect-square w-[200%] [--ray-a:rgb(0_0_0/0.07)]" aria-hidden="true" />
            <ul className="relative mt-24 flex flex-col gap-1 px-6">
              {nav.map((n, i) => (
                <m.li key={n.id} initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 + i * 0.05 }}>
                  <a
                    href={`#${n.id}`}
                    onClick={() => setOpen(false)}
                    className="flex items-baseline gap-4 py-1 font-display text-6xl uppercase text-cream [text-shadow:4px_4px_0_var(--color-ink)]"
                  >
                    <span aria-hidden="true" className="font-mono text-sm text-mustard [text-shadow:none]">0{i + 2}</span>
                    {n.label}
                  </a>
                </m.li>
              ))}
            </ul>
            <div className="relative mt-auto border-t-[3px] border-ink bg-ink px-6 py-5 font-mono text-sm">
              <a href={`mailto:${profile.email}`} className="block break-all text-mustard underline-offset-4 hover:underline">
                {profile.email}
              </a>
              <p className="mt-1 text-cream/70">{profile.location}</p>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  )
}

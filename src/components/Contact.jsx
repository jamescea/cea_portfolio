import { useEffect, useRef, useState } from 'react'
import { m, useScroll } from 'motion/react'
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail, MapPin, Phone } from 'lucide-react'
import { profile } from '../data/content'
import Picture from './ui/Picture'
import { useScrollFx } from './ui/useScrollFx'
import { AvailabilityBurst, Reveal, SectionLabel, Starburst, WavyRings } from './ui/graphics'

const FULLBODY_MASK = '/images/cutouts/fullbody-mask.webp'

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    // Fallback for non-secure contexts
    const ta = document.createElement('textarea')
    ta.value = text
    ta.setAttribute('readonly', '')
    ta.style.position = 'fixed'
    ta.style.opacity = '0'
    document.body.appendChild(ta)
    ta.select()
    const ok = document.execCommand('copy')
    ta.remove()
    return ok
  }
}

const channels = [
  { label: 'Phone', value: profile.phone, href: profile.phoneHref, Icon: Phone },
  { label: 'LinkedIn', value: 'james-howard-cea', href: profile.linkedin, Icon: Linkedin, external: true },
  { label: 'GitHub', value: '@jamescea', href: profile.github, Icon: Github, external: true },
  { label: 'Location', value: profile.location, Icon: MapPin },
]

export default function Contact() {
  const [copied, setCopied] = useState(false)
  const timer = useRef()
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] })
  const bodyY = useScrollFx(scrollYProgress, [0, 1], [120, 0], 0)
  const burstRotate = useScrollFx(scrollYProgress, [0, 1], [-30, 0], 0)

  useEffect(() => () => clearTimeout(timer.current), [])

  const onCopy = async () => {
    const ok = await copyText(profile.email)
    if (!ok) return
    setCopied(true)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setCopied(false), 2200)
  }

  return (
    <section id="contact" ref={ref} className="cv-auto paper-grain relative overflow-hidden bg-red-poster pt-24 text-cream md:pt-32" aria-labelledby="contact-title">
      <m.div style={{ rotate: burstRotate }} className="sunburst pointer-events-none absolute top-[40%] left-[70%] aspect-square w-[200vmax] -translate-x-1/2 -translate-y-1/2 will-change-transform [--ray-a:rgb(168_38_26/0.5)]" aria-hidden="true" />
      <div className="halftone-fade pointer-events-none absolute top-0 left-0 h-[50%] w-[60%] text-ink/25" aria-hidden="true" />

      <div className="relative z-[2] mx-auto grid max-w-7xl gap-10 px-5 md:px-8 lg:grid-cols-12">
        <div className="pb-6 lg:col-span-8 lg:pb-28">
          <SectionLabel no="07" className="text-mustard">Contact</SectionLabel>

          <Reveal className="mt-8 flex items-start justify-between gap-3">
            <h2
              id="contact-title"
              className="font-display text-[clamp(4.6rem,20vw,13rem)] leading-[0.88] text-cream uppercase"
              style={{ WebkitTextStroke: '3px var(--color-ink)', paintOrder: 'stroke fill', textShadow: '0.045em 0.045em 0 var(--color-ink)' }}
            >
              Let’s
              <br />
              talk.
            </h2>
            <AvailabilityBurst
              tone="mustard"
              label={profile.status.label}
              availability={profile.status.availability}
              className="mt-1 h-36 w-36 shrink-0 -rotate-[8deg] sm:h-40 sm:w-40 lg:mt-6 lg:mr-[4%] lg:h-48 lg:w-48"
            />
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 font-serif text-3xl italic sm:text-4xl">Let’s make something great.</p>
            <p className="mt-3 max-w-xl text-lg leading-relaxed text-cream">
              Have an idea, project, or opportunity in mind? I’d love to connect and explore what we can create together. {profile.status.contactLine}
            </p>
          </Reveal>

          {/* Email CTA */}
          <Reveal delay={0.15} className="mt-10">
            <div className="relative flex flex-col border-[3px] border-ink bg-cream text-ink shadow-[10px_10px_0_0_var(--color-ink)] sm:flex-row">
              <a
                href={`mailto:${profile.email}`}
                className="group flex flex-1 items-center gap-4 p-5 transition-colors hover:bg-mustard sm:p-6"
              >
                {/* POW! pops out of the corner while the email link is hovered or focused */}
                <div
                  className="pointer-events-none absolute -top-12 right-2 z-[3] scale-0 -rotate-[24deg] transition-[scale,rotate] duration-300 ease-[cubic-bezier(.34,1.56,.64,1)] group-hover:scale-100 group-hover:rotate-[8deg] group-focus-visible:scale-100 group-focus-visible:rotate-[8deg] motion-reduce:transition-none sm:-top-14 sm:-right-8"
                  aria-hidden="true"
                >
                  <Starburst points={12} fill="var(--color-mustard)" className="h-24 w-24 sm:h-28 sm:w-28">
                    <span className="font-comic text-3xl leading-none text-ink">Pow!</span>
                  </Starburst>
                </div>
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border-[3px] border-ink bg-red text-cream">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block font-mono text-[0.7rem] font-bold tracking-[0.2em] text-ink-soft uppercase">Email me</span>
                  <span className="block font-display text-[clamp(1.25rem,5.4vw,2.4rem)] leading-tight tracking-wide break-words">{profile.email}</span>
                </span>
                <ArrowUpRight className="ml-auto hidden h-7 w-7 shrink-0 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 sm:block" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={onCopy}
                className="relative flex items-center justify-center gap-2 border-t-[3px] border-ink bg-ink px-6 py-4 font-mono text-sm font-bold tracking-wider text-cream uppercase transition-colors hover:bg-cobalt sm:border-t-0 sm:border-l-[3px]"
                aria-label={copied ? 'Email address copied' : 'Copy email address'}
              >
                {copied ? <Check className="h-4 w-4" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
                {copied ? 'Copied' : 'Copy'}
              </button>
            </div>
            <p className="sr-only" aria-live="polite">{copied ? 'Email address copied to clipboard' : ''}</p>
          </Reveal>

          {/* Other channels */}
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {channels.map(({ label, value, href, Icon, external }, i) => {
              const inner = (
                <>
                  <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <span className="min-w-0">
                    <span className="block font-mono text-[0.68rem] font-bold tracking-[0.2em] uppercase opacity-70">{label}</span>
                    <span className="block font-medium break-words">{value}</span>
                  </span>
                  {href && <ArrowUpRight className="ml-auto h-5 w-5 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />}
                </>
              )
              const cls = 'group flex items-center gap-4 border-[3px] border-ink bg-ink px-5 py-4 text-cream'
              return (
                <Reveal as="li" key={label} delay={0.05 * i}>
                  {href ? (
                    <a
                      href={href}
                      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      className={`${cls} transition-[transform,box-shadow,background-color] hover:-translate-y-0.5 hover:bg-cobalt hover:shadow-[5px_5px_0_0_var(--color-mustard)]`}
                    >
                      {inner}
                      {external && <span className="sr-only">(opens in a new tab)</span>}
                    </a>
                  ) : (
                    <div className={cls}>{inner}</div>
                  )}
                </Reveal>
              )
            })}
          </ul>
        </div>

        {/* Mobile / tablet photo — cropped at the waist, sits on the section's bottom edge */}
        <div className="relative -mt-8 h-[400px] overflow-hidden sm:h-[460px] lg:hidden">
          <WavyRings
            rings={9}
            lobes={10}
            colors={['var(--color-mustard)', 'var(--color-cream)', 'var(--color-red-ink)', 'var(--color-cream)']}
            className="absolute -bottom-48 left-1/2 w-[min(110vw,520px)] -translate-x-1/2"
          />
          <Picture
            name="fullbody"
            sizes="(min-width: 640px) 262px, 227px"
            alt="James Cea in an all-black outfit taking a mirror selfie"
            className="absolute top-6 left-1/2 h-[640px] w-auto max-w-none -translate-x-1/2 sm:h-[740px]"
            style={{ filter: 'drop-shadow(10px 0 0 var(--color-ink))' }}
          />
          <div className="absolute top-10 left-2 z-[2] -rotate-6 border-[3px] border-ink bg-cream px-3 py-1.5 text-ink shadow-print-sm sm:left-[12%]">
            <p className="font-comic text-2xl tracking-wide">Your move!</p>
          </div>
        </div>

        {/* Full-body cutout */}
        <div className="relative hidden lg:col-span-4 lg:block">
          <m.div style={{ y: bodyY }} className="absolute right-0 bottom-0 left-0 h-[min(92%,820px)]">
            <WavyRings
              rings={10}
              lobes={10}
              colors={['var(--color-mustard)', 'var(--color-cream)', 'var(--color-red-ink)', 'var(--color-cream)']}
              className="absolute bottom-[-14%] left-1/2 w-[135%] -translate-x-1/2"
            />
            <div
              className="silhouette absolute bottom-0 left-1/2 h-full w-full translate-x-[calc(-50%+14px)] bg-ink"
              style={{ WebkitMaskImage: `url(${FULLBODY_MASK})`, maskImage: `url(${FULLBODY_MASK})` }}
              aria-hidden="true"
            />
            <Picture
              name="fullbody"
              sizes="300px"
              alt="Full-body photo of James Cea in an all-black outfit taking a mirror selfie"
              className="absolute bottom-0 left-1/2 h-full w-auto max-w-none -translate-x-1/2"
            />
            <div className="absolute top-[4%] -left-10 z-[2] -rotate-6 border-[3px] border-ink bg-cream px-4 py-2 text-ink shadow-print-sm">
              <p className="font-comic text-3xl tracking-wide">Your move!</p>
            </div>
          </m.div>
        </div>
      </div>
    </section>
  )
}

import { useRef } from 'react'
import { m, useScroll } from 'motion/react'
import { education, profile } from '../data/content'
import manifest from '../data/images.json'
import Picture from './ui/Picture'
import { useScrollFx } from './ui/useScrollFx'
import { Drips, GroovyFlower, Reveal, SectionLabel, Squiggle, Tape } from './ui/graphics'

const HALFTONE = '/images/cutouts/portrait-halftone.webp'
const RATIO = `${manifest.portrait.w} / ${manifest.portrait.h}`

const facts = [
  ['Name', profile.fullName],
  ['Based in', profile.location],
  ['Studying', 'BS Information Technology'],
  ['Focus', education.specialization],
  ['Currently', `${profile.status.current} — ${profile.status.label.toLowerCase()}`],
]

const approach = [
  ['Start with the problem', 'Before any code, I want to know who it is for and what “working” actually means — requirements first, then features.'],
  ['Build it so it holds up', 'Clean structure, honest testing and documentation that the next person can follow.'],
  ['Make it feel considered', 'Spacing, flow and small interactions are part of the product, not decoration on top of it.'],
]

export default function About() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const printX = useScrollFx(scrollYProgress, [0, 1], [-16, 20], 12)
  const printY = useScrollFx(scrollYProgress, [0, 1], [-8, 12], 6)
  const snapY = useScrollFx(scrollYProgress, [0, 1], [30, -30], 0)

  return (
    <section id="about" ref={ref} className="cv-auto paper-grain relative overflow-hidden bg-cream pt-28 pb-24 md:pt-36 md:pb-32" aria-labelledby="about-title">
      {/* the hero's mustard ink melting into the page */}
      <Drips color="var(--color-mustard)" className="pointer-events-none absolute inset-x-0 top-0 z-[3] h-14 md:h-20" />

      <div className="relative z-[2] mx-auto max-w-7xl px-5 md:px-8">
        <SectionLabel no="02" className="text-red-ink">About me</SectionLabel>

        <div className="mt-10 grid gap-12 lg:grid-cols-12 lg:gap-x-10 lg:gap-y-0">
          <div className="lg:col-span-7 lg:col-start-6 lg:row-start-1 lg:pl-6">
            <Reveal>
              <h2 id="about-title" className="font-display text-[clamp(2.6rem,7vw,5.2rem)] leading-[0.92] text-balance uppercase">
                A little about the <span className="text-red">person</span> behind the{' '}
                <span className="relative inline-block">
                  code.
                  <Squiggle className="absolute -bottom-3 left-0 h-4 w-full" color="var(--color-mustard)" />
                </span>
              </h2>
            </Reveal>
          </div>

          {/* ── Portrait composition (sticky on desktop) ── */}
          <div className="relative lg:col-span-5 lg:col-start-1 lg:row-span-2 lg:row-start-1">
            <div className="lg:sticky lg:top-28">
              <Reveal className="relative mx-auto w-full max-w-[440px]">
                <div className="relative aspect-square">
                  {/* frame */}
                  <div className="absolute inset-x-0 bottom-0 h-[70%] overflow-hidden border-[3px] border-ink bg-paper">
                    <div className="benday-sm absolute inset-0 text-ink/10" />
                    <div className="absolute -right-12 -bottom-12 h-52 w-52 rounded-full border-[3px] border-ink bg-mustard" />
                    <div className="absolute top-[18%] -left-8 h-16 w-40 -rotate-12 bg-cobalt/90" />
                  </div>
                  {/* photo + its halftone print layer share one box so they stay registered */}
                  <div className="absolute inset-x-[2%] bottom-[3px]" style={{ aspectRatio: RATIO }}>
                    <m.div
                      style={{
                        x: printX,
                        y: printY,
                        WebkitMaskImage: `url(${HALFTONE})`,
                        maskImage: `url(${HALFTONE})`,
                        WebkitMaskSize: '100% 100%',
                        maskSize: '100% 100%',
                      }}
                      className="absolute inset-0 bg-red [mask-repeat:no-repeat] [-webkit-mask-repeat:no-repeat]"
                      aria-hidden="true"
                    />
                    <Picture
                      name="portrait"
                      sizes="(min-width: 1024px) 420px, min(92vw, 420px)"
                      alt="Head-and-shoulders portrait of James Cea"
                      className="relative block h-auto w-full"
                    />
                  </div>
                </div>
                <p className="mt-3 font-mono text-[0.7rem] tracking-widest text-ink-soft uppercase">Fig. 1 — The developer, off-duty.</p>
                <div className="absolute top-[26%] -right-2 z-[2] rotate-6 border-[3px] border-ink bg-cobalt px-3 py-1.5 font-display text-lg tracking-wide text-cream uppercase shadow-print-sm sm:-right-6">
                  Hi there.
                </div>
                <GroovyFlower petal="var(--color-mustard)" center="var(--color-cream)" className="absolute bottom-6 -left-5 w-16 -rotate-12 sm:-left-8 sm:w-20" />
              </Reveal>

              {/* Snapshot pasted on */}
              <m.figure
                style={{ y: snapY }}
                className="relative z-[3] mx-auto mt-12 w-[78%] max-w-[330px] rotate-[-3deg] border-[3px] border-ink bg-cream p-2.5 pb-3 shadow-print lg:mt-2 lg:mr-0 lg:ml-[-4%]"
              >
                <Tape className="-top-3 left-1/2 -translate-x-1/2 rotate-2" />
                <Picture
                  name="lab-session"
                  sizes="(min-width: 1024px) 310px, 72vw"
                  alt="James at a computer in a university lab with classmates"
                  className="block aspect-[5/4] w-full object-cover"
                />
                <figcaption className="mt-2 font-mono text-[0.7rem] tracking-wider text-ink-soft uppercase">Lab hours at NU MOA</figcaption>
              </m.figure>
            </div>
          </div>

          {/* ── Text ── */}
          <div className="lg:col-span-7 lg:col-start-6 lg:row-start-2 lg:pl-6">
            <Reveal delay={0.1} className="space-y-5 text-lg leading-relaxed text-ink-soft lg:mt-10">
              <p className="text-xl leading-relaxed text-ink sm:text-[1.35rem]">
                I’m <strong className="font-semibold">James Howard Villaroza Cea</strong>, a Bachelor of Science in Information Technology student at{' '}
                <strong className="font-semibold">National University – Mall of Asia</strong>, specializing in Mobile and Web Applications.
              </p>
              <p>
                I enjoy developing practical web and mobile applications, exploring interface design, and turning ideas into functional digital
                experiences. Most of my work lives in the JavaScript world — React on the front, Node.js and Express behind it, MongoDB underneath —
                with React Native and Flutter when the idea belongs in someone’s pocket.
              </p>
              <p>
                I’ve also learned that good software is as much about clarity as it is about code: on my capstone team I owned the requirements,
                specifications and testing, which taught me to think about how a system should behave before thinking about how to build it.
              </p>
            </Reveal>

            {/* Spec card */}
            <Reveal delay={0.1} className="mt-12">
              <div className="border-[3px] border-ink bg-cream shadow-print">
                <p className="flex items-center justify-between border-b-[3px] border-ink bg-ink px-4 py-2 font-mono text-xs font-bold tracking-[0.2em] text-cream uppercase">
                  <span>Spec sheet</span>
                  <span className="text-mustard" aria-hidden="true">No. 001</span>
                </p>
                <dl>
                {facts.map(([k, v]) => (
                  <div key={k} className="grid grid-cols-[7.5rem_1fr] gap-x-2 border-b-2 border-dashed border-ink/25 px-4 py-3 last:border-0 sm:grid-cols-[9rem_1fr]">
                    <dt className="pt-0.5 font-mono text-xs font-bold tracking-widest text-red-ink uppercase">{k}</dt>
                    <dd className="font-medium text-ink">{v}</dd>
                  </div>
                ))}
                </dl>
              </div>
            </Reveal>

            {/* Approach */}
            <div className="mt-16">
              <Reveal>
                <h3 className="font-serif text-3xl italic">How I approach the work</h3>
              </Reveal>
              <ol className="mt-6 grid gap-8 md:grid-cols-3 md:gap-6">
                {approach.map(([t, b], i) => (
                  <Reveal as="li" key={t} delay={0.08 * i} className="border-t-[3px] border-ink pt-4">
                    <span className="font-display text-4xl text-cobalt" aria-hidden="true">0{i + 1}</span>
                    <p className="mt-1 font-display text-xl tracking-wide uppercase">{t}</p>
                    <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-soft">{b}</p>
                  </Reveal>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

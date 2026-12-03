import { skillGroups } from '../data/content'
import { Reveal, SectionLabel, Sparkle, WavyRings, Zigzag } from './ui/graphics'

// band = the category's printed label; text on every band is ≥24px display type (WCAG AA large text).
// dots = colour of the halftone shading that runs into each row from the right.
const tones = {
  red: { band: 'bg-red text-cream', dots: 'text-red' },
  mustard: { band: 'bg-mustard text-ink', dots: 'text-mustard' },
  cobalt: { band: 'bg-cobalt text-cream', dots: 'text-cobalt' },
  orange: { band: 'bg-orange text-ink', dots: 'text-orange' },
  cream: { band: 'bg-paper text-ink', dots: 'text-cream' },
}

/*
 * Skills — a printed ledger of the stack, one row per layer: the category's label on
 * the left, the tools set in big type on the right. Its one comic device is the
 * halftone shading each row carries (stronger on hover).
 */
export default function Skills() {
  const total = skillGroups.reduce((n, g) => n + g.items.length, 0)
  return (
    <section id="skills" className="relative bg-ink pt-24 pb-24 text-cream md:pt-32 md:pb-32" aria-labelledby="skills-title">
      <Zigzag color="var(--color-ink)" className="pointer-events-none absolute inset-x-0 bottom-full h-5 md:h-6" />

      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {/* oversized specimen type */}
        <div className="absolute -top-6 right-[-4vw] font-display text-[28vw] leading-none text-cream/[0.04] uppercase select-none before:content-['Stack']" />
        {/* faint op-art rings */}
        <WavyRings
          rings={12}
          lobes={11}
          colors={['#1b1815', '#141210']}
          stroke="rgb(244 234 213 / 0.09)"
          className="absolute -bottom-[22vmax] -left-[18vmax] w-[60vmax] opacity-90"
        />
      </div>

      <div className="cv-auto relative mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <SectionLabel no="03" className="text-mustard">Technical skills</SectionLabel>
              <Reveal>
                <h2 id="skills-title" className="mt-8 font-display text-[clamp(3rem,9vw,6.5rem)] leading-[0.88] uppercase">
                  The <span className="text-mustard">tool</span>box.
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-6 max-w-sm text-lg leading-relaxed text-cream/80">
                  No percentage bars, no buzzword cloud — just the languages, frameworks and tools I actually build with, sorted by where they live in
                  the stack.
                </p>
                <p className="mt-6 inline-flex items-center gap-2 font-mono text-xs tracking-[0.2em] text-cream/70 uppercase">
                  <Sparkle className="h-3 w-3 text-red" /> {total} tools · {skillGroups.length} categories
                </p>
              </Reveal>
            </div>
          </div>

          <ol className="border-b-[3px] border-cream lg:col-span-8">
            {skillGroups.map((g, i) => {
              const t = tones[g.tone]
              return (
                <Reveal
                  as="li"
                  key={g.key}
                  delay={0.04 * i}
                  y={20}
                  className="group relative grid gap-4 overflow-hidden border-t-[3px] border-cream py-6 sm:grid-cols-[13.5rem_1fr] sm:items-center sm:gap-8"
                >
                  <span
                    className={`halftone-fade pointer-events-none absolute inset-y-0 right-0 w-2/5 rotate-180 opacity-30 transition-opacity duration-300 group-hover:opacity-70 ${t.dots}`}
                    aria-hidden="true"
                  />
                  <div className="relative flex items-center gap-3">
                    <span className="font-mono text-xs font-bold text-cream/70" aria-hidden="true">
                      No.0{i + 1}
                    </span>
                    <h3 className={`border-[3px] border-cream px-3 py-0.5 font-display text-2xl tracking-wider uppercase ${t.band}`}>{g.title}</h3>
                  </div>
                  <div className="relative">
                    <ul className="flex flex-wrap items-baseline gap-x-6 gap-y-1">
                      {g.items.map((s) => (
                        <li
                          key={s}
                          className={`font-display tracking-wide uppercase ${g.lead === s ? 'text-6xl leading-none text-mustard sm:text-7xl' : 'text-3xl leading-tight sm:text-4xl'}`}
                        >
                          {s}
                        </li>
                      ))}
                    </ul>
                    {g.note && <p className="mt-2 max-w-md text-sm leading-snug text-cream/80">{g.note}</p>}
                  </div>
                </Reveal>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}

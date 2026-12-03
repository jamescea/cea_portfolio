import { skillGroups } from '../data/content'
import { Reveal, SectionLabel, Sparkle, WavyRings, Zigzag } from './ui/graphics'

// band = header strip colour; text on every band is ≥24px display type or a cream chip (WCAG AA)
const tones = {
  red: { band: 'bg-red text-cream', shadow: 'hover:shadow-[8px_8px_0_0_var(--color-red)]' },
  mustard: { band: 'bg-mustard text-ink', shadow: 'hover:shadow-[8px_8px_0_0_var(--color-mustard)]' },
  cobalt: { band: 'bg-cobalt text-cream', shadow: 'hover:shadow-[8px_8px_0_0_var(--color-cobalt)]' },
  orange: { band: 'bg-orange text-ink', shadow: 'hover:shadow-[8px_8px_0_0_var(--color-orange)]' },
  cream: { band: 'bg-paper text-ink', shadow: 'hover:shadow-[8px_8px_0_0_var(--color-paper)]' },
}

// Bento placement on large screens — composed rather than uniform
const span = {
  programming: 'lg:col-span-2',
  frontend: 'lg:col-span-2 lg:row-span-2',
  backend: 'lg:col-span-2',
  mobile: 'lg:col-span-2',
  tools: 'lg:col-span-2',
  database: 'lg:col-span-1',
  deployment: 'sm:col-span-2 lg:col-span-3',
}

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

          <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-4 lg:gap-6">
            {skillGroups.map((g, i) => {
              const t = tones[g.tone]
              const big = g.key === 'frontend'
              return (
                <Reveal
                  as="li"
                  key={g.key}
                  delay={0.05 * i}
                  className={`group flex flex-col border-[3px] border-cream bg-ink transition-[transform,box-shadow] duration-200 hover:-translate-x-1 hover:-translate-y-1 ${t.shadow} ${span[g.key]}`}
                >
                  <div className={`flex items-center justify-between gap-3 border-b-[3px] border-cream px-4 py-2 ${t.band}`}>
                    <h3 className="font-display text-2xl tracking-wider uppercase">{g.title}</h3>
                    <span className="bg-cream px-1.5 py-0.5 font-mono text-[0.68rem] font-bold text-ink" aria-hidden="true">
                      No.0{i + 1}
                    </span>
                  </div>
                  <ul className={`flex flex-1 flex-col justify-center px-4 py-4 ${big ? 'gap-3 lg:py-8' : 'gap-1.5'}`}>
                    {g.items.map((s) => (
                      <li
                        key={s}
                        className={`flex items-baseline gap-3 font-display tracking-wide uppercase ${
                          g.lead === s ? 'text-5xl leading-none text-mustard lg:text-6xl' : big ? 'text-3xl lg:text-[2.6rem] lg:leading-[1.05]' : 'text-2xl'
                        }`}
                      >
                        <span className="h-2 w-2 shrink-0 translate-y-[-0.3em] rounded-full bg-current opacity-40 transition-opacity group-hover:opacity-100" aria-hidden="true" />
                        {s}
                      </li>
                    ))}
                  </ul>
                  {g.note && <p className="border-t-2 border-dashed border-cream/25 px-4 py-3 text-sm leading-snug text-cream/80">{g.note}</p>}
                </Reveal>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}

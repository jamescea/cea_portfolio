import { ArrowDown } from 'lucide-react'
import { experience } from '../data/content'
import manifest from '../data/images.json'
import Picture from './ui/Picture'
import { Caption, Reveal, SectionLabel, SpeechBubble, SpeedLines, Starburst } from './ui/graphics'

/*
 * Experience — FLOZAD, told as a comic page: panels on newsprint with gutters (a few
 * tilted, one pair split by a slanted gutter), narration captions, speech bubbles and
 * a four-panel bug-fix case file. The page itself is the section's comic device.
 * All copy and facts live in content.js (experience). Photo slots render only
 * when their image exists and isn't waiting on consent (images.json).
 */

const photoFor = (slot) => {
  const p = experience.photos[slot]
  return p && manifest[p.name] && !manifest[p.name].needsConsent ? p : null
}

/** A comic panel: 3px ink frame, pops in with a small overshoot. */
function Panel({ className = '', bg = 'bg-cream', delay, children, ...rest }) {
  return (
    <Reveal variant="pop" delay={delay} className={`relative overflow-hidden border-[3px] border-ink ${bg} ${className}`} {...rest}>
      {children}
    </Reveal>
  )
}

/**
 * A panel with one slanted side from md up, cut with clip-path. The ink frame is an
 * outer box showing around a clipped inner box, so the 3px rule follows the slant.
 * Used as a pair (right + left) with the left one pulled under the gutter, so the
 * slanted gutter stays the same width all the way down.
 */
const SLANT = {
  right: 'md:[clip-path:polygon(0_0,100%_0,calc(100%_-_3rem)_100%,0_100%)]',
  left: 'md:[clip-path:polygon(3rem_0,100%_0,100%_100%,0_100%)]',
}
function SlantPanel({ side, className = '', innerClassName = '', bg = 'bg-cream', delay, children }) {
  return (
    <Reveal variant="pop" delay={delay} className={`relative bg-ink p-[3px] ${SLANT[side]} ${className}`}>
      <div className={`relative h-full overflow-hidden ${bg} ${SLANT[side]} ${innerClassName}`}>{children}</div>
    </Reveal>
  )
}

/** A photo printed into a panel: a little more ink, with a fine dot screen over it. */
function PanelPhoto({ slot, sizes, className = '' }) {
  const p = photoFor(slot)
  if (!p) return null
  return (
    <>
      <Picture
        name={p.name}
        alt={p.alt}
        sizes={sizes}
        className={`print-photo absolute inset-0 block h-full w-full object-cover ${className}`}
        style={p.position ? { objectPosition: p.position } : undefined}
      />
      <span className="print-screen pointer-events-none absolute inset-0" aria-hidden="true" />
    </>
  )
}

function Chips({ items, label, className = '' }) {
  if (!items?.length) return null
  return (
    <ul className={`flex flex-wrap gap-2 ${className}`} aria-label={label}>
      {items.map((t) => (
        <li key={t} className="border-2 border-ink bg-mustard px-2.5 py-1 font-mono text-xs font-bold tracking-wider uppercase">
          {t}
        </li>
      ))}
    </ul>
  )
}

function StoryHeader({ story }) {
  return (
    <div id={story.id} className="col-span-full mt-12 flex flex-wrap items-end justify-between gap-x-8 gap-y-2 border-b-[3px] border-ink pb-3">
      <div>
        <p className="font-mono text-xs font-bold tracking-[0.25em] text-red-ink uppercase">Part {story.part}</p>
        <h3 className="mt-1 font-display text-[clamp(2.6rem,7vw,4.6rem)] leading-[0.88] uppercase">{story.name}</h3>
      </div>
      <p className="max-w-md font-serif text-lg leading-snug italic sm:text-xl lg:text-right">{story.kicker}</p>
    </div>
  )
}

export default function Experience() {
  const x = experience
  const s = x.samaone
  const l = x.leannies
  const cf = l.caseFile
  const result = cf.resolved === true ? cf.result.fixed : cf.result.open
  const resultSlot = cf.resolved === true ? 'resultFixed' : 'result'

  const opener = photoFor('opener')
  const desk = photoFor('desk')
  const lunch = photoFor('lunch')
  const storefront = photoFor('storefront')
  const crew = photoFor('crew')

  return (
    <section id="experience" className="cv-auto paper-grain relative overflow-hidden bg-paper py-24 md:py-32" aria-labelledby="experience-title">
      <div className="relative z-[2] mx-auto max-w-7xl px-5 md:px-8">
        <SectionLabel no="04" className="text-red-ink">Experience</SectionLabel>

        {/* Cover line */}
        <Reveal className="mt-8 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="w-fit border-[3px] border-ink bg-red-ink px-3 py-1 font-mono text-xs font-bold tracking-[0.25em] text-cream uppercase">
              Special issue: {x.company}
            </p>
            <div className="relative mt-4">
              <SpeedLines className="pointer-events-none absolute top-[4%] bottom-[4%] -left-[45vw] w-[calc(45vw+95%)] text-ink/15" />
              <h2 id="experience-title" className="relative font-display text-[clamp(3.2rem,11vw,8rem)] leading-[0.86] uppercase">
                Full-stack at {x.company}.
              </h2>
            </div>
          </div>
          <p className="max-w-sm text-lg leading-relaxed text-ink-soft md:text-right">
            {experience.intro}
          </p>
        </Reveal>

        {/* ── The comic page ── */}
        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-12 md:gap-5">
          {/* Opener */}
          <Panel bg={opener ? 'bg-ink' : 'bg-cobalt'} className={`-rotate-1 md:col-span-5 md:-rotate-[1.5deg] ${opener ? 'aspect-[4/5]' : 'min-h-[300px]'}`}>
            {opener ? (
              <PanelPhoto slot="opener" sizes="(min-width: 768px) 40vw, 92vw" />
            ) : (
              <div className="benday-lg absolute inset-0 text-cobalt-deep" aria-hidden="true" />
            )}
            <Caption className="absolute top-3 left-3 max-w-[85%]">{x.opener.caption}</Caption>
            <SpeechBubble tail="right" className="absolute right-4 bottom-10 max-w-[75%]">
              {x.opener.bubble}
            </SpeechBubble>
          </Panel>

          {/* The role */}
          <Panel delay={0.08} className="shade flex flex-col justify-between gap-8 p-6 sm:p-8 md:col-span-7">
            <div>
              <p className="font-mono text-xs font-bold tracking-[0.25em] text-red-ink uppercase">The role</p>
              <p className="mt-2 font-display text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.92] uppercase">{x.role}</p>
              <p className="mt-1 font-serif text-2xl italic">at {x.company}</p>
              <dl className="mt-6 grid gap-x-8 gap-y-3 border-y-2 border-ink py-4 sm:grid-cols-2">
                <div>
                  <dt className="font-mono text-[0.68rem] font-bold tracking-widest text-ink-soft uppercase">Since</dt>
                  <dd className="font-medium">{x.dates}</dd>
                </div>
                <div>
                  <dt className="font-mono text-[0.68rem] font-bold tracking-widest text-ink-soft uppercase">Setup</dt>
                  <dd className="font-medium">{x.setup}</dd>
                </div>
              </dl>
            </div>
            <nav aria-label="In this issue">
              <p className="font-mono text-xs font-bold tracking-[0.25em] uppercase">In this issue</p>
              <ul className="mt-2 divide-y-2 divide-dashed divide-ink/25">
                {[s, l].map((story) => (
                  <li key={story.id}>
                    <a href={`#${story.id}`} className="group flex items-baseline gap-3 py-2.5 hover:text-red-ink">
                      <span className="font-mono text-xs font-bold text-red-ink">Pt. {story.part}</span>
                      <span className="font-display text-2xl tracking-wide uppercase">{story.name}</span>
                      <ArrowDown className="ml-auto h-4 w-4 shrink-0 transition-transform group-hover:translate-y-0.5" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </Panel>

          {/* ───────── Part 1: SamaOne ───────── */}
          <StoryHeader story={s} />

          <Panel className="shade p-6 sm:p-7 md:col-span-5">
            <Caption>The brief</Caption>
            <p className="mt-4 leading-relaxed">{s.brief}</p>
            <table className="mt-5 w-full border-collapse text-left text-sm">
              <caption className="sr-only">SamaOne products and who works on each</caption>
              <thead>
                <tr className="border-b-[3px] border-ink font-mono text-[0.68rem] tracking-widest uppercase">
                  <th scope="col" className="py-2 pr-3 font-bold">Product</th>
                  <th scope="col" className="py-2 pr-3 font-bold">Platform</th>
                  <th scope="col" className="py-2 font-bold">Who’s on it</th>
                </tr>
              </thead>
              <tbody>
                {s.products.map((p) => (
                  <tr key={p.name} className="border-b-2 border-dashed border-ink/25 last:border-0">
                    <th scope="row" className="py-2.5 pr-3 font-display text-base font-normal tracking-wide uppercase">{p.name}</th>
                    <td className="py-2.5 pr-3 text-ink-soft">{p.platform}</td>
                    <td className={`py-2.5 font-semibold ${p.who === 'Me' ? 'text-red-ink' : ''}`}>{p.who}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-4 text-sm leading-relaxed text-ink-soft">{s.registration}</p>
          </Panel>

          {/* With the lunch photo, desk + lunch form their own row; without it, My part runs down beside the desk */}
          <Panel delay={0.08} className={`shade flex flex-col md:col-span-7 ${lunch ? '' : 'md:row-span-2'}`}>
            <div className="border-b-[3px] border-ink bg-ink px-6 py-5 text-cream sm:px-7">
              <Caption tone="cream">My part</Caption>
              <p className="mt-3 font-display text-[clamp(1.9rem,4vw,2.8rem)] leading-[0.95] uppercase">{s.build}</p>
            </div>
            <div className="flex flex-1 flex-col p-6 sm:p-7">
              <p className="leading-relaxed">{s.design}</p>
              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                {s.financeFlows.map((f) => (
                  <div key={f.side}>
                    <p className="font-mono text-xs font-bold tracking-[0.2em] text-red-ink uppercase">Finance flows · {f.side}</p>
                    <ul className="mt-2 space-y-1.5 text-[0.95rem] leading-snug">
                      {f.items.map((it) => (
                        <li key={it} className="flex gap-2.5">
                          <span className="mt-[0.45em] h-2 w-2 shrink-0 bg-ink" aria-hidden="true" />
                          {it}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <Chips items={s.tech} label="SamaOne tools" className="mt-auto pt-6" />
            </div>
          </Panel>

          {desk && (
            <Panel className="aspect-[4/3] rotate-1 md:col-span-5 md:aspect-auto md:min-h-[320px]">
              <PanelPhoto slot="desk" sizes="(min-width: 1280px) 500px, (min-width: 768px) 40vw, 92vw" />
              <Caption className="absolute top-3 left-3">{s.deskCaption}</Caption>
            </Panel>
          )}
          {lunch && (
            <Panel delay={0.08} className="aspect-[4/3] md:col-span-7 md:aspect-auto md:min-h-[320px]">
              <PanelPhoto slot="lunch" sizes="(min-width: 1280px) 700px, (min-width: 768px) 58vw, 92vw" />
              <Caption className="absolute top-3 left-3">{s.lunchCaption}</Caption>
            </Panel>
          )}

          {/* ───────── Part 2: Leannie's POS ───────── */}
          <StoryHeader story={l} />

          {storefront ? (
            <>
              <SlantPanel side="right" className="aspect-[4/3] md:col-span-7 md:aspect-auto md:min-h-[380px]">
                <PanelPhoto slot="storefront" sizes="(min-width: 768px) 60vw, 92vw" />
                <Caption className="absolute top-3 left-3">{l.establishing}</Caption>
              </SlantPanel>
              <SlantPanel side="left" delay={0.08} className="md:col-span-5 md:-ml-12" innerClassName="flex flex-col justify-center gap-5 p-6 sm:p-8 md:pl-16">
                <p className="font-display text-[clamp(1.7rem,3.4vw,2.5rem)] leading-[1] uppercase">{l.role}</p>
                <Chips items={l.tech} label="Leannie’s POS stack" />
              </SlantPanel>
            </>
          ) : (
            <Panel delay={0.08} className="flex flex-col justify-center gap-5 p-6 sm:p-8 md:col-span-12">
              <Caption>{l.establishing}</Caption>
              <p className="font-display text-[clamp(1.7rem,3.4vw,2.5rem)] leading-[1] uppercase">{l.role}</p>
              <Chips items={l.tech} label="Leannie’s POS stack" />
            </Panel>
          )}
        </div>

        {/* ── Case file: a four-panel strip ── */}
        <div className="mt-12">
          <div className="flex flex-wrap items-center justify-between gap-3 border-[3px] border-ink bg-ink px-4 py-2 font-mono text-xs font-bold tracking-[0.25em] text-cream uppercase">
            <span>Case file · {l.name}</span>
            {cf.resolved != null && <span className="text-mustard">Status: {cf.resolved ? 'closed' : 'open'}</span>}
          </div>
          <h4 className="mt-5 font-display text-[clamp(1.9rem,4.5vw,3.2rem)] leading-[0.95] uppercase">{cf.title}</h4>

          <ol className="mt-8 grid gap-4 md:grid-cols-2 md:gap-5 lg:grid-cols-4">
            {/* 1 · Problem */}
            <Panel as="li" className="flex -rotate-1 flex-col">
              {photoFor('problem') && (
                <div className="relative aspect-[4/3] border-b-[3px] border-ink">
                  <PanelPhoto slot="problem" sizes="(min-width: 1024px) 23vw, (min-width: 768px) 45vw, 92vw" />
                </div>
              )}
              <div className="flex flex-1 flex-col gap-4 p-5">
                <Caption tone="ink" className="text-base">1 · The problem</Caption>
                <SpeechBubble tail="left" size="text-lg">{cf.problem.bubble}</SpeechBubble>
                <p className="mt-4 text-[0.95rem] leading-relaxed text-ink-soft">{cf.problem.text}</p>
              </div>
            </Panel>

            {/* 2 · Investigation */}
            <Panel as="li" delay={0.08} className={`flex flex-col ${photoFor('investigation') ? '' : 'shade'}`}>
              {photoFor('investigation') && (
                <div className="relative aspect-[4/3] border-b-[3px] border-ink">
                  <PanelPhoto slot="investigation" sizes="(min-width: 1024px) 23vw, (min-width: 768px) 45vw, 92vw" />
                </div>
              )}
              <div className="flex flex-1 flex-col gap-4 p-5">
                <Caption tone="ink" className="text-base">2 · Investigation</Caption>
                <SpeechBubble tail="right" size="text-lg">{cf.investigation.bubble}</SpeechBubble>
                <p className="mt-4 text-[0.95rem] leading-relaxed text-ink-soft">{cf.investigation.text}</p>
              </div>
            </Panel>

            {/* 3 · The fix / what I worked on */}
            <Panel as="li" delay={0.16} className="shade flex flex-col gap-4 p-5">
              <Caption tone="ink" className="text-base">3 · {cf.resolved ? 'The fix' : 'What I worked on'}</Caption>
              <Caption>{cf.work.caption}</Caption>
              <ul className="space-y-3 text-[0.95rem] leading-relaxed">
                {cf.work.items.map((it) => (
                  <li key={it} className="flex gap-2.5">
                    <span className="mt-[0.5em] h-2 w-2 shrink-0 bg-red" aria-hidden="true" />
                    {it}
                  </li>
                ))}
              </ul>
            </Panel>

            {/* 4 · Result (only says "fixed" once content.js says resolved: true) */}
            <Panel as="li" delay={0.24} className="flex rotate-1 flex-col">
              {/* the section's one sound effect — only once the fix is confirmed */}
              {cf.resolved === true && (
                <div className="absolute top-2 right-2 z-[3] rotate-[10deg]" aria-hidden="true">
                  <Starburst points={14} fill="var(--color-mustard)" className="wobble-hover h-28 w-28">
                    <span className="block font-comic text-xl leading-none">Bug</span>
                    <span className="block font-comic text-xl leading-none">squashed!</span>
                  </Starburst>
                </div>
              )}
              {photoFor(resultSlot) && (
                <div className="relative aspect-[4/3] border-b-[3px] border-ink">
                  <PanelPhoto slot={resultSlot} sizes="(min-width: 1024px) 23vw, (min-width: 768px) 45vw, 92vw" />
                </div>
              )}
              <div className="flex flex-1 flex-col gap-4 p-5">
                <Caption tone="ink" className="text-base">4 · The result</Caption>
                <Caption>{result.caption}</Caption>
                {result.bubble && <SpeechBubble tail="left" size="text-lg">{result.bubble}</SpeechBubble>}
                <p className={`text-[0.95rem] leading-relaxed text-ink-soft ${result.bubble ? 'mt-4' : ''}`}>{result.text}</p>
              </div>
            </Panel>
          </ol>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <p className="shrink-0 font-mono text-xs font-bold tracking-[0.2em] uppercase">What it took</p>
            <Chips items={cf.skills} label="Skills shown in this case" />
          </div>
        </div>

        {crew && (
          <Panel className="mt-12 aspect-[4/3] sm:aspect-[16/9]">
            <PanelPhoto slot="crew" sizes="(min-width: 1280px) 1216px, 94vw" />
            <Caption className="absolute top-3 left-3">{experience.crewCaption}</Caption>
          </Panel>
        )}
      </div>
    </section>
  )
}

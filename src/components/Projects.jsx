import { m } from 'motion/react'
import { ArrowRight, ExternalLink, Github } from 'lucide-react'
import { projects } from '../data/content'
import { Reveal, SectionLabel, Sparkle, Starburst } from './ui/graphics'

function ProjectLinks({ p, tone = 'cream' }) {
  const links = [
    p.live && { href: p.live, label: 'Live demo', Icon: ExternalLink },
    p.github && { href: p.github, label: 'Source code', Icon: Github },
  ].filter(Boolean)
  if (!links.length) return null
  return (
    <div className="mt-6 flex flex-wrap gap-3">
      {links.map(({ href, label, Icon }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noreferrer"
          className={`inline-flex items-center gap-2 border-[3px] border-ink px-4 py-2 font-mono text-xs font-bold tracking-wider uppercase shadow-print-sm transition-transform hover:-translate-y-0.5 ${
            tone === 'cream' ? 'bg-cream' : 'bg-mustard'
          }`}
        >
          <Icon className="h-4 w-4" aria-hidden="true" /> {label}
        </a>
      ))}
    </div>
  )
}

/* ─────────── Illustrated placeholder for TaskFlow (swap for a screenshot) ─────────── */
function TaskflowMock() {
  const rows = [
    { w: '72%', done: true, c: 'bg-mustard' },
    { w: '58%', done: false, c: 'bg-red' },
    { w: '80%', done: false, c: 'bg-cobalt' },
    { w: '46%', done: true, c: 'bg-orange' },
  ]
  return (
    <div className="flex h-full min-h-[260px] bg-cream">
      <div className="hidden w-[22%] flex-col gap-2 border-r-[3px] border-ink bg-ink p-3 xs:flex">
        <div className="mb-2 h-3 w-3/4 bg-mustard" />
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className={`h-2 ${i === 1 ? 'w-full bg-cream' : 'w-2/3 bg-cream/40'}`} />
        ))}
      </div>
      <div className="flex flex-1 flex-col gap-3 p-3 sm:p-4">
        <div className="grid grid-cols-3 gap-2">
          {['bg-red', 'bg-mustard', 'bg-cobalt'].map((c) => (
            <div key={c} className="border-2 border-ink p-2">
              <div className={`h-2 w-1/2 ${c}`} />
              <div className="mt-2 h-5 w-2/3 bg-ink" />
            </div>
          ))}
        </div>
        <div className="border-2 border-ink p-2">
          <div className="h-2 w-1/3 bg-ink/70" />
          <div className="mt-2 h-3 w-full border-2 border-ink">
            <m.div className="h-full bg-red" initial={{ width: '8%' }} whileInView={{ width: '64%' }} viewport={{ once: true }} transition={{ duration: 1.4, ease: 'easeOut', delay: 0.3 }} />
          </div>
        </div>
        <ul className="flex flex-col gap-2">
          {rows.map((r, i) => (
            <li key={i} className="flex items-center gap-2 border-2 border-ink px-2 py-1.5">
              <span className={`grid h-4 w-4 shrink-0 place-items-center border-2 border-ink ${r.done ? 'bg-ink' : ''}`}>
                {r.done && <span className="h-1.5 w-1.5 bg-cream" />}
              </span>
              <span className={`h-2 ${r.done ? 'bg-ink/30' : 'bg-ink/80'}`} style={{ width: r.w }} />
              <span className={`ml-auto h-3 w-8 shrink-0 ${r.c}`} />
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

function TaskFlow() {
  const p = projects.taskflow
  return (
    <article className="relative" aria-labelledby="taskflow-title">
      <Reveal className="relative overflow-hidden border-[3px] border-ink bg-cobalt shadow-print-lg">
        <div className="benday absolute inset-0 text-cobalt-deep" aria-hidden="true" />
        <div className="relative grid lg:grid-cols-12">
          {/* Visual panel */}
          <div className="relative flex flex-col border-b-[3px] border-ink p-5 sm:p-8 lg:col-span-7 lg:border-r-[3px] lg:border-b-0 lg:p-10">
            <div className="mb-5 flex items-center justify-between font-mono text-xs font-bold tracking-[0.2em] text-cream uppercase">
              <span>Issue #{p.issue}</span>
              <span>{p.date}</span>
            </div>
            <m.div
              whileHover={{ rotate: -1.2, scale: 1.015 }}
              transition={{ type: 'spring', stiffness: 260, damping: 18 }}
              className="relative my-auto border-[3px] border-ink bg-cream shadow-[8px_8px_0_0_var(--color-ink)] lg:mb-14"
            >
              <div className="flex items-center gap-1.5 border-b-[3px] border-ink bg-mustard px-3 py-2">
                {['bg-red', 'bg-cream', 'bg-cobalt'].map((c) => (
                  <span key={c} className={`h-3 w-3 rounded-full border-2 border-ink ${c}`} />
                ))}
                <span className="ml-3 font-mono text-[0.7rem] font-bold tracking-wider">taskflow / dashboard</span>
              </div>
              {p.screenshot ? (
                <img src={p.screenshot} alt="TaskFlow dashboard screenshot" loading="lazy" className="block w-full" />
              ) : (
                <>
                  <TaskflowMock />
                  <p className="border-t-[3px] border-ink bg-paper px-3 py-1.5 font-mono text-[0.65rem] tracking-wider text-ink-soft uppercase">
                    Illustrative layout · screenshot coming soon
                  </p>
                </>
              )}
            </m.div>

            <Starburst aria-hidden="true" points={14} fill="var(--color-mustard)" className="absolute -bottom-10 -left-3 z-[2] h-28 w-28 -rotate-12 sm:h-32 sm:w-32 lg:-bottom-12">
              <span className="block font-comic text-2xl leading-none tracking-wide sm:text-3xl">Full</span>
              <span className="block font-comic text-2xl leading-none tracking-wide sm:text-3xl">Stack!</span>
            </Starburst>
          </div>

          {/* Caption panel */}
          <div className="relative bg-cream p-6 pt-14 sm:p-8 sm:pt-14 lg:col-span-5 lg:p-10">
            <p className="font-mono text-xs font-bold tracking-[0.2em] text-cobalt uppercase">{p.kicker}</p>
            <h3 id="taskflow-title" className="mt-2 font-display text-[clamp(3.4rem,9vw,5.5rem)] leading-[0.85] uppercase text-offset-cobalt">
              {p.name}
            </h3>
            <dl className="mt-5 flex flex-wrap gap-x-8 gap-y-2 border-y-2 border-ink py-3">
              <div>
                <dt className="font-mono text-[0.68rem] tracking-widest text-ink-soft uppercase">Role</dt>
                <dd className="font-display text-lg tracking-wide uppercase">{p.role}</dd>
              </div>
              <div>
                <dt className="font-mono text-[0.68rem] tracking-widest text-ink-soft uppercase">Date</dt>
                <dd className="font-display text-lg tracking-wide uppercase">{p.date}</dd>
              </div>
            </dl>
            <p className="mt-5 leading-relaxed text-ink-soft">{p.description}</p>

            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {p.features.map((f, i) => (
                <li key={f.title} className="relative border-2 border-ink bg-cream p-3 pl-10">
                  <span className="absolute top-2.5 left-2.5 grid h-5 w-5 place-items-center rounded-full bg-ink font-mono text-[0.65rem] font-bold text-cream">{i + 1}</span>
                  <p className="font-display text-base tracking-wide uppercase">{f.title}</p>
                  <p className="mt-0.5 text-sm leading-snug text-ink-soft">{f.body}</p>
                </li>
              ))}
            </ul>

            <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies">
              {p.tech.map((t) => (
                <li key={t} className="border-2 border-ink bg-mustard px-2.5 py-1 font-mono text-xs font-bold tracking-wider uppercase">
                  {t}
                </li>
              ))}
            </ul>
            <ProjectLinks p={p} />
          </div>
        </div>
      </Reveal>
    </article>
  )
}

/* ─────────── GuidED — presented as a case file, because the work was documentation ─────────── */
function GuidED() {
  const p = projects.guided
  return (
    <article className="relative" aria-labelledby="guided-title">
      <Reveal className="relative">
        {/* folder tab */}
        <div className="relative z-[1] ml-4 inline-flex items-center gap-3 border-[3px] border-b-0 border-ink bg-paper px-5 py-2 font-mono text-xs font-bold tracking-[0.2em] uppercase sm:ml-10">
          Case file #{p.issue} <Sparkle className="h-3 w-3 text-red" /> Capstone
        </div>
        <div className="relative -mt-[3px] border-[3px] border-ink bg-paper shadow-print-lg">
          <div className="stripes absolute inset-y-0 right-0 hidden w-10 border-l-[3px] border-ink text-ink/15 lg:block" aria-hidden="true" />
          <div className="grid gap-10 p-6 sm:p-10 lg:grid-cols-12 lg:pr-20">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs font-bold tracking-[0.2em] text-ink-soft uppercase">{p.date}</p>
              <h3 id="guided-title" className="mt-2 font-display text-[clamp(3.6rem,11vw,7rem)] leading-[0.85] uppercase">
                Guid<span className="text-red">ED</span>
              </h3>
              <p className="mt-3 max-w-xl font-serif text-xl leading-snug italic sm:text-2xl">{p.kicker}</p>
              <p className="mt-5 max-w-xl leading-relaxed text-ink-soft">{p.description}</p>

              <div className="mt-6">
                <p className="font-mono text-[0.68rem] tracking-widest text-ink-soft uppercase">System stack · team project</p>
                <ul className="mt-2 flex flex-wrap gap-x-1 gap-y-2" aria-label="Technologies">
                  {p.tech.map((t, i) => (
                    <li key={t} className="font-mono text-sm font-bold">
                      {t}
                      {i < p.tech.length - 1 && <span className="px-1.5 text-red-ink" aria-hidden="true">/</span>}
                    </li>
                  ))}
                </ul>
              </div>
              <ProjectLinks p={p} tone="mustard" />
            </div>

            {/* role stamp + document stack */}
            <div className="relative flex flex-col items-center justify-center gap-8 lg:col-span-5">
              <m.div
                initial={{ scale: 2.2, opacity: 0, rotate: -24 }}
                whileInView={{ scale: 1, opacity: 1, rotate: -8 }}
                viewport={{ once: true, margin: '-15%' }}
                transition={{ type: 'spring', stiffness: 300, damping: 18 }}
                className="z-[2] border-4 border-red-ink px-4 py-2 text-center text-red-ink mix-blend-multiply"
                style={{ outline: '2px solid var(--color-red-ink)', outlineOffset: '3px' }}
              >
                <p className="font-mono text-[0.65rem] font-bold tracking-[0.3em] uppercase">My role</p>
                <p className="font-display text-2xl leading-tight tracking-wide uppercase sm:text-3xl">Documenter</p>
                <p className="font-display text-2xl leading-tight tracking-wide uppercase sm:text-3xl">System Analyst</p>
              </m.div>

              {p.screenshot ? (
                <img src={p.screenshot} alt="GuidED system screenshot" loading="lazy" className="w-full border-[3px] border-ink shadow-print" />
              ) : (
                <div className="relative h-52 w-full max-w-sm" aria-hidden="true">
                  {['Test cases', 'Functional spec', 'Requirements'].map((label, i) => (
                    <div
                      key={label}
                      className="absolute inset-x-6 top-0 border-[3px] border-ink bg-cream p-4 shadow-print-sm"
                      style={{ transform: `translate(${(i - 1) * 14}px, ${i * 18}px) rotate(${(i - 1) * 4}deg)`, zIndex: i }}
                    >
                      <p className="font-mono text-[0.7rem] font-bold tracking-widest uppercase">{label}.doc</p>
                      {[90, 76, 84, 60].map((w, j) => (
                        <div key={j} className="mt-2 h-1.5 bg-ink/25" style={{ width: `${w}%` }} />
                      ))}
                      {i === 2 && (
                        <div className="mt-3 flex gap-1.5">
                          {['bg-cobalt', 'bg-cobalt', 'bg-red'].map((c, k) => (
                            <span key={k} className={`h-3 w-3 border-2 border-ink ${c}`} />
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* process strip */}
          <div className="border-t-[3px] border-ink bg-cream p-6 sm:p-10 lg:pr-20">
            <h4 className="font-display text-2xl tracking-wide uppercase">What I was responsible for</h4>
            <ol className="mt-6 grid gap-6 md:grid-cols-5 md:gap-3">
              {p.responsibilities.map((r, i) => (
                <m.li
                  key={r.step}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-10%' }}
                  transition={{ delay: i * 0.09, duration: 0.5 }}
                  className="relative flex gap-4 md:flex-col md:gap-3"
                >
                  <div className="flex items-center md:w-full">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border-[3px] border-ink bg-mustard font-display text-lg">{i + 1}</span>
                    {i < p.responsibilities.length - 1 && (
                      <span className="hidden flex-1 items-center md:flex" aria-hidden="true">
                        <span className="h-[3px] flex-1 bg-ink" />
                        <ArrowRight className="-ml-1.5 h-4 w-4" />
                      </span>
                    )}
                  </div>
                  <div>
                    <p className="font-display text-lg tracking-wide uppercase">{r.step}</p>
                    <p className="mt-1 text-sm leading-snug text-ink-soft">{r.body}</p>
                  </div>
                </m.li>
              ))}
            </ol>
          </div>
        </div>
      </Reveal>
    </article>
  )
}

export default function Projects() {
  return (
    <section id="work" className="cv-auto paper-grain relative overflow-hidden bg-cream py-24 md:py-32" aria-labelledby="work-title">
      <div className="relative z-[2] mx-auto max-w-7xl px-5 md:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <SectionLabel no="04" className="text-cobalt">Selected work</SectionLabel>
            <Reveal>
              <h2 id="work-title" className="mt-8 font-display text-[clamp(3rem,10vw,7.5rem)] leading-[0.86] uppercase">
                Things I’ve <span className="relative inline-block text-cream [-webkit-text-stroke:3px_var(--color-ink)] [paint-order:stroke_fill] [text-shadow:0.05em_0.05em_0_var(--color-red)]">built.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <p className="max-w-sm text-lg leading-relaxed text-ink-soft md:text-right">
              One I built end-to-end, one where I made sure the build matched the plan. Both taught me something different.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 flex flex-col gap-24 md:mt-20 md:gap-32">
          <TaskFlow />
          <GuidED />
        </div>
      </div>
    </section>
  )
}

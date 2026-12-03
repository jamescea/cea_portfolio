import { ArrowRight, GraduationCap, MapPin, Users } from 'lucide-react'
import { education, leadership, timeline } from '../data/content'
import Picture from './ui/Picture'
import { GroovyFlower, Reveal, SectionLabel, Sparkle, Starburst, Tape } from './ui/graphics'

export default function Journey() {
  return (
    <section id="journey" className="cv-auto paper-grain relative overflow-hidden bg-paper pt-10 pb-24 md:pb-32" aria-labelledby="journey-title">
      <div className="relative z-[2] mx-auto max-w-7xl px-5 md:px-8">
        <SectionLabel no="05" className="text-red-ink">Education &amp; leadership</SectionLabel>

        {/* Newspaper masthead */}
        <Reveal className="mt-8 border-y-[3px] border-ink py-4 text-center">
          <p className="flex items-center justify-center gap-3 font-mono text-[0.68rem] font-bold tracking-[0.25em] uppercase">
            <span className="hidden sm:inline">Est. 2023</span>
            <Sparkle className="hidden h-2.5 w-2.5 sm:block" />
            <span>The journey so far</span>
            <Sparkle className="hidden h-2.5 w-2.5 sm:block" />
            <span className="hidden sm:inline">Metro Manila edition</span>
          </p>
          <h2 id="journey-title" className="mt-2 text-balance font-display text-[clamp(2.6rem,9vw,6.5rem)] leading-[0.9] uppercase">
            Learning, leading <span className="font-serif text-[0.8em] normal-case italic">&amp;</span> showing up.
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-0">
          {/* ── Education column ── */}
          <div className="lg:col-span-7 lg:border-r-[3px] lg:border-ink lg:pr-10">
            <Reveal>
              <figure className="relative border-[3px] border-ink">
                <Picture name="nu-moa-campus" sizes="(min-width: 1024px) 680px, 92vw" alt="National University – Mall of Asia campus building" className="block aspect-[5/2] w-full object-cover" />
                <div className="benday-sm pointer-events-none absolute inset-0 text-cobalt/25 mix-blend-multiply" aria-hidden="true" />
                <figcaption className="absolute bottom-0 left-0 border-t-[3px] border-r-[3px] border-ink bg-cream px-3 py-1 font-mono text-[0.68rem] font-bold tracking-widest uppercase">
                  NU MOA, Pasay
                </figcaption>
              </figure>
            </Reveal>
            <Reveal delay={0.05} className="mt-6">
              <p className="flex items-center gap-2 font-mono text-xs font-bold tracking-[0.2em] text-cobalt uppercase">
                <GraduationCap className="h-4 w-4" aria-hidden="true" /> Education · {education.years}
              </p>
              <h3 className="mt-2 font-display text-[clamp(2rem,5vw,3.4rem)] leading-[0.95] uppercase">{education.school}</h3>
              <p className="mt-3 font-serif text-xl italic sm:text-2xl">{education.degree}</p>
              <p className="mt-1 text-lg text-ink-soft">
                Specialization: <strong className="font-semibold text-ink">{education.specialization}</strong>
              </p>
            </Reveal>

            {/* Recognition */}
            <Reveal delay={0.1} className="mt-10 flex flex-col items-start gap-6 border-[3px] border-ink bg-cream p-6 shadow-print sm:flex-row sm:items-center">
              <Starburst points={20} fill="var(--color-mustard)" inner={0.8} className="h-32 w-32 shrink-0 rotate-[-8deg]" aria-hidden="true">
                <span className="block font-comic text-xl leading-none tracking-wide">Dean's</span>
                <span className="block font-comic text-xl leading-none tracking-wide">Lister</span>
              </Starburst>
              <div>
                <p className="font-mono text-xs font-bold tracking-[0.2em] text-red-ink uppercase">Academic recognition</p>
                <p className="mt-1 font-display text-3xl uppercase">Dean’s Lister</p>
                <p className="mt-1 text-ink-soft">Recognized across multiple academic terms at NU – Mall of Asia.</p>
              </div>
            </Reveal>

            {/* Classified ad — the newspaper's call to action */}
            <Reveal delay={0.1} className="relative mt-10">
              <div className="border-[3px] border-double border-ink p-1.5">
                <div className="border-2 border-ink px-6 py-5">
                  <p className="flex items-center justify-between font-mono text-[0.68rem] font-bold tracking-[0.25em] uppercase">
                    <span>Classifieds</span>
                    <span className="text-ink-soft">Col. 07</span>
                  </p>
                  <p className="mt-2 font-display text-4xl leading-none uppercase">Wanted: an IT internship.</p>
                  <p className="mt-3 max-w-lg leading-relaxed text-ink-soft">
                    Fourth-year BSIT student, Mobile &amp; Web Applications track, seeks hands-on experience on a real team. Brings React, Node.js,
                    Express and MongoDB — plus a habit of writing down the requirements and testing against them.
                  </p>
                  <a href="#contact" className="group mt-4 inline-flex items-center gap-2 font-mono text-sm font-bold tracking-wider text-red-ink uppercase underline decoration-2 underline-offset-4">
                    Inquire within <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </a>
                </div>
              </div>
              <GroovyFlower petal="var(--color-cream)" center="var(--color-cobalt)" className="absolute -top-8 -left-6 w-16 -rotate-12 sm:w-20" />
            </Reveal>
          </div>

          {/* ── Leadership column ── */}
          <div className="lg:col-span-5 lg:pl-10">
            <Reveal className="relative">
              <figure className="relative rotate-[1.5deg] border-[3px] border-ink bg-cream p-2.5 shadow-print">
                <Tape className="-top-3 left-6 -rotate-6" />
                <Picture name="stage-host" sizes="(min-width: 1024px) 460px, 88vw" alt="James hosting a student event on stage, holding a microphone and script" className="block aspect-[4/5] w-full object-cover object-top" />
                <figcaption className="mt-2 text-right font-mono text-[0.7rem] tracking-wider text-ink-soft uppercase">On stage at a JPCS chapter event</figcaption>
              </figure>
              <figure className="absolute -bottom-10 -left-4 w-[42%] -rotate-[5deg] border-[3px] border-ink bg-cream p-1.5 shadow-print-sm sm:-left-10">
                <Picture name="event-suit" sizes="(min-width: 1024px) 200px, 40vw" alt="James in a navy suit at a student event, giving a peace sign" className="block aspect-square w-full object-cover object-top" />
              </figure>
            </Reveal>

            <Reveal delay={0.05} className="mt-20">
              <p className="flex items-center gap-2 font-mono text-xs font-bold tracking-[0.2em] text-red-ink uppercase">
                <Users className="h-4 w-4" aria-hidden="true" /> Leadership · {leadership.years}
              </p>
              <h3 className="mt-2 font-display text-[clamp(1.8rem,4vw,2.6rem)] leading-[0.95] uppercase">{leadership.role}</h3>
              <p className="mt-2 font-serif text-xl italic">{leadership.org}</p>
              <p className="mt-1 flex items-center gap-1.5 text-sm text-ink-soft">
                <MapPin className="h-4 w-4" aria-hidden="true" /> {leadership.place}
              </p>
              <ul className="mt-5 space-y-3">
                {leadership.points.map((pt) => (
                  <li key={pt} className="flex gap-3 leading-relaxed">
                    <Sparkle className="mt-1.5 h-3.5 w-3.5 shrink-0 text-red" />
                    {pt}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>

        {/* ── Timeline ── */}
        <div className="mt-20 md:mt-24">
          <Reveal>
            <h3 className="font-display text-3xl tracking-wide uppercase">Timeline</h3>
          </Reveal>
          <ol className="relative mt-8 grid gap-0 md:grid-cols-5">
            <span className="absolute top-0 bottom-0 left-[19px] w-[3px] bg-ink md:top-[19px] md:right-0 md:bottom-auto md:left-0 md:h-[3px] md:w-auto" aria-hidden="true" />
            {timeline.map((t, i) => (
              <Reveal as="li" key={t.title} delay={i * 0.08} className="relative flex gap-5 pb-8 md:flex-col md:gap-4 md:pr-4 md:pb-0">
                <span
                  className={`relative z-[1] grid h-10 w-10 shrink-0 place-items-center rounded-full border-[3px] border-ink ${
                    i === timeline.length - 1 ? 'border-dashed bg-cream' : ['bg-red', 'bg-mustard', 'bg-cobalt', 'bg-orange'][i % 4]
                  }`}
                  aria-hidden="true"
                >
                  <span className="h-2.5 w-2.5 rounded-full bg-ink" />
                </span>
                <div>
                  <p className="font-display text-3xl leading-none">{t.year}</p>
                  <p className="mt-1.5 font-display text-lg leading-tight tracking-wide uppercase">{t.title}</p>
                  <p className="mt-1 text-sm leading-snug text-ink-soft">{t.note}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

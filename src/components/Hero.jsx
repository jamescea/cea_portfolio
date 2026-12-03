import { useRef } from 'react'
import { m, useScroll } from 'motion/react'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { profile, ticker } from '../data/content'
import manifest from '../data/images.json'
import Picture from './ui/Picture'
import { useScrollFx } from './ui/useScrollFx'
import { GroovyFlower, Marquee, PopButton, SectionLabel, Sparkle, Starburst } from './ui/graphics'

const MASK = '/images/cutouts/profile-mask.webp'
const RATIO = `${manifest.profile.w} / ${manifest.profile.h}`
// Must match the <link rel="preload" imagesizes> in index.html
export const HERO_SIZES = '(min-width: 1024px) 54vh, min(76vw, 335px)'

/*
 * Entrance animations here are CSS (enter-* utilities) rather than Motion, so the
 * prerendered hero paints and animates immediately — before any JavaScript runs.
 * Motion only drives the scroll-linked parallax once the page has hydrated.
 */
export default function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const photoY = useScrollFx(scrollYProgress, [0, 1], ['0%', '10%'])
  const discY = useScrollFx(scrollYProgress, [0, 1], ['0%', '26%'])
  const burstRotate = useScrollFx(scrollYProgress, [0, 1], [0, 40])
  const nameX = useScrollFx(scrollYProgress, [0, 1], ['0%', '-6%'])

  return (
    <section id="top" ref={ref} className="paper-grain relative overflow-hidden bg-mustard pt-16 md:pt-[4.5rem]" aria-labelledby="hero-title">
      {/* Psychedelic rays, turning as you scroll */}
      <m.div
        style={{ rotate: burstRotate }}
        className="sunburst pointer-events-none absolute top-[38%] left-1/2 aspect-square w-[220vmax] -translate-x-1/2 -translate-y-1/2 will-change-transform [--ray-a:rgb(217_154_26/0.55)] lg:left-[72%] lg:w-[190vmax]"
        aria-hidden="true"
      />
      {/* Halftone fade in the corner */}
      <div className="halftone-fade pointer-events-none absolute -bottom-10 -left-10 h-[60%] w-[70%] rotate-180 text-red/35" aria-hidden="true" />

      <div className="relative z-[2] mx-auto grid max-w-7xl grid-cols-1 px-5 md:px-8 lg:min-h-[min(max(calc(100svh-4.5rem),640px),62vw)] lg:grid-cols-12 lg:grid-rows-[1fr_auto] lg:gap-x-6">
        {/* ── Name block ── */}
        <div className="relative z-[3] flex flex-col justify-end pt-8 lg:col-span-7 lg:row-start-1 lg:pt-10">
          <div className="enter-rise-fade [--rise:12px]">
            <SectionLabel no="01">Introduction</SectionLabel>
          </div>

          <p className="enter-fade mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 border-y-2 border-ink py-1.5 font-mono text-[0.68rem] font-bold tracking-[0.2em] uppercase [--d:0.15s] sm:text-xs">
            <span>Vol. 01</span>
            <Sparkle className="h-2.5 w-2.5" />
            <span>Metro Manila, PH</span>
            <Sparkle className="h-2.5 w-2.5" />
            <span>{profile.role}</span>
          </p>

          <m.h1 id="hero-title" style={{ x: nameX }} className="mt-4 font-display leading-[0.82] uppercase">
            {/* visible from the first paint (transform-only entrance) so it counts for LCP immediately */}
            <span className="enter-rise block text-[clamp(5.2rem,24vw,8rem)] text-ink text-offset-red [--d:0.1s] [--tilt:-3deg] sm:text-[clamp(6rem,18vw,10rem)] lg:text-[clamp(6.5rem,min(12.5vw,19svh),12rem)]">
              James
            </span>
            <span
              className="enter-rise block text-[clamp(5.2rem,24vw,8rem)] text-cream [--d:0.22s] [--tilt:3deg] sm:text-[clamp(6rem,18vw,10rem)] lg:text-[clamp(6.5rem,min(12.5vw,19svh),12rem)]"
              style={{ WebkitTextStroke: '3px var(--color-ink)', paintOrder: 'stroke fill', textShadow: '0.05em 0.05em 0 var(--color-ink)' }}
            >
              Cea
            </span>
          </m.h1>

          <p className="enter-stretch mt-5 inline-flex w-fit origin-left -rotate-2 flex-wrap gap-x-3 border-[3px] border-ink bg-ink px-4 py-2 font-display text-[clamp(1.4rem,5.4vw,2.6rem)] leading-none tracking-wide uppercase shadow-[6px_6px_0_0_var(--color-red)] [--d:0.45s]">
            <span className="text-cream">Code.</span>
            <span className="text-mustard">Create.</span>
            <span className="text-red">Experiment.</span>
          </p>
        </div>

        {/* ── Supporting copy (sits under the photo on mobile) ── */}
        <div className="relative z-[3] order-3 pt-2 pb-10 lg:order-none lg:col-span-7 lg:col-start-1 lg:row-start-2 lg:pb-12">
          <div className="enter-rise-fade [--d:0.6s]">
            <p className="mt-7 font-serif text-2xl leading-tight italic sm:text-3xl">Developer. Creator. Problem solver.</p>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-ink-soft sm:text-lg">
              I build digital experiences through code, creativity and thoughtful design — web apps, mobile apps and the interfaces in
              between. Right now: {profile.status.current}, finishing my BSIT at National University – Mall of Asia, and{' '}
              <strong className="font-semibold text-ink">{profile.status.label.toLowerCase()}</strong>.
            </p>
            <div className="mt-8 flex flex-col gap-4 xs:flex-row">
              <PopButton href="#work" variant="ink">
                Explore my work
                <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" aria-hidden="true" />
              </PopButton>
              <PopButton href="#contact" variant="cream">
                Contact me
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
              </PopButton>
            </div>
          </div>
        </div>

        {/* ── Photo composition ── */}
        <div className="relative order-2 mx-auto -mt-4 mb-2 h-[min(112vw,540px)] w-full max-w-[440px] border-b-[3px] border-ink lg:order-none lg:col-span-5 lg:col-start-8 lg:row-span-2 lg:row-start-1 lg:mx-0 lg:mt-0 lg:mb-0 lg:h-auto lg:max-w-none lg:border-b-0">
          {/* cobalt disc with drifting Ben-Day dots */}
          <m.div
            style={{ y: discY }}
            className="enter-pop absolute top-[4%] left-1/2 aspect-square w-[88%] -translate-x-1/2 overflow-hidden rounded-full border-[3px] border-ink bg-cobalt [--d:0.2s] [--from:0.4] lg:top-[10%] lg:w-[96%]"
            aria-hidden="true"
          >
            <div className="benday animate-dot-drift absolute -inset-[28px] text-cobalt-deep motion-reduce:animate-none" />
            <div className="absolute inset-[8%] rounded-full border-2 border-dashed border-cream/40" />
          </m.div>

          {/* 70s daisy peeking from behind the disc */}
          <div className="enter-pop absolute top-[1%] right-[2%] w-[24%] [--d:0.9s] [--tilt:-90deg] lg:top-[6%] lg:-right-[2%] lg:w-[22%]" aria-hidden="true">
            <GroovyFlower spin petal="var(--color-cream)" center="var(--color-red)" className="w-full" />
          </div>

          {/* Red print silhouette + the photo, offset like a misregistered screen-print.
              Mobile: sized by width. Desktop: sized by height (118% of the column) so the
              cut-off waist always runs past the hero's bottom edge, whatever the screen ratio.
              The clip-path only clips the bottom, so shoulders can spill sideways naturally. */}
          <m.div style={{ y: photoY }} className="absolute inset-x-0 top-0 bottom-0 [clip-path:inset(-100%_-100%_0_-100%)] lg:top-[3%]">
            <div className="enter-rise-fade absolute top-0 left-1/2 w-[76%] -translate-x-1/2 [--d:0.3s] [--rise:50px] lg:h-[118%] lg:w-auto" style={{ aspectRatio: RATIO }}>
              <div
                className="enter-slide absolute inset-0 translate-x-[14px] bg-red [--d:0.55s]"
                style={{ WebkitMaskImage: `url(${MASK})`, maskImage: `url(${MASK})`, WebkitMaskSize: '100% 100%', maskSize: '100% 100%' }}
                aria-hidden="true"
              />
              <Picture
                name="profile"
                sizes={HERO_SIZES}
                loading="eager"
                fetchPriority="high"
                alt="James Cea, wearing a grey sweatshirt and university lanyard, leaning against a wall"
                className="relative block h-full w-full"
                style={{ filter: 'drop-shadow(3px 0 0 var(--color-ink)) drop-shadow(-3px 0 0 var(--color-ink)) drop-shadow(0 -3px 0 var(--color-ink))' }}
              />
            </div>
          </m.div>

          {/* Speech bubble */}
          <div className="enter-pop absolute top-[3%] -left-1 z-[4] origin-bottom-right -rotate-6 [--d:1s] [--tilt:-14deg] sm:-left-6 lg:top-[8%] lg:-left-10">
            <div className="relative border-[3px] border-ink bg-cream px-4 py-2 shadow-print-sm">
              <p className="font-comic text-2xl tracking-wide sm:text-3xl">Hey, I'm James!</p>
              <svg viewBox="0 0 40 30" className="absolute right-6 -bottom-[26px] h-[30px] w-10" aria-hidden="true">
                <path d="M2 0 L38 0 L34 28 Z" fill="var(--color-cream)" stroke="var(--color-ink)" strokeWidth="3" strokeLinejoin="round" />
                <rect x="4" y="-3" width="30" height="5" fill="var(--color-cream)" />
              </svg>
            </div>
          </div>

          {/* Class-of sticker */}
          <div className="enter-pop absolute right-0 bottom-[16%] z-[4] transition-[rotate,scale] duration-300 [--d:1.2s] [--from:0] hover:scale-105 hover:rotate-12 lg:-right-4 lg:bottom-[22%]">
            <Starburst points={18} fill="var(--color-red-ink)" className="h-28 w-28 rotate-12 sm:h-32 sm:w-32">
              <span className="block font-mono text-[0.6rem] font-bold tracking-widest text-cream uppercase">BSIT · MWA</span>
              <span className="block font-display text-2xl leading-none text-cream uppercase sm:text-3xl">Class</span>
              <span className="block font-display text-2xl leading-none text-mustard uppercase sm:text-3xl">of '27</span>
            </Starburst>
          </div>
        </div>
      </div>

      {/* Ticker */}
      <div className="relative z-[3] -rotate-1 border-y-[3px] border-ink bg-ink py-3 font-display text-xl tracking-wider text-cream uppercase sm:text-2xl">
        <Marquee items={ticker} className="[&_svg]:text-mustard" />
      </div>
      <div className="h-8 bg-transparent" />
    </section>
  )
}

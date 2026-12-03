import { useRef } from 'react'
import { useInView } from 'motion/react'

/* ════════════════════════════════════════════════════════════════════
   Original pop-art / psychedelic graphics. All hand-built SVG + CSS —
   no stock illustrations.
   ════════════════════════════════════════════════════════════════════ */

// Hand-tuned irregularity for jagged bursts. Fixed numbers (not Math.random) so the
// prerendered SVG and the hydrated one are identical.
const JAG = [1, 0.87, 0.97, 0.83, 1, 0.92, 0.86, 0.99, 0.9, 0.95, 0.82, 0.98, 0.89, 0.94, 0.85]

/** Spiky comic "POW" burst. Children are centred on top. `jagged` makes the spikes uneven, like a hand-cut sticker. */
export function Starburst({ points = 16, fill = 'var(--color-mustard)', stroke = 'var(--color-ink)', className = '', children, inner = 0.74, strokeWidth = 3, jagged = false, ...rest }) {
  const pts = []
  for (let i = 0; i < points * 2; i++) {
    const k = jagged ? JAG[(i * 7 + 3) % JAG.length] : 1
    const r = i % 2 === 0 ? 50 * k : 50 * inner * (jagged ? 0.86 + (1 - k) * 0.9 : 1)
    const a = (Math.PI * i) / points - Math.PI / 2 + (jagged ? (JAG[(i * 5 + 1) % JAG.length] - 0.91) * (Math.PI / points) : 0)
    pts.push(`${(50 + r * Math.cos(a)).toFixed(2)},${(50 + r * Math.sin(a)).toFixed(2)}`)
  }
  return (
    <div className={`relative grid place-items-center ${className}`} {...rest}>
      <svg viewBox="-4 -4 108 108" className="absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
        <polygon points={pts.join(' ')} fill={fill} stroke={stroke} strokeWidth={strokeWidth} strokeLinejoin="round" />
      </svg>
      <div className="relative text-center">{children}</div>
    </div>
  )
}

/**
 * "OPEN FOR WORK — AVAILABLE NOW!" sticker. Words come from profile.status, stay real
 * text, and the sticker wobbles once on hover (no motion under reduced-motion).
 */
// Size it with h-36 w-36 sm:h-40 sm:w-40 lg:h-48 lg:w-48 — the lettering steps up at the same breakpoints.
export function AvailabilityBurst({ label, availability, tone = 'red', className = '' }) {
  const t =
    tone === 'red'
      ? { fill: 'var(--color-red-ink)', small: 'text-cream', big: 'text-cream' }
      : { fill: 'var(--color-mustard)', small: 'text-ink', big: 'text-ink' }
  return (
    <Starburst jagged points={15} inner={0.8} fill={t.fill} className={`wobble-hover ${className}`}>
      <span className={`block font-mono text-[0.58rem] font-bold tracking-[0.08em] whitespace-nowrap uppercase sm:text-[0.62rem] lg:text-[0.74rem] ${t.small}`}>
        {label}
      </span>
      <span className="sr-only"> — </span>
      <span className={`mx-auto mt-0.5 block max-w-[5.4em] font-display text-[1.3rem] leading-[0.92] uppercase sm:text-[1.45rem] lg:text-[1.8rem] ${t.big}`}>
        {availability}!
      </span>
    </Starburst>
  )
}

/** Comic speed lines streaking in from the left (decorative; colour = currentColor). */
export function SpeedLines({ className = '' }) {
  // [y, where the streak ends (0–400), stroke width in px] — placed by hand for rhythm
  const lines = [
    [6, 250, 3], [14, 340, 6], [21, 190, 2], [29, 300, 4], [37, 380, 8], [45, 230, 3], [52, 330, 5],
    [60, 160, 2], [67, 360, 7], [75, 270, 3], [83, 210, 5], [91, 320, 2], [97, 180, 4],
  ]
  return (
    <svg viewBox="0 0 400 100" preserveAspectRatio="none" className={className} aria-hidden="true">
      {lines.map(([y, end, w]) => (
        <line key={y} x1="-10" y1={y} x2={end} y2={y} stroke="currentColor" strokeWidth={w} strokeLinecap="round" vectorEffect="non-scaling-stroke" />
      ))}
    </svg>
  )
}

/** Four-point sparkle used as a typographic separator (not an emoji). */
export function Sparkle({ className = '', color = 'currentColor' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path d="M12 0c.9 6.4 5.6 11.1 12 12-6.4.9-11.1 5.6-12 12-.9-6.4-5.6-11.1-12-12C6.4 11.1 11.1 6.4 12 0Z" fill={color} />
    </svg>
  )
}

/** 1970s daisy — rounded petals, inked outline, optional face-less centre. */
export function GroovyFlower({ petals = 8, petal = 'var(--color-cream)', center = 'var(--color-red)', className = '', spin = false }) {
  const list = Array.from({ length: petals }, (_, i) => (360 / petals) * i)
  return (
    <svg viewBox="0 0 100 100" className={`${className} ${spin ? 'animate-spin-slower motion-reduce:animate-none' : ''}`} aria-hidden="true">
      {list.map((deg) => (
        <ellipse key={deg} cx="50" cy="24" rx="13" ry="22" fill={petal} stroke="var(--color-ink)" strokeWidth="3" transform={`rotate(${deg} 50 50)`} />
      ))}
      <circle cx="50" cy="50" r="17" fill={center} stroke="var(--color-ink)" strokeWidth="3" />
      <circle cx="50" cy="50" r="7" fill="var(--color-ink)" opacity=".18" />
    </svg>
  )
}

/** Concentric, wobbling op-art rings — the psychedelic poster motif. */
export function WavyRings({ rings = 9, colors = ['var(--color-red)', 'var(--color-cream)', 'var(--color-mustard)', 'var(--color-cream)'], lobes = 9, className = '', stroke = 'var(--color-ink)' }) {
  const ring = (r, amp, phase) => {
    const steps = 120
    let d = ''
    for (let i = 0; i <= steps; i++) {
      const t = (i / steps) * Math.PI * 2
      const rr = r + amp * Math.sin(lobes * t + phase)
      const x = 100 + rr * Math.cos(t)
      const y = 100 + rr * Math.sin(t)
      d += `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`
    }
    return d + 'Z'
  }
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true">
      {Array.from({ length: rings }, (_, i) => {
        const r = 98 - i * (92 / rings)
        return <path key={i} d={ring(r, 3.2 + (i % 2) * 1.2, i * 0.55)} fill={colors[i % colors.length]} stroke={stroke} strokeWidth="1.6" vectorEffect="non-scaling-stroke" />
      })}
    </svg>
  )
}

/** Ink dripping off an edge — the screen-print "melt". */
export function Drips({ className = '', color = 'var(--color-ink)' }) {
  // [x, width, length] — hand-placed so the rhythm feels drawn, not random
  const drips = [
    [40, 26, 46], [120, 18, 28], [210, 34, 70], [330, 20, 36], [415, 28, 58], [520, 16, 24], [600, 38, 84],
    [720, 22, 40], [805, 30, 62], [910, 18, 30], [985, 32, 74], [1090, 22, 44], [1165, 26, 34],
  ]
  return (
    <svg viewBox="0 0 1200 100" preserveAspectRatio="none" className={`block w-full ${className}`} aria-hidden="true">
      <path
        fill={color}
        d={
          'M0 0H1200V10' +
          drips
            .slice()
            .reverse()
            .map(([x, w, l]) => `L${x + w} 10 C${x + w} ${l * 0.7} ${x + w * 0.85} ${l + 4} ${x + w / 2} ${l + 6} C${x + w * 0.15} ${l + 4} ${x} ${l * 0.7} ${x} 10`)
            .join(' ') +
          'L0 10Z'
        }
      />
    </svg>
  )
}

/** Comic-panel zigzag edge. */
export function Zigzag({ className = '', color = 'var(--color-ink)', teeth = 48, flip = false }) {
  const w = 1200 / teeth
  let d = 'M0 24'
  for (let i = 0; i < teeth; i++) d += ` L${i * w + w / 2} 0 L${(i + 1) * w} 24`
  d += ' L1200 26 L0 26Z'
  return (
    <svg viewBox="0 0 1200 26" preserveAspectRatio="none" className={`block w-full ${flip ? 'rotate-180' : ''} ${className}`} aria-hidden="true">
      <path d={d} fill={color} />
    </svg>
  )
}

/** 1970s wave bands — used as a section hand-off. */
export function GroovyWaves({ colors = ['var(--color-red)', 'var(--color-orange)', 'var(--color-mustard)', 'var(--color-cream)'], className = '' }) {
  const band = (base, amp = 24, w = 150) => {
    let d = `M0 ${base}`
    for (let x = 0; x < 1200; x += w) {
      const up = (x / w) % 2 === 0
      d += ` Q ${x + w / 2} ${base + (up ? -amp : amp)} ${x + w} ${base}`
    }
    return `${d} L1200 200 L0 200 Z`
  }
  return (
    <svg viewBox="0 0 1200 200" preserveAspectRatio="none" className={`block w-full ${className}`} aria-hidden="true">
      {colors.map((c, i) => (
        <path key={i} d={band(40 + i * 38)} fill={c} stroke="var(--color-ink)" strokeWidth="3" vectorEffect="non-scaling-stroke" />
      ))}
    </svg>
  )
}

/** Hand-drawn squiggle underline. */
export function Squiggle({ className = '', color = 'var(--color-red)' }) {
  return (
    <svg viewBox="0 0 300 20" preserveAspectRatio="none" className={className} aria-hidden="true">
      <path d="M3 12 C 28 2, 45 20, 70 10 S 115 2, 140 11 S 190 20, 215 9 S 265 3, 297 11" fill="none" stroke={color} strokeWidth="5" strokeLinecap="round" />
    </svg>
  )
}

/** Endless ticker strip. Pauses on hover; static under reduced motion. */
export function Marquee({ items, className = '' }) {
  const row = (hidden) => (
    <div className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {items.map((t, i) => (
        <span key={i} className="flex items-center">
          <span className="px-5 whitespace-nowrap">{t}</span>
          <Sparkle className="h-4 w-4 shrink-0" />
        </span>
      ))}
    </div>
  )
  return (
    <div className={`group overflow-hidden ${className}`}>
      <div className="animate-marquee flex w-max group-hover:[animation-play-state:paused] motion-reduce:animate-none">
        {row(false)}
        {row(true)}
      </div>
    </div>
  )
}

/** "01 — INTRODUCTION" style section eyebrow. */
export function SectionLabel({ no, children, className = '' }) {
  return (
    <p className={`flex items-center gap-3 font-mono text-xs font-bold tracking-[0.2em] uppercase ${className}`}>
      <span className="inline-grid h-7 min-w-7 place-items-center rounded-full border-2 border-current px-1.5">{no}</span>
      <span className="h-0.5 w-8 bg-current" aria-hidden="true" />
      <span>{children}</span>
    </p>
  )
}

/**
 * Scroll reveal wrapper. The animation itself is CSS ([data-reveal] in index.css):
 * the hidden starting state only applies under `html.js`, so the prerendered page is
 * fully visible without JavaScript, and a slow/failed script can't leave it blank.
 * Variants: rise (default), pop (small overshoot), stamp (slams down like a rubber stamp).
 * Reduced motion: the global media query makes the animation instant.
 */
export function Reveal({ children, delay = 0, y, variant = 'rise', className = '', as: Comp = 'div', style, ...rest }) {
  const ref = useRef(null)
  const shown = useInView(ref, { once: true, margin: '0px 0px -10% 0px' })
  const vars = {}
  if (delay) vars['--reveal-delay'] = `${delay}s`
  if (y != null) vars['--reveal-y'] = `${y}px`
  return (
    <Comp ref={ref} data-reveal={variant} data-shown={shown ? '' : undefined} className={className} style={{ ...vars, ...style }} {...rest}>
      {children}
    </Comp>
  )
}

/** Hard-shadow button that "presses" into the page. */
export function PopButton({ as = 'a', variant = 'ink', className = '', children, ...props }) {
  const Comp = as
  const styles = {
    ink: 'bg-ink text-cream',
    red: 'bg-red-ink text-cream',
    cream: 'bg-cream text-ink',
    mustard: 'bg-mustard text-ink',
  }
  return (
    <Comp
      className={`group inline-flex items-center justify-center gap-2.5 border-[3px] border-ink px-6 py-3.5 font-mono text-sm font-bold tracking-wider uppercase shadow-print transition-[transform,box-shadow] duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[8px_8px_0_0_var(--color-ink)] active:translate-x-1 active:translate-y-1 active:shadow-[2px_2px_0_0_var(--color-ink)] ${styles[variant]} ${className}`}
      {...props}
    >
      {children}
    </Comp>
  )
}

/** Masking-tape strip for "pasted" photos. */
export function Tape({ className = '' }) {
  return <span aria-hidden="true" className={`absolute h-7 w-24 bg-mustard/70 mix-blend-multiply ${className}`} style={{ clipPath: 'polygon(3% 0,97% 4%,100% 100%,0 94%)' }} />
}

/** Comic narration box ("MEANWHILE…"). Real text, lettered in the comic face. */
export function Caption({ children, className = '', tone = 'mustard', as: Comp = 'p' }) {
  const tones = { mustard: 'bg-mustard text-ink', cream: 'bg-cream text-ink', ink: 'bg-ink text-cream' }
  return (
    <Comp className={`w-fit border-[3px] border-ink px-3 py-1 font-comic text-lg leading-tight tracking-wide uppercase ${tones[tone]} ${className}`}>
      {children}
    </Comp>
  )
}

/** Speech bubble. The words stay real text; only the tail is decorative SVG. */
export function SpeechBubble({ children, tail = 'left', className = '', size = 'text-xl' }) {
  return (
    <div className={className}>
    <div className="relative w-fit border-[3px] border-ink bg-cream px-4 py-2 text-ink shadow-print-sm">
      <p className={`font-comic leading-tight tracking-wide ${size}`}>{children}</p>
      <svg
        viewBox="0 0 40 30"
        className={`absolute -bottom-[26px] h-[30px] w-10 ${tail === 'left' ? 'left-5 -scale-x-100' : 'right-5'}`}
        aria-hidden="true"
      >
        <path d="M2 0 L38 0 L34 28 Z" fill="var(--color-cream)" stroke="var(--color-ink)" strokeWidth="3" strokeLinejoin="round" />
        <rect x="4" y="-3" width="30" height="5" fill="var(--color-cream)" />
      </svg>
    </div>
    </div>
  )
}

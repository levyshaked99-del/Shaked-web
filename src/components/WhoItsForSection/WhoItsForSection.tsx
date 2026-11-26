import { useInView } from 'framer-motion'
import { useCallback, useRef, type KeyboardEvent } from 'react'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { Reveal } from '../ui/Reveal'
import { SectionEyebrow } from '../ui/SectionEyebrow'
import { SectionShell } from '../ui/SectionShell'
import { WhoItsForCard } from './WhoItsForCard'
import {
  WHO_ITS_FOR_AUDIENCES,
  WHO_ITS_FOR_EYEBROW,
  WHO_ITS_FOR_HEADLINE,
  WHO_ITS_FOR_SUPPORTING,
} from './whoItsForData'

export function WhoItsForSection() {
  const ref = useRef<HTMLElement>(null)
  const railRef = useRef<HTMLUListElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const reducedMotion = usePrefersReducedMotion()

  const onRailKeyDown = useCallback((event: KeyboardEvent<HTMLUListElement>) => {
    const rail = railRef.current
    if (!rail) return
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight' && event.key !== 'Home' && event.key !== 'End') {
      return
    }
    event.preventDefault()
    const step = Math.max(rail.clientWidth * 0.75, 200)
    const maxScroll = rail.scrollWidth - rail.clientWidth
    /** RTL horizontal scroll: scrollLeft is often negative in WebKit/Blink RTL. */
    if (event.key === 'ArrowRight') {
      rail.scrollBy({ left: -step, behavior: 'smooth' })
    } else if (event.key === 'ArrowLeft') {
      rail.scrollBy({ left: step, behavior: 'smooth' })
    } else if (event.key === 'Home') {
      rail.scrollTo({ left: 0, behavior: 'smooth' })
    } else if (event.key === 'End') {
      rail.scrollTo({ left: -maxScroll, behavior: 'smooth' })
    }
  }, [])

  return (
    <SectionShell
      ref={ref}
      id="who-its-for"
      tone="bright"
      glow="none"
      className="md:py-28 lg:py-32"
    >
      <Reveal variant="blur" className="text-center">
        <SectionEyebrow lang="en">{WHO_ITS_FOR_EYEBROW}</SectionEyebrow>
        <h2
          id="who-its-for-heading"
          className="mx-auto mt-5 max-w-[720px] text-[clamp(1.65rem,3.4vw,2.65rem)] font-bold leading-[1.14] tracking-tight text-text"
        >
          {WHO_ITS_FOR_HEADLINE}
        </h2>
        <p className="mx-auto mt-5 max-w-[560px] text-base leading-[1.75] text-text/60 md:text-[1.0625rem]">
          {WHO_ITS_FOR_SUPPORTING}
        </p>
      </Reveal>

      <ul
        ref={railRef}
        tabIndex={0}
        onKeyDown={onRailKeyDown}
        className="who-its-for-rail -mx-6 mt-10 flex gap-4 overflow-x-auto px-6 pb-1 scroll-smooth snap-x snap-mandatory [scrollbar-width:none] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 md:mx-0 md:mt-12 md:grid md:grid-cols-2 md:gap-5 md:overflow-visible md:px-0 md:pb-0 md:snap-none lg:mt-16 lg:grid-cols-4 lg:gap-6 [&::-webkit-scrollbar]:hidden"
        aria-labelledby="who-its-for-heading"
      >
        {WHO_ITS_FOR_AUDIENCES.map((audience, index) => (
          <li
            key={audience.id}
            className="w-[80%] shrink-0 snap-start list-none max-md:last:pe-6 md:w-auto md:shrink"
          >
            <WhoItsForCard
              audience={audience}
              index={index}
              inView={inView}
              reducedMotion={reducedMotion}
            />
          </li>
        ))}
      </ul>
    </SectionShell>
  )
}

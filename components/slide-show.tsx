'use client'

import { Children, useCallback, useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { ChevronUp, ChevronDown } from 'lucide-react'
import { ThemeToggle } from '@/components/theme-toggle'

const SCROLLABLE_SLIDE = -1 // no slides need internal scroll

export function SlideShow({ children }: { children: React.ReactNode }) {
  const slides = Children.toArray(children)
  const [current, setCurrent] = useState(0)
  const currentRef = useRef(0)
  const slideRefs = useRef<(HTMLDivElement | null)[]>([])

  const goTo = useCallback((index: number) => {
    slideRefs.current[index]?.scrollIntoView({ behavior: 'smooth' })
  }, [])

  useEffect(() => {
    currentRef.current = current
  }, [current])

  useEffect(() => {
    const observers = slideRefs.current.map((ref, i) => {
      if (!ref) return null
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setCurrent(i) },
        { threshold: 0.6 }
      )
      obs.observe(ref)
      return obs
    })
    return () => observers.forEach(o => o?.disconnect())
  }, [slides.length])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const c = currentRef.current
      if (e.key === 'ArrowDown' || e.key === 'PageDown') {
        e.preventDefault()
        goTo(Math.min(slides.length - 1, c + 1))
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        e.preventDefault()
        goTo(Math.max(0, c - 1))
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [goTo, slides.length])

  return (
    <div className="h-screen overflow-y-scroll snap-y snap-mandatory scroll-smooth">
      {slides.map((slide, i) => (
        <div
          key={i}
          ref={el => { slideRefs.current[i] = el }}
          className={`h-screen snap-start snap-always ${
            i === SCROLLABLE_SLIDE ? 'overflow-y-auto' : 'overflow-hidden'
          }`}
        >
          {slide}
        </div>
      ))}

      {/* Brand — top left */}
      <div className="fixed top-5 left-6 z-50 flex items-center gap-2 select-none pointer-events-none">
        <Image src="/logo.png" alt="TicketFlow" width={28} height={28} className="w-7 h-7" />
        <span className="text-base font-semibold text-foreground">
          Ticket<span className="text-primary">Flow</span>
        </span>
      </div>

      {/* Theme toggle — top right */}
      <div className="fixed top-3 right-4 z-50">
        <ThemeToggle />
      </div>

      {/* Dot nav — right center */}
      <div className="fixed right-5 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-3">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            aria-label={`Go to slide ${i + 1}`}
            className={`rounded-full transition-all duration-300 ${
              i === current
                ? 'w-2.5 h-2.5 bg-primary'
                : 'w-2 h-2 bg-muted-foreground/30 hover:bg-muted-foreground/60'
            }`}
          />
        ))}
      </div>

      {/* Slide counter + prev/next — bottom center */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-3">
        <button
          onClick={() => goTo(Math.max(0, current - 1))}
          disabled={current === 0}
          className="w-8 h-8 flex items-center justify-center rounded-full bg-background/80 backdrop-blur-sm border border-border text-foreground disabled:opacity-25 hover:bg-secondary transition-colors"
          aria-label="Previous slide"
        >
          <ChevronUp className="w-4 h-4" />
        </button>
        <span className="text-sm text-muted-foreground tabular-nums min-w-[3rem] text-center">
          {current + 1} / {slides.length}
        </span>
        <button
          onClick={() => goTo(Math.min(slides.length - 1, current + 1))}
          disabled={current === slides.length - 1}
          className="w-8 h-8 flex items-center justify-center rounded-full bg-background/80 backdrop-blur-sm border border-border text-foreground disabled:opacity-25 hover:bg-secondary transition-colors"
          aria-label="Next slide"
        >
          <ChevronDown className="w-4 h-4" />
        </button>
      </div>
    </div>
  )
}

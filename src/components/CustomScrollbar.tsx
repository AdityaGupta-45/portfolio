import { useEffect, useRef, useState } from 'react'

const ARROW = 16 // arrow button ki height (px), h-4 ke barabar
const STEP = 60 // ek click par kitna scroll ho (px)

const scrollInstant = (top: number) =>
  window.scrollTo({ top, behavior: 'instant' as ScrollBehavior })

const maxScroll = () => document.documentElement.scrollHeight - window.innerHeight

export default function CustomScrollbar() {
  const [enabled, setEnabled] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const thumbRef = useRef<HTMLDivElement>(null)
  const thumbH = useRef(48)
  const drag = useRef<{ startY: number; startScroll: number } | null>(null)
  const hold = useRef<{ delay?: number; repeat?: number }>({})

  // Sirf mouse wale devices par
  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)')
    const onChange = () => setEnabled(mq.matches)
    onChange()
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  // Thumb ko seedha DOM me update karo (scroll par React re-render nahi)
  useEffect(() => {
    if (!enabled) return
    let raf = 0

    const paint = () => {
      raf = 0
      const root = rootRef.current
      const thumb = thumbRef.current
      if (!root || !thumb) return

      const max = maxScroll()
      root.style.display = max > 1 ? 'flex' : 'none'
      if (max <= 1) return

      const vh = window.innerHeight
      const track = vh - ARROW * 2
      const h = Math.max(48, (vh / (max + vh)) * track)
      if (Math.abs(h - thumbH.current) > 0.5 || !thumb.style.height) {
        thumbH.current = h
        thumb.style.height = `${h}px`
      }
      const top = (window.scrollY / max) * (track - thumbH.current)
      thumb.style.transform = `translate3d(0, ${top}px, 0)`
    }

    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(paint)
    }

    paint()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    const ro = new ResizeObserver(schedule)
    ro.observe(document.body)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      ro.disconnect()
    }
  }, [enabled])

  // Arrow dabaye rakhne par lagatar scroll
  const stopHold = () => {
    window.clearTimeout(hold.current.delay)
    window.clearInterval(hold.current.repeat)
  }

  useEffect(() => stopHold, [])

  const startHold = (e: React.PointerEvent<HTMLButtonElement>, dir: 1 | -1) => {
    if (e.button !== 0) return
    e.currentTarget.setPointerCapture(e.pointerId)
    stopHold()
    const step = () => scrollInstant(window.scrollY + dir * STEP)
    step()
    hold.current.delay = window.setTimeout(() => {
      hold.current.repeat = window.setInterval(step, 50)
    }, 300)
  }

  const scrollPerPx = () =>
    maxScroll() / (window.innerHeight - ARROW * 2 - thumbH.current)

  const onThumbDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.stopPropagation()
    e.currentTarget.setPointerCapture(e.pointerId)
    drag.current = { startY: e.clientY, startScroll: window.scrollY }
  }

  const onThumbMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = drag.current
    if (!d) return
    scrollInstant(d.startScroll + (e.clientY - d.startY) * scrollPerPx())
  }

  const onThumbUp = () => {
    drag.current = null
  }

  // Track par click: us jagah jump
  const onTrackDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const y = e.clientY - e.currentTarget.getBoundingClientRect().top
    scrollInstant((y - thumbH.current / 2) * scrollPerPx())
  }

  if (!enabled) return null

  const arrow = (dir: 1 | -1) => (
    <button
      type="button"
      tabIndex={-1}
      aria-label={dir === -1 ? 'Scroll up' : 'Scroll down'}
      data-cursor="pointer"
      onPointerDown={(e) => startHold(e, dir)}
      onPointerUp={stopHold}
      onPointerCancel={stopHold}
      onLostPointerCapture={stopHold}
      className="flex h-4 w-full shrink-0 items-center justify-center text-zinc-500/70 hover:text-zinc-800 dark:text-zinc-400/60 dark:hover:text-zinc-100"
    >
      <svg viewBox="0 0 10 10" className="h-2.5 w-2.5" fill="currentColor" aria-hidden="true">
        <path d={dir === -1 ? 'M5 2 L9 8 L1 8 Z' : 'M1 2 L9 2 L5 8 Z'} />
      </svg>
    </button>
  )

  return (
    <div ref={rootRef} className="fixed right-0 top-0 z-[9998] flex h-screen w-3 flex-col">
      {arrow(-1)}

      <div data-cursor="pointer" onPointerDown={onTrackDown} className="relative flex-1">
        <div
          ref={thumbRef}
          data-cursor="pointer"
          onPointerDown={onThumbDown}
          onPointerMove={onThumbMove}
          onPointerUp={onThumbUp}
          onLostPointerCapture={onThumbUp}
          className="absolute left-1/2 top-0 w-[6px] -translate-x-1/2 rounded-full bg-zinc-500/50 transition-[width,background-color] duration-150 will-change-transform hover:w-[8px] hover:bg-zinc-600/70 active:w-[8px] active:bg-zinc-600/80 dark:bg-zinc-400/40 dark:hover:bg-zinc-300/60 dark:active:bg-zinc-300/70"
        />
      </div>

      {arrow(1)}
    </div>
  )
}
import { useEffect, useRef, useState } from 'react'

const ARROW = 16 // arrow button ki height (px), h-4 ke barabar
const STEP = 60 // ek click par kitna scroll ho (px)

const scrollInstant = (top: number) =>
  window.scrollTo({ top, behavior: 'instant' as ScrollBehavior })

export default function CustomScrollbar() {
  const [enabled, setEnabled] = useState(false)
  const [thumb, setThumb] = useState({ h: 0, top: 0, visible: false })
  const [dragging, setDragging] = useState(false)
  const drag = useRef({ startY: 0, startScroll: 0 })
  const hold = useRef<{ delay?: number; repeat?: number }>({})

  // Sirf mouse wale devices par (phone me asli overlay scrollbar hi rahega)
  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)')
    setEnabled(mq.matches)
    const onChange = () => setEnabled(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  // Asli scrollbar chhupa do
  useEffect(() => {
    if (!enabled) return
    const style = document.createElement('style')
    style.textContent = `
      html { scrollbar-width: none; }
      html::-webkit-scrollbar, body::-webkit-scrollbar { display: none; width: 0; height: 0; }
    `
    document.head.appendChild(style)
    return () => style.remove()
  }, [enabled])

  // Thumb ka size aur position (dono arrows ke beech wali jagah me)
  useEffect(() => {
    if (!enabled) return

    const update = () => {
      const vh = window.innerHeight
      const total = document.documentElement.scrollHeight
      if (total <= vh + 1) {
        setThumb((t) => ({ ...t, visible: false }))
        return
      }
      const track = vh - ARROW * 2
      const h = Math.max(48, (vh / total) * track)
      const top = (window.scrollY / (total - vh)) * (track - h)
      setThumb({ h, top, visible: true })
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    const ro = new ResizeObserver(update)
    ro.observe(document.body)

    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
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

  const onThumbDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.stopPropagation()
    e.currentTarget.setPointerCapture(e.pointerId)
    drag.current = { startY: e.clientY, startScroll: window.scrollY }
    setDragging(true)
  }

  const onThumbMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return
    const vh = window.innerHeight
    const total = document.documentElement.scrollHeight
    const ratio = (total - vh) / (vh - ARROW * 2 - thumb.h)
    scrollInstant(drag.current.startScroll + (e.clientY - drag.current.startY) * ratio)
  }

  const onThumbUp = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.releasePointerCapture(e.pointerId)
    setDragging(false)
  }

  // Track par click: us jagah jump
  const onTrackDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const vh = window.innerHeight
    const total = document.documentElement.scrollHeight
    const y = e.clientY - e.currentTarget.getBoundingClientRect().top
    const ratio = (total - vh) / (vh - ARROW * 2 - thumb.h)
    scrollInstant((y - thumb.h / 2) * ratio)
  }

  if (!enabled || !thumb.visible) return null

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
    <div className="fixed right-0 top-0 z-[9998] flex h-screen w-3 flex-col">
      {arrow(-1)}

      <div data-cursor="pointer" onPointerDown={onTrackDown} className="relative flex-1">
        <div
          data-cursor="pointer"
          onPointerDown={onThumbDown}
          onPointerMove={onThumbMove}
          onPointerUp={onThumbUp}
          className={`absolute left-1/2 -translate-x-1/2 rounded-full transition-[width,background-color] duration-150 ${
            dragging
              ? 'w-[8px] bg-zinc-600/80 dark:bg-zinc-300/70'
              : 'w-[6px] bg-zinc-500/50 hover:w-[8px] hover:bg-zinc-600/70 dark:bg-zinc-400/40 dark:hover:bg-zinc-300/60'
          }`}
          style={{ height: thumb.h, top: thumb.top }}
        />
      </div>

      {arrow(1)}
    </div>
  )
}
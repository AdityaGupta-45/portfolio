import { useEffect, useRef, useState } from 'react'

export default function CustomScrollbar() {
  const [enabled, setEnabled] = useState(false)
  const [thumb, setThumb] = useState({ h: 0, top: 0, visible: false })
  const [dragging, setDragging] = useState(false)
  const drag = useRef({ startY: 0, startScroll: 0 })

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

  // Thumb ka size aur position
  useEffect(() => {
    if (!enabled) return

    const update = () => {
      const vh = window.innerHeight
      const total = document.documentElement.scrollHeight
      if (total <= vh + 1) {
        setThumb((t) => ({ ...t, visible: false }))
        return
      }
      const h = Math.max(48, (vh / total) * vh)
      const maxTop = vh - h
      const top = (window.scrollY / (total - vh)) * maxTop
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

  const scrollInstant = (top: number) =>
    window.scrollTo({ top, behavior: 'instant' as ScrollBehavior })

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
    const ratio = (total - vh) / (vh - thumb.h)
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
    const top = ((e.clientY - thumb.h / 2) / (vh - thumb.h)) * (total - vh)
    scrollInstant(top)
  }

  if (!enabled || !thumb.visible) return null

  return (
    <div
      data-cursor="pointer"
      onPointerDown={onTrackDown}
      className="fixed right-0 top-0 z-[9998] h-screen w-3"
    >
      <div
        data-cursor="pointer"
        onPointerDown={onThumbDown}
        onPointerMove={onThumbMove}
        onPointerUp={onThumbUp}
        className={`absolute right-[2px] rounded-full transition-[width,background-color] duration-150 ${
          dragging
            ? 'w-[8px] bg-zinc-600/80 dark:bg-zinc-300/70'
            : 'w-[6px] bg-zinc-500/50 hover:w-[8px] hover:bg-zinc-600/70 dark:bg-zinc-400/40 dark:hover:bg-zinc-300/60'
        }`}
        style={{ height: thumb.h, top: thumb.top }}
      />
    </div>
  )
}
import { useEffect, useRef } from 'react'
import { useScroll, useSpring } from 'framer-motion'

const TICK_COUNT = 18

export default function ScrollRail() {
  const spanRefs = useRef<(HTMLSpanElement | null)[]>([])
  const { scrollYProgress } = useScroll()

  // Buttery spring physics (Yuvraj-style smooth inertia wave)
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 28,
    mass: 0.4,
    restDelta: 0.0005,
  })

  useEffect(() => {
    const paintTicks = (latest: number) => {
      const activeIndex = latest * (TICK_COUNT - 1)

      for (let i = 0; i < TICK_COUNT; i++) {
        const el = spanRefs.current[i]
        if (!el) continue

        const dist = Math.abs(i - activeIndex)
        const influence = Math.exp(-(dist * dist) / 2.2)

        // Base width = 18px, scaleX: 0.5 (9px) -> 1.0 (18px) GPU-accelerated
        const scaleX = 0.5 + influence * 0.5
        const opacity = 0.18 + influence * 0.77

        el.style.transform = `scaleX(${scaleX.toFixed(4)})`
        el.style.opacity = opacity.toFixed(3)
      }
    }

    // Initial render par paint karo
    paintTicks(smoothProgress.get())

    // Har animation frame par bina React re-render ke directly DOM update karo
    const unsubscribe = smoothProgress.on('change', paintTicks)
    return () => unsubscribe()
  }, [smoothProgress])

  const handleTickClick = (index: number) => {
    const docHeight =
      document.documentElement.scrollHeight - window.innerHeight
    const targetY = (index / (TICK_COUNT - 1)) * docHeight
    window.scrollTo({ top: targetY, behavior: 'smooth' })
  }

  return (
    <aside
      aria-label="Scroll progress"
      className="fixed right-10.5 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end lg:flex"
    >
      {Array.from({ length: TICK_COUNT }, (_, i) => (
        <button
          key={i}
          type="button"
          onClick={() => handleTickClick(i)}
          aria-label={`Scroll to ${Math.round((i / (TICK_COUNT - 1)) * 100)}%`}
          className="group flex h-[9px] w-6 items-center justify-end focus:outline-none"
        >
          <span
            ref={(el) => {
              spanRefs.current[i] = el
            }}
            style={{
              width: '18px',
              transform: 'scaleX(0.5)',
              opacity: 0.18,
            }}
            className="block h-[1.25px] origin-right rounded-[1px] bg-zinc-900 will-change-transform group-hover:!opacity-100 dark:bg-zinc-100"
          />
        </button>
      ))}
    </aside>
  )
}
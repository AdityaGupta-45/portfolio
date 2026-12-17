import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'

// Arrow cursor ka size: 1 = purana original size.
// 0.745 = dost ke cursor ke exact size ke barabar (500% zoom par naapkar nikala).
const S = 0.745

// Hover wale circle ka size (CSS px) aur andar/bahar ka ratio
const DOT_OUTER = 13.6 // bahar ka circle (dost ke circle ke barabar)
const DOT_RATIO = 0.715 // andar ka circle = bahar ka 71.5% (dost ke circle ke barabar)

// Arrow ka shape: 3 outer corners rounded (upar-left, right tip, neeche ka tip)
const ARROW_PATH =
  'M42.6 36.9 L86.5 50.5 Q98 54 86.9 58.5 L69.9 65.3 Q68 66 67.1 67.8 L58.7 85.3 Q53 97 49.1 84.6 L36.0 43.5 Q33 34 42.6 36.9Z'

// Light mode aur dark mode ke colors
const COLORS = {
  light: { outline: '#ffffff', fill: '#000000' },
  dark: { outline: '#000000', fill: '#ffffff' },
}

// In par cursor jaane par circle-dot dikhega
const CLICKABLE = [
  'a[href]',
  'button:not(:disabled)',
  '[role="button"]',
  '[role="switch"]',
  '[role="tab"]',
  '[role="link"]',
  '[role="menuitem"]',
  'summary',
  'label[for]',
  'select',
  'input[type="checkbox"]',
  'input[type="radio"]',
  'input[type="submit"]',
  'input[type="button"]',
  '.cursor-pointer',
  '[data-cursor="pointer"]',
].join(',')

// Text likhne wali jagah par asli text cursor rahega
const TEXT_FIELD =
  'input:not([type="checkbox"]):not([type="radio"]):not([type="submit"]):not([type="button"]), textarea, [contenteditable="true"]'

// In ke andar ka content alag page hota hai (jaise PDF viewer).
// Yahan custom cursor kaam nahi kar sakta, isliye asli cursor dikhayenge.
const FRAME = 'iframe, embed, object'

// Portfolio dark mode me hai ya nahi (Tailwind ki "dark" class se)
function readDark() {
  return (
    document.documentElement.classList.contains('dark') ||
    document.body.classList.contains('dark')
  )
}

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false)
  const [visible, setVisible] = useState(false)
  const [pressed, setPressed] = useState(false)
  const [hovering, setHovering] = useState(false)
  const [textMode, setTextMode] = useState(false)
  const [inFrame, setInFrame] = useState(false)
  const [isDark, setIsDark] = useState(readDark)

  const elRef = useRef<HTMLDivElement | null>(null)
  const pos = useRef({ x: -100, y: -100 })
  const target = useRef<Element | null>(null)
  const raf = useRef(0)
  const enabledRef = useRef(false)
  const visibleRef = useRef(false)
  const releaseTimer = useRef<number | undefined>(undefined)

  // Theme badalte hi cursor ke colors badal do
  useEffect(() => {
    const update = () => setIsDark(readDark())
    update()

    const observer = new MutationObserver(update)
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    })
    observer.observe(document.body, {
      attributes: true,
      attributeFilter: ['class'],
    })
    return () => observer.disconnect()
  }, [])

  // Cursor div mount hote hi uski position set kar do
  const attach = useCallback((el: HTMLDivElement | null) => {
    elRef.current = el
    if (el) {
      el.style.transform = `translate3d(${pos.current.x}px, ${pos.current.y}px, 0)`
    }
  }, [])

  useEffect(() => {
    // Har screen frame par sirf ek baar position + hover check hota hai
    const tick = () => {
      raf.current = 0
      const el = elRef.current
      if (el) {
        el.style.transform = `translate3d(${pos.current.x}px, ${pos.current.y}px, 0)`
      }

      const t = target.current
      const frame = !!t?.closest?.(FRAME)
      const overText = !frame && !!t?.closest?.(TEXT_FIELD)

      setInFrame(frame)
      setTextMode(overText)
      setHovering(!frame && !overText && !!t?.closest?.(CLICKABLE))
    }

    const schedule = () => {
      if (!raf.current) raf.current = requestAnimationFrame(tick)
    }

    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') {
        if (enabledRef.current) {
          enabledRef.current = false
          setEnabled(false)
        }
        return
      }
      if (!enabledRef.current) {
        enabledRef.current = true
        setEnabled(true)
      }
      if (!visibleRef.current) {
        visibleRef.current = true
        setVisible(true)
      }

      pos.current.x = e.clientX
      pos.current.y = e.clientY
      target.current = e.target as Element | null
      schedule()
    }

    // Mouse iframe me jaate hi parent page ko sirf ek "pointerover" milta hai
    // (target = iframe). Ussi se pata chalta hai ki cursor iframe me ghus gaya.
    const over = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      target.current = e.target as Element | null
      schedule()
    }

    const down = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      window.clearTimeout(releaseTimer.current)
      setPressed(true)
    }
    const up = () => {
      window.clearTimeout(releaseTimer.current)
      releaseTimer.current = window.setTimeout(() => setPressed(false), 120)
    }
    const leave = () => {
      visibleRef.current = false
      setVisible(false)
    }

    // pointerrawupdate: browser jitni tezi se mouse report kare, utni tezi se milta hai
    // (Chrome/Edge me). Baaki browsers me normal pointermove chalega.
    const hasRaw = 'onpointerrawupdate' in window
    if (hasRaw) {
      window.addEventListener('pointerrawupdate', move as EventListener, { passive: true })
    }
    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('pointerover', over, true)
    window.addEventListener('pointerdown', down)
    window.addEventListener('pointerup', up)
    document.documentElement.addEventListener('mouseleave', leave)

    return () => {
      window.clearTimeout(releaseTimer.current)
      if (raf.current) cancelAnimationFrame(raf.current)
      if (hasRaw) {
        window.removeEventListener('pointerrawupdate', move as EventListener)
      }
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerover', over, true)
      window.removeEventListener('pointerdown', down)
      window.removeEventListener('pointerup', up)
      document.documentElement.removeEventListener('mouseleave', leave)
    }
  }, [])

  // Asli cursor chhupa do (text fields aur iframe/PDF viewer ko chhodkar)
  useEffect(() => {
    if (!enabled) return
    const style = document.createElement('style')
    style.textContent = `
      html, html * { cursor: none !important; }
      input:not([type="checkbox"]):not([type="radio"]):not([type="submit"]):not([type="button"]),
      textarea,
      [contenteditable="true"] { cursor: text !important; }
      iframe, embed, object { cursor: auto !important; }
    `
    document.head.appendChild(style)
    return () => style.remove()
  }, [enabled])

  if (!enabled) return null

  const c = isDark ? COLORS.dark : COLORS.light
  const colorFade = 'fill 200ms, stroke 200ms'
  const shadow = isDark
    ? 'drop-shadow(0 1px 2px rgba(0,0,0,0.6))'
    : 'drop-shadow(0 1px 2px rgba(0,0,0,0.35))'

  // Arrow: S se scale hota hai
  const arrowSize = 32 * S
  const arrowOffset = -4.5 * S

  // Hover circle: center cursor ke point par
  const dotOffset = -DOT_OUTER / 2

  return createPortal(
    <div
      ref={attach}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[2147483647] transition-opacity duration-150"
      style={{
        opacity: visible && !textMode && !inFrame ? 1 : 0,
        willChange: 'transform',
      }}
    >
      {/* Normal cursor: arrow + outline (3 rounded corners) */}
      <svg
        width={arrowSize}
        height={arrowSize}
        viewBox="18 18 96 96"
        className="absolute"
        style={{
          left: arrowOffset,
          top: arrowOffset,
          transformOrigin: `${4.5 * S}px ${4.5 * S}px`,
          opacity: hovering ? 0 : 1,
          transform: `scale(${hovering ? 0.5 : pressed ? 0.92 : 1})`,
          transition: 'opacity 150ms, transform 150ms',
          filter: shadow,
        }}
      >
        <path
          d={ARROW_PATH}
          fill={c.outline}
          stroke={c.outline}
          strokeWidth="14"
          strokeLinejoin="round"
          style={{ transition: colorFade }}
        />
        <path
          d={ARROW_PATH}
          fill={c.fill}
          stroke={c.fill}
          strokeWidth="6"
          strokeLinejoin="round"
          style={{ transition: colorFade }}
        />
      </svg>

      {/* Clickable par: circle dot (bahar outline circle + andar fill circle) */}
      <svg
        width={DOT_OUTER}
        height={DOT_OUTER}
        viewBox="0 0 100 100"
        className="absolute"
        style={{
          left: dotOffset,
          top: dotOffset,
          opacity: hovering ? 1 : 0,
          transform: `scale(${hovering ? (pressed ? 0.85 : 1) : 0.5})`,
          transition: 'opacity 150ms, transform 150ms',
          filter: shadow,
        }}
      >
        <circle
          cx="50"
          cy="50"
          r="50"
          fill={c.outline}
          style={{ transition: colorFade }}
        />
        <circle
          cx="50"
          cy="50"
          r={50 * DOT_RATIO}
          fill={c.fill}
          style={{ transition: colorFade }}
        />
      </svg>
    </div>,
    document.body,
  )
}
import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type MouseEvent,
} from 'react'
import { createPortal } from 'react-dom'
import {
  useMotionValueEvent,
  useSpring,
} from 'framer-motion'
import { Vaso } from 'vaso'
import logoLight from '../assets/logo-light.svg'
import logoDark from '../assets/logo-dark.svg'
import CustomCursor from './CustomCursor'
import CustomScrollbar from './CustomScrollbar'

const links = [
  { label: 'Home', href: '#home' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
]

type Props = { dark: boolean; toggle: (e: MouseEvent<HTMLElement>) => void }

const SPRING = { stiffness: 300, damping: 24, mass: 0.9 }

function NavLinks({
  active,
  dark,
  headerEl,
  onNavClick,
}: {
  active: string
  dark: boolean
  headerEl: HTMLElement | null
  onNavClick: (e: MouseEvent<HTMLAnchorElement>, href: string) => void
}) {
  const itemRefs = useRef<Record<string, HTMLAnchorElement | null>>({})
  const activeRef = useRef(active)
  const placed = useRef(false)

  const x = useSpring(0, SPRING)
  const w = useSpring(0, SPRING)

  const [lens, setLens] = useState({ x: 0, w: 0, stretch: 0 })
  const [box, setBox] = useState({ top: 0, h: 40 })
  const [shown, setShown] = useState(false)

  const sync = () => {
    setLens({
      x: x.get(),
      w: w.get(),
      stretch: Math.min(36, Math.abs(x.getVelocity()) * 0.035),
    })
  }
  useMotionValueEvent(x, 'change', sync)
  useMotionValueEvent(w, 'change', sync)

  const measure = (instant: boolean) => {
    const el = itemRefs.current[activeRef.current]
    if (!el || !headerEl) return
    const r = el.getBoundingClientRect()
    const hr = headerEl.getBoundingClientRect()
    const left = r.left - hr.left
    setBox({ top: r.top - hr.top, h: r.height })
    if (instant || !placed.current) {
      x.jump(left)
      w.jump(r.width)
      placed.current = true
      setShown(true)
    } else {
      x.set(left)
      w.set(r.width)
    }
  }

  useLayoutEffect(() => {
    activeRef.current = active
    measure(false)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, headerEl])

  useEffect(() => {
    const onResize = () => measure(true)
    window.addEventListener('resize', onResize)
    document.fonts?.ready.then(onResize)
    return () => window.removeEventListener('resize', onResize)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [headerEl])

  const stretch = lens.stretch
  const lensW = lens.w + 12 + stretch
  const lensH = box.h + 12 - Math.min(6, stretch * 0.2)

  return (
    <>
      <ul className="hidden items-center gap-2 md:flex">
        {links.map((l) => (
          <li key={l.href}>
            <a
              ref={(el) => {
                itemRefs.current[l.href] = el
              }}
              href={l.href}
              onClick={(e) => onNavClick(e, l.href)}
              className={`relative block rounded-full px-5 py-2 text-base font-semibold transition-colors duration-200 ${
                active === l.href
                  ? 'text-black dark:text-white'
                  : 'text-[#6b7280] hover:text-black dark:hover:text-white'
              }`}
            >
              {l.label}
            </a>
          </li>
        ))}
      </ul>

      {headerEl &&
        shown &&
        lens.w > 0 &&
        createPortal(
          <Vaso
            width={lensW}
            height={lensH}
            radius={lensH / 2}
            depth={1.4 + stretch * 0.04}
            blur={0.1}
            dispersion={false}
            specular={0.6}
            style={{
              position: 'absolute',
              left: lens.x - 6 - stretch / 2,
              top: box.top + (box.h - lensH) / 2,
              pointerEvents: 'none',
              zIndex: 20,
              background: 'transparent',
              boxShadow: dark
                ? '0 6px 16px rgba(0,0,0,0.25)'
                : '0 6px 16px rgba(15,23,42,0.08)',
            }}
          />,
          headerEl,
        )}
    </>
  )
}

export default function Navbar({ dark, toggle }: Props) {
  const [active, setActive] = useState('#home')
  const [headerEl, setHeaderEl] = useState<HTMLElement | null>(null)
  const lockUntil = useRef(0)

  const handleScrollTop = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleNavClick = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    lockUntil.current = Date.now() + 900
    setActive(href)
    if (href === '#home') handleScrollTop(e)
  }

  useEffect(() => {
    const ids = links.map((l) => l.href.slice(1))
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null)
    if (!sections.length) return

    const onScroll = () => {
      if (Date.now() < lockUntil.current) return
      const line = window.innerHeight * 0.4
      let current = sections[0].id
      for (const s of sections) {
        if (s.getBoundingClientRect().top <= line) current = s.id
      }
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4
      if (atBottom) current = sections[sections.length - 1].id
      setActive('#' + current)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <CustomCursor />
     <CustomScrollbar />

      <header ref={setHeaderEl} className="sticky top-1 z-50">
        <nav className="nav-glass mx-2 mt-0 flex items-center justify-between rounded-md px-4 py-3 md:px-6">
          <a
            href="#home"
            onClick={handleScrollTop}
            className="flex h-11 items-center bg-transparent"
            aria-label="AG - Home"
          >
            <img src={logoLight} alt="AG logo" className="h-9 w-auto bg-transparent dark:hidden" />
            <img src={logoDark} alt="AG logo" className="hidden h-9 w-auto bg-transparent dark:block" />
          </a>

          <NavLinks
            active={active}
            dark={dark}
            headerEl={headerEl}
            onNavClick={handleNavClick}
          />

          {/* Compact Eclipse Liquid-Glass Theme Toggle Switch */}
          <button
            type="button"
            onClick={toggle}
            role="switch"
            aria-checked={dark}
            aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="ec-theme-switch focus:outline-none"
          >
            {/* Left Static Sun (shown in dark mode) */}
            <span className="ec-track-icon ec-track-sun" aria-hidden="true">
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
              </svg>
            </span>

            {/* Right Static Moon (shown in light mode) */}
            <span className="ec-track-icon ec-track-moon" aria-hidden="true">
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
              </svg>
            </span>

            {/* Sliding Liquid-Glass Thumb */}
            <span className="ec-thumb" aria-hidden="true">
              <span className="ec-thumb-specular" />
              {dark ? (
                <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor" className="relative z-10">
                  <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
                </svg>
              ) : (
                <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="relative z-10">
                  <circle cx="12" cy="12" r="4.5" stroke="none" />
                  <path d="M12 2.5v2M12 19.5v2M5.28 5.28l1.42 1.42M17.3 17.3l1.42 1.42M2.5 12h2M19.5 12h2M6.7 17.3l-1.42 1.42M18.72 5.28l-1.42 1.42" />
                </svg>
              )}
            </span>
          </button>
        </nav>
      </header>
    </>
  )
}
import { useEffect, useRef, useState, type MouseEvent } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Globe, X } from 'lucide-react'
import { projects, type Project } from '../data/projects'
import GithubIcon from './GithubIcon'
import Tooltip from './Tooltip'

const chip = 'glass rounded-md px-2.5 py-1 text-[12px] text-zinc-800 dark:text-zinc-200'

/* ---------- Photo with circular zoom lens ---------- */

const LENS = 146 // lens ka diameter (px)
const ZOOM = 2.5 // kitna zoom

function ZoomImage({ src, alt }: { src: string; alt: string }) {
  const box = useRef<HTMLDivElement>(null)
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null)

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    setPos({ x: e.clientX - r.left, y: e.clientY - r.top })
  }

  const w = box.current?.clientWidth ?? 0
  const h = box.current?.clientHeight ?? 0

  return (
    <div
      ref={box}
      className="relative h-60 w-full overflow-hidden rounded-t-[15px]"
      onMouseMove={onMove}
      onMouseLeave={() => setPos(null)}
    >
      <img src={src} alt={alt} className="h-full w-full object-cover object-top" />

      {pos && (
        <div
          className="pointer-events-none absolute overflow-hidden rounded-full bg-white"
          style={{ width: LENS, height: LENS, left: pos.x - LENS / 2, top: pos.y - LENS / 2 }}
        >
          <img
            src={src}
            alt=""
            className="absolute max-w-none object-cover object-top"
            style={{
              width: w * ZOOM,
              height: h * ZOOM,
              left: LENS / 2 - pos.x * ZOOM,
              top: LENS / 2 - pos.y * ZOOM,
            }}
          />
        </div>
      )}
    </div>
  )
}

/* ---------- Card ---------- */

function Card({ p, onOpen }: { p: Project; onOpen: () => void }) {
  const shown = p.tech.slice(0, 4)
  const extra = p.tech.length - shown.length

  return (
    <div className="glass-surface flex flex-col rounded-2xl">
      <ZoomImage src={p.image} alt={p.title} />

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between">
          <h3 className="text-2xl font-bold">{p.title}</h3>
          <div className="flex items-center gap-3 text-slate-700 dark:text-zinc-300">
            {p.live && (
              <Tooltip label="Live">
                <a href={p.live} target="_blank" rel="noreferrer" aria-label="Live">
                  <Globe className="h-6 w-6" />
                </a>
              </Tooltip>
            )}
            {p.github && (
              <Tooltip label="Source code">
                <a href={p.github} target="_blank" rel="noreferrer" aria-label="Source code">
                  <GithubIcon className="h-6 w-6" />
                </a>
              </Tooltip>
            )}
          </div>
        </div>

        <p className="mt-4 line-clamp-3 text-base leading-7 text-zinc-800 dark:text-zinc-300">
          {p.description}
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {shown.map((t) => (
            <span key={t} className={chip}>{t}</span>
          ))}
          {extra > 0 && <span className={chip}>+{extra}</span>}
        </div>

        {/* hover par jagah nahi badalta */}
        <button
          onClick={onOpen}
          className="mt-auto flex items-center gap-2 self-end pt-8 text-[14px] font-medium"
        >
          More details <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  )
}

/* ---------- Project popup ---------- */

function Modal({ p, onClose }: { p: Project; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  const btn =
    'glass-btn inline-flex items-center gap-2 rounded-md px-4 py-2 font-medium'

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="glass-surface relative max-h-[88vh] w-full max-w-[1100px] overflow-y-auto rounded-2xl p-8"
        initial={{ opacity: 0, y: 30, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 30, scale: 0.97 }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute right-6 top-6 flex h-9 w-9 items-center justify-center rounded-full border-2 border-zinc-800 dark:border-zinc-200"
        >
          <X className="h-5 w-5" />
        </button>

        <h3 className="text-3xl font-bold">{p.title}</h3>

        <img
          src={p.image}
          alt={p.title}
          className="mt-8 w-full rounded-xl object-cover shadow-md"
        />

        <p className="mt-8 text-lg leading-8 text-zinc-800 dark:text-zinc-300">
          {p.description}
        </p>

        <h4 className="mt-8 text-lg font-semibold">Technologies Used</h4>
        <div className="mt-3 flex flex-wrap gap-2">
          {p.tech.map((t) => (
            <span key={t} className="glass rounded-full px-4 py-2 text-[15px]">
              {t}
            </span>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          {p.live && (
            <a href={p.live} target="_blank" rel="noreferrer" className={btn}>
              <Globe className="h-5 w-5" /> Visit
            </a>
          )}
          {p.github && (
            <a href={p.github} target="_blank" rel="noreferrer" className={btn}>
              <GithubIcon className="h-5 w-5" /> Source Code
            </a>
          )}
        </div>

        <div className="mt-10 grid gap-10 md:grid-cols-2">
          <div>
            <h4 className="text-2xl font-semibold">Features</h4>
            <ul className="mt-4 list-disc space-y-2 pl-5 leading-7 text-zinc-800 dark:text-zinc-300">
              {p.features.map((f, i) => (
                <li key={i}>{f}</li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-2xl font-semibold">What I Learned</h4>
            <ul className="mt-4 list-disc space-y-2 pl-5 leading-7 text-zinc-800 dark:text-zinc-300">
              {p.learned.map((f, i) => (
                <li key={i}>{f}</li>
              ))}
            </ul>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

/* ---------- Section ---------- */

export default function Projects() {
  const [active, setActive] = useState<Project | null>(null)

  return (
    <section id="projects" className="border-t border-zinc-200 px-10 py-20 dark:border-zinc-800">
      <h2 className="text-4xl font-bold">My Projects</h2>
      <p className="mt-4 max-w-[600px] text-lg leading-7 text-zinc-800 dark:text-zinc-300">
        Here are some of the projects I'm proud of. Each one was a unique challenge and a great
        learning experience.
      </p>

      <div className="mt-12 grid gap-8 md:grid-cols-2">
        {projects.map((p) => (
          <motion.div
            key={p.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <Card p={p} onOpen={() => setActive(p)} />
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {active && <Modal p={active} onClose={() => setActive(null)} />}
      </AnimatePresence>
    </section>
  )
}
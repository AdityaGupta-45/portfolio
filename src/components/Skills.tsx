import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion, useMotionValue, useTransform } from 'framer-motion'
import {
  FileText, MessageSquare, PenTool, BarChart3, Workflow, Mic, AudioLines, Zap, Layers, Box,
} from 'lucide-react'
import { skillGroups, type IconKey, type Skill, type SkillGroup } from '../data/skills'

const iconMap: Record<IconKey, typeof Box> = {
  file: FileText,
  chat: MessageSquare,
  pen: PenTool,
  chart: BarChart3,
  workflow: Workflow,
  mic: Mic,
  audio: AudioLines,
  zap: Zap,
  layers: Layers,
}

/* Drag karte waqt in me se koi ek random aata hai */
const MESSAGES = [
  'Put me back!!',
  'Easy there, stranger!',
  'Oops! Not here!',
  'Drag me home',
  'Careful... I belong there',
  'Hey! Wrong place!',
  'Hey! I was comfy there!',
]
const randomMessage = () => MESSAGES[Math.floor(Math.random() * MESSAGES.length)]

/* ---- Drag feel settings (yahin se speed adjust karo) ---- */
const FOLLOW_RATE = 9 // chhota = aur slow/lazy follow, bada = tez follow
const RETURN_RATE = 8 // chhodne par wapas ghar jaane ki speed
const EDGE_PAD = 4 // screen edge se kitna andar rukega (px)
const clamp = (v: number, min: number, max: number) => Math.min(Math.max(v, min), Math.max(min, max))

function Logo({ skill }: { skill: Skill }) {
  const [failed, setFailed] = useState(false)

  // 1) Official brand logo (latest)
  if (skill.Icon) {
    const BrandIcon = skill.Icon
    return skill.dark ? (
      <BrandIcon className="h-4 w-4 shrink-0 text-zinc-900 dark:text-white" />
    ) : (
      <BrandIcon className="h-4 w-4 shrink-0" style={{ color: skill.color }} />
    )
  }

  // 2) Custom logo URL (jaise VS Code)
  if (skill.src && !failed) {
    return (
      <img
        src={skill.src}
        alt=""
        loading="lazy"
        draggable={false}
        onError={() => setFailed(true)}
        className="h-4 w-4 shrink-0 object-contain"
      />
    )
  }

  // 3) Official logo na ho to generic icon
  const Icon = skill.icon ? iconMap[skill.icon] : Box
  return <Icon className="h-4 w-4 shrink-0 text-zinc-700 dark:text-zinc-200" />
}

/* Glass chip ka look (placeholder aur dragged clone dono me same) */
function ChipBody({ skill, lifted }: { skill: Skill; lifted?: boolean }) {
  return (
    <div
      className="glass flex h-fit w-fit items-center gap-2 rounded-lg px-4 py-1.5 text-sm font-medium text-zinc-800 dark:text-zinc-100"
      style={{
        transition: 'box-shadow 0.3s ease',
        boxShadow: lifted
          ? '0 28px 50px -12px rgba(0,0,0,0.28), inset 0 1px 1px rgba(255,255,255,0.95)'
          : undefined,
      }}
    >
      <Logo skill={skill} />
      <span>{skill.name}</span>
    </div>
  )
}

/* ---------- Chip: poori website par kahin bhi slowly drag, chhodne par wapas ghar ---------- */

function Chip({ skill }: { skill: Skill }) {
  const holder = useRef<HTMLDivElement>(null)
  const tipEl = useRef<HTMLSpanElement | null>(null)

  const [active, setActive] = useState(false) // clone dikh raha hai
  const [held, setHeld] = useState(false) // mouse abhi dabaya hua hai
  const [away, setAway] = useState(false) // ghar se door aa gaya
  const [below, setBelow] = useState(false) // screen ke top par ho to popup neeche
  const [msg, setMsg] = useState(MESSAGES[2])

  // clone ki current (smooth) position + tilt
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const rot = useMotionValue(0)

  const size = useRef({ w: 0, h: 0 })
  const target = useRef({ x: 0, y: 0 })
  const grab = useRef({ dx: 0, dy: 0 })
  const mode = useRef<'idle' | 'drag' | 'return'>('idle')
  const raf = useRef(0)
  const last = useRef(0)
  const flags = useRef({ away: false, below: false })
  const cleanup = useRef<(() => void) | null>(null)

  /* Popup ko screen ke andar rakhna (left/right par katega nahi) */
  const tipX = useTransform(x, (v) => {
    const tw = tipEl.current?.offsetWidth ?? 140
    const ideal = size.current.w / 2 - tw / 2
    const vw = document.documentElement.clientWidth
    const abs = clamp(v + ideal, 6, vw - tw - 6)
    return abs - v
  })
  const arrowX = useTransform(tipX, (t) => size.current.w / 2 - t - 5)

  const stop = () => {
    cancelAnimationFrame(raf.current)
    raf.current = 0
  }

  const tick = (now: number) => {
    const dt = Math.min((now - last.current) / 1000, 0.05)
    last.current = now

    // Wapas jaate waqt ghar ki live position lo (scroll hua ho to bhi sahi)
    if (mode.current === 'return' && holder.current) {
      const r = holder.current.getBoundingClientRect()
      target.current = { x: r.left, y: r.top }
    }

    const rate = mode.current === 'return' ? RETURN_RATE : FOLLOW_RATE
    const k = 1 - Math.exp(-dt * rate)
    const cx = x.get()
    const cy = y.get()
    const nx = cx + (target.current.x - cx) * k
    const ny = cy + (target.current.y - cy) * k
    x.set(nx)
    y.set(ny)

    // Peeche rehne par halka sa tilt (natural feel)
    rot.set(clamp((target.current.x - nx) / 22, -9, 9))

    if (mode.current === 'drag' && holder.current) {
      const r = holder.current.getBoundingClientRect()
      const isAway = Math.hypot(nx - r.left, ny - r.top) > 6
      if (isAway !== flags.current.away) {
        flags.current.away = isAway
        setAway(isAway)
      }
      const isBelow = ny < 52
      if (isBelow !== flags.current.below) {
        flags.current.below = isBelow
        setBelow(isBelow)
      }
    }

    // Wapas ghar pahunch gaya?
    if (
      mode.current === 'return' &&
      Math.abs(target.current.x - nx) < 0.6 &&
      Math.abs(target.current.y - ny) < 0.6
    ) {
      mode.current = 'idle'
      rot.set(0)
      setActive(false)
      raf.current = 0
      return
    }

    raf.current = requestAnimationFrame(tick)
  }

  const startLoop = () => {
    stop()
    last.current = performance.now()
    raf.current = requestAnimationFrame(tick)
  }

  const onPointerDown = (e: React.PointerEvent) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return
    if (!holder.current || mode.current === 'drag') return
    e.preventDefault()

    const r = holder.current.getBoundingClientRect()
    size.current = { w: r.width, h: r.height }
    grab.current = { dx: e.clientX - r.left, dy: e.clientY - r.top }
    target.current = { x: r.left, y: r.top }
    x.set(r.left)
    y.set(r.top)
    rot.set(0)

    flags.current = { away: false, below: false }
    setAway(false)
    setBelow(false)
    setMsg(randomMessage())
    setActive(true)
    setHeld(true)
    mode.current = 'drag'
    document.body.style.userSelect = 'none'

    const onMove = (ev: PointerEvent) => {
      const vw = document.documentElement.clientWidth
      const vh = window.innerHeight
      // poori screen: left/right/top/bottom sab jagah, chip poora dikhega
      target.current = {
        x: clamp(ev.clientX - grab.current.dx, EDGE_PAD, vw - size.current.w - EDGE_PAD),
        y: clamp(ev.clientY - grab.current.dy, EDGE_PAD, vh - size.current.h - EDGE_PAD),
      }
    }
    const onUp = () => {
      detach()
      mode.current = 'return'
      flags.current.away = false
      setHeld(false)
      setAway(false)
      startLoop()
    }
    const detach = () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
      window.removeEventListener('pointercancel', onUp)
      document.body.style.userSelect = ''
      cleanup.current = null
    }
    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp)
    window.addEventListener('pointercancel', onUp)
    cleanup.current = detach

    startLoop()
  }

  useEffect(
    () => () => {
      stop()
      cleanup.current?.()
    },
    [],
  )

  return (
    <>
      {/* Ghar: layout me jagah bani rehti hai, drag ke time khali dikhta hai */}
      <div
        ref={holder}
        onPointerDown={onPointerDown}
        title="Drag me"
        style={{ opacity: active ? 0 : 1, touchAction: 'none' }}
        className={`relative h-fit w-fit select-none ${held ? 'cursor-grabbing' : 'cursor-grab'}`}
      >
        <ChipBody skill={skill} />
      </div>

      {/* Dragged clone: body me portal => koi parent overflow isse kaat nahi sakta */}
      {active &&
        createPortal(
          <motion.div
            style={{
              position: 'fixed',
              left: 0,
              top: 0,
              x,
              y,
              zIndex: 9999,
              pointerEvents: 'none',
              width: size.current.w,
              height: size.current.h,
            }}
          >
            <motion.div
              initial={{ scale: 1 }}
              animate={{ scale: held ? 1.08 : 1 }}
              transition={{ type: 'spring', stiffness: 220, damping: 20 }}
              style={{ rotate: rot, transformOrigin: '50% 50%' }}
              className="cursor-grabbing"
            >
              <ChipBody skill={skill} lifted={held} />
            </motion.div>

            {/* Neela popup */}
            <AnimatePresence>
              {held && away && (
                <motion.span
                  key="popup"
                  ref={tipEl}
                  role="status"
                  initial={{ opacity: 0, y: below ? -8 : 8, scale: 0.85 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: below ? -6 : 6, scale: 0.9 }}
                  transition={{ type: 'spring', stiffness: 170, damping: 20, mass: 0.8 }}
                  style={{
                    x: tipX,
                    position: 'absolute',
                    left: 0,
                    ...(below ? { top: '100%', marginTop: 12 } : { bottom: '100%', marginBottom: 12 }),
                  }}
                  className="pointer-events-none whitespace-nowrap rounded-[5px] bg-[#2c7cff] px-2.5 py-[3px] text-xs font-semibold leading-4 text-white shadow-md"
                >
                  {msg}
                  <motion.span
                    style={{ x: arrowX, position: 'absolute', left: 0 }}
                    className={`h-0 w-0 border-x-[5px] border-x-transparent ${
                      below
                        ? 'bottom-full border-b-[6px] border-b-[#2c7cff]'
                        : 'top-full border-t-[6px] border-t-[#2c7cff]'
                    }`}
                  />
                </motion.span>
              )}
            </AnimatePresence>
          </motion.div>,
          document.body,
        )}
    </>
  )
}

/* ---------- Group ---------- */

function Group({ group, index }: { group: SkillGroup; index: number }) {
  return (
    <motion.div
      className="relative"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45, delay: index * 0.04 }}
    >
      <h3 className="text-2xl font-medium">{group.title}</h3>
      <div className="mt-4 flex flex-wrap gap-2.5">
        {group.skills.map((s) => (
          <Chip key={s.name} skill={s} />
        ))}
      </div>
    </motion.div>
  )
}

/* ---------- Section ---------- */

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative isolate overflow-hidden border-t border-zinc-200 px-10 py-20 dark:border-zinc-800"
    >
      {/* background blobs */}
      <div className="blob -left-10 top-20 h-64 w-64 bg-sky-400" />
      <div className="blob right-0 top-1/3 h-72 w-72 bg-fuchsia-400" style={{ animationDelay: '-4s' }} />
      <div className="blob bottom-10 left-1/3 h-64 w-64 bg-amber-300" style={{ animationDelay: '-8s' }} />

      <div className="relative z-10">
        <h2 className="text-4xl font-bold">Skills</h2>
        <p className="mt-4 max-w-[620px] text-lg leading-7 text-zinc-800 dark:text-zinc-300">
          From frontend frameworks to backend databases, dev tools, machine learning, and LLM
          orchestration.
        </p>

        <div className="mt-12 space-y-10">
          {skillGroups.map((group, gi) => (
            <Group key={group.title} group={group} index={gi} />
          ))}
        </div>
      </div>
    </section>
  )
}
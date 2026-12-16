import { useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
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

/* ---------- Chip: dabake kheencho, chhodne par wapas ghar ---------- */

function Chip({ skill, onLift }: { skill: Skill; onLift: (v: boolean) => void }) {
  const timer = useRef<number | undefined>(undefined)
  const [dragging, setDragging] = useState(false)
  const [away, setAway] = useState(false)
  const [msg, setMsg] = useState(MESSAGES[2])

  return (
    <motion.div
      drag
      dragSnapToOrigin
      dragMomentum={false}
      onDragStart={() => {
        window.clearTimeout(timer.current)
        setDragging(true)
        setMsg(randomMessage())
        onLift(true)
      }}
      onDrag={(_, info) => setAway(Math.hypot(info.offset.x, info.offset.y) > 12)}
      onDragEnd={() => {
        setDragging(false)
        setAway(false)
        // wapas jaate waqt bhi chip upar rahe
        timer.current = window.setTimeout(() => onLift(false), 500)
      }}
      whileDrag={{ scale: 1.06 }}
      title="Drag me"
      style={{ zIndex: dragging ? 50 : 0 }}
      className={`relative h-fit w-fit select-none ${dragging ? 'cursor-grabbing' : 'cursor-grab'}`}
    >
      {/* Glass chip (exact 6px 16px padding, rounded-lg, 33.6px height) */}
      <div
        className="glass flex h-fit w-fit items-center gap-2 rounded-lg px-4 py-1.5 text-sm font-medium text-zinc-800 dark:text-zinc-100"
        style={{
          transition: 'box-shadow 0.25s ease',
          boxShadow: dragging
            ? '0 28px 50px -12px rgba(0,0,0,0.28), inset 0 1px 1px rgba(255,255,255,0.95)'
            : undefined,
        }}
      >
        <Logo skill={skill} />
        <span>{skill.name}</span>
      </div>

      {/* Neela popup */}
      <AnimatePresence>
        {dragging && away && (
          <motion.span
            key="popup"
            role="status"
            initial={{ opacity: 0, x: '-50%', y: 8, scale: 0.8 }}
            animate={{ opacity: 1, x: '-50%', y: 0, scale: 1 }}
            exit={{ opacity: 0, x: '-50%', y: 6, scale: 0.85 }}
            transition={{ type: 'spring', stiffness: 500, damping: 28 }}
            className="pointer-events-none absolute bottom-full left-1/2 mb-[37px] whitespace-nowrap rounded-[5px] bg-[#2c7cff] px-2.5 py-[3px] text-xs font-semibold leading-4 text-white shadow-md"
          >
            {msg}
            <span className="absolute left-1/2 top-full h-0 w-0 -translate-x-1/2 border-x-[5px] border-t-[6px] border-x-transparent border-t-[#2c7cff]" />
          </motion.span>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

/* ---------- Group: drag ke waqt poora group doosre groups ke upar aata hai ---------- */

function Group({ group, index }: { group: SkillGroup; index: number }) {
  const [lifted, setLifted] = useState(false)

  return (
    <motion.div
      className="relative"
      style={{ zIndex: lifted ? 40 : 0 }}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45, delay: index * 0.04 }}
    >
      <h3 className="text-2xl font-medium">{group.title}</h3>
      <div className="mt-4 flex flex-wrap gap-2.5">
        {group.skills.map((s) => (
          <Chip key={s.name} skill={s} onLift={setLifted} />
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
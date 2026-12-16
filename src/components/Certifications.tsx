import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Award, ExternalLink, X } from 'lucide-react'
import { certificates, type Certificate } from '../data/certifications'

type IconKey = Certificate['icon']

/* ---------- Colourful logos ---------- */

// Git, Java, Python: colourful SVG logos (koi image file import nahi karni)
const DEVICON = 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons'
const logos: Partial<Record<IconKey, string>> = {
  git: `${DEVICON}/git/git-original.svg`,
  java: `${DEVICON}/java/java-original.svg`,
  python: `${DEVICON}/python/python-original.svg`,
}

// Skill Enhancement Day: colourful graduation cap
function SkillDayIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
      <path d="M5.5 11.2v4.3c0 1.6 3 3 6.5 3s6.5-1.4 6.5-3v-4.3L12 14.6 5.5 11.2z" fill="#2563eb" />
      <path d="M12 3 1.5 8.5 12 14l10.5-5.5L12 3z" fill="#7c3aed" />
      <path d="M12 3 1.5 8.5 12 14V3z" fill="#8b5cf6" />
      <path d="M21 9.2v6" stroke="#f59e0b" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="21" cy="17" r="1.4" fill="#f59e0b" />
    </svg>
  )
}

// Mathematics Quiz: colourful calculator
function MathIcon() {
  const keys = [
    ['#f97316', '#facc15', '#f43f5e'],
    ['#34d399', '#38bdf8', '#a78bfa'],
    ['#fb7185', '#fde047', '#4ade80'],
  ]
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
      <rect x="4" y="2" width="16" height="20" rx="3" fill="#2563eb" />
      <rect x="6.5" y="4.5" width="11" height="4.5" rx="1" fill="#bbf7d0" />
      {keys.map((row, r) =>
        row.map((color, c) => (
          <rect
            key={`${r}-${c}`}
            x={6.5 + c * 4}
            y={11 + r * 3.6}
            width="3"
            height="2.6"
            rx="0.8"
            fill={color}
          />
        )),
      )}
    </svg>
  )
}

function CertLogo({ icon }: { icon: IconKey }) {
  const [failed, setFailed] = useState(false)

  if (icon === 'school') return <SkillDayIcon />
  if (icon === 'math') return <MathIcon />
  if (failed) return <Award className="h-6 w-6 text-zinc-600" />

  return (
    <img
      src={logos[icon]}
      alt=""
      loading="lazy"
      onError={() => setFailed(true)}
      className="h-6 w-6 object-contain"
    />
  )
}

/* ---------- Card ---------- */

function Card({ c, onView }: { c: Certificate; onView: () => void }) {
  return (
    <div className="glass-surface rounded-3xl p-6">
      {/* band card ki height saare cards me barabar */}
      <div className="md:min-h-[276px]">
        <div className="flex items-start gap-4">
          {/* logo tile hamesha safed rehta hai, taaki rang dark mode me bhi dikhein */}
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-zinc-200 bg-white shadow-sm dark:border-zinc-600">
            <CertLogo icon={c.icon} />
          </div>

          <div className="flex-1">
            <h3 className="text-[20px] font-semibold leading-snug">{c.title}</h3>
            <p className="mt-1 text-[14px] text-zinc-600 dark:text-zinc-400">
              {c.org} • {c.detail}
            </p>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {c.chips.map((t) => (
            <span
              key={t}
              className="glass rounded-md px-3 py-1 text-[12px] font-semibold text-zinc-700 dark:text-zinc-200"
            >
              {t}
            </span>
          ))}
        </div>

        <p className="mt-4 text-[14px] leading-6 text-zinc-600 dark:text-zinc-400">{c.description}</p>

        <button
          onClick={onView}
          className="mt-4 block text-[14px] text-blue-600 hover:underline dark:text-blue-400"
        >
          View certificate
        </button>
      </div>
    </div>
  )
}

/* ---------- Certificate popup ---------- */

function Viewer({ c, onClose }: { c: Certificate; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="glass-surface flex h-[85vh] w-full max-w-[900px] flex-col overflow-hidden rounded-2xl"
        initial={{ opacity: 0, y: 30, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 30, scale: 0.97 }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-zinc-200/70 px-5 py-3 dark:border-zinc-700/70">
          <h3 className="truncate text-lg font-semibold">{c.title}</h3>
          <div className="flex shrink-0 items-center gap-4">
            <a
              href={c.file}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-600 hover:underline dark:text-blue-400"
            >
              <ExternalLink className="h-4 w-4" /> Open in new tab
            </a>
            <button
              onClick={onClose}
              aria-label="Close"
              className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-zinc-800 dark:border-zinc-200"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <iframe
          src={`${c.file}#view=FitH`}
          title={c.title}
          className="w-full flex-1 bg-zinc-100 dark:bg-zinc-800"
        />
      </motion.div>
    </motion.div>
  )
}

/* ---------- Section ---------- */

export default function Certifications() {
  const [active, setActive] = useState<Certificate | null>(null)

  return (
    <section id="certifications" className="px-10 pb-20">
      <h2 className="text-[30px] font-bold">Certifications & Programs</h2>
      <p className="mt-3 text-base text-zinc-700 dark:text-zinc-300">
        Selected professional programs and coursework.
      </p>

      <div className="mt-10 grid items-start gap-6 md:grid-cols-2">
        {certificates.map((c, i) => (
          <motion.div
            key={c.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: (i % 2) * 0.08 }}
          >
            <Card c={c} onView={() => setActive(c)} />
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {active && <Viewer c={active} onClose={() => setActive(null)} />}
      </AnimatePresence>
    </section>
  )
}
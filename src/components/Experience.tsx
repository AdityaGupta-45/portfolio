import { useState } from 'react'
import { motion } from 'framer-motion'
import { Briefcase, ChevronUp, Globe } from 'lucide-react'
import { FaGithub } from 'react-icons/fa6'
import { experience, type ExperienceItem } from '../data/experience'
import MaincraftsLogo from './MaincraftsLogo'

function Card({ item }: { item: ExperienceItem }) {
  // Shuru me band (collapsed). Arrow dabane par khulta hai.
  const [open, setOpen] = useState(false)
  const isMaincrafts = item.company === 'Maincrafts Technology'

  return (
    <div className="glass-surface rounded-3xl p-6">
      {/* Top row */}
      <div className="flex items-start gap-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-600">
          {isMaincrafts ? (
            <MaincraftsLogo className="h-7 w-7" />
          ) : (
            <Briefcase className="h-5 w-5 text-zinc-900" />
          )}
        </div>

        <div className="flex-1">
          <h3 className="text-[20px] font-bold">{item.title}</h3>
          <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-[14px] text-zinc-600 dark:text-zinc-400">
            <span>
              {item.type} • {item.company}
            </span>
            <span className="h-1 w-1 rounded-full bg-zinc-500 dark:bg-zinc-400" />
            <span className="rounded bg-zinc-200 px-2 py-0.5 text-[12px] dark:bg-zinc-800">
              {item.location}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-4 text-zinc-600 dark:text-zinc-400">
          {item.github && (
            <a href={item.github} target="_blank" rel="noreferrer" aria-label="GitHub">
              <FaGithub className="h-5 w-5 hover:text-zinc-900 dark:hover:text-white" />
            </a>
          )}
          {item.live && (
            <a href={item.live} target="_blank" rel="noreferrer" aria-label="Live">
              <Globe className="h-5 w-5 hover:text-zinc-900 dark:hover:text-white" />
            </a>
          )}
          <button
            onClick={() => setOpen(!open)}
            aria-label="Toggle details"
            aria-expanded={open}
          >
            <ChevronUp
              className={`h-5 w-5 transition-transform ${open ? '' : 'rotate-180'}`}
            />
          </button>
        </div>
      </div>

      {/* Collapsible body */}
      {open && (
        <div className="mt-5 border-t border-zinc-200/70 pt-5 dark:border-zinc-700/70">
          <p className="text-[14px] font-semibold">{item.heading}</p>

          <ul className="mt-4 space-y-3">
            {item.bullets.map((b, i) => (
              <li
                key={i}
                className="flex gap-3 text-[14px] leading-6 text-zinc-700 dark:text-zinc-300"
              >
                <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-zinc-400" />
                <span>{b}</span>
              </li>
            ))}
          </ul>

          {item.tech.length > 0 && (
            <>
              <p className="mt-6 text-sm font-medium uppercase tracking-wider text-zinc-500">
                Technologies
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {item.tech.map((t) => (
                  <span
                    key={t}
                    className="glass rounded-md px-3 py-1.5 text-[12px] font-semibold"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </>
          )}
        </div>
      )}
    </div>
  )
}

export default function Experience() {
  return (
    <section id="experience" className="border-t border-zinc-200 px-10 py-20 dark:border-zinc-800">
      <h2 className="text-4xl font-bold">Experience</h2>
      <p className="mt-3 text-lg text-zinc-700 dark:text-zinc-300">
        My professional journey and hands-on experience
      </p>

      <div className="mt-12 space-y-10">
        {experience.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="grid gap-4 md:grid-cols-[170px_12px_1fr] md:gap-x-0"
          >
            {/* Date (left) */}
            <div className="md:pr-1 md:pt-0.5 md:text-right">
              <p className="text-[14px] font-bold">{item.date}</p>
              <p className="text-[12px] text-zinc-500">{item.location}</p>
            </div>

            {/* Timeline: circle "Remote" ke bilkul right me, line card ke hisaab se */}
            <div className="relative hidden md:block">
              <span className="absolute bottom-10 left-1/2 top-1.5 w-px -translate-x-1/2 bg-zinc-300 dark:bg-zinc-700" />
              <span className="absolute left-1/2 top-7 h-3 w-3 -translate-x-1/2 rounded-full border-2 border-zinc-900 bg-white dark:border-zinc-100 dark:bg-zinc-950" />
            </div>

            {/* Card (right) */}
            <div className="md:ml-[18px]">
              <Card item={item} />
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
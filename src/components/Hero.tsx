import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { FileText, Send } from 'lucide-react'
import { lightAvatar, darkAvatar, hasDarkAvatar } from '../data/avatars'
import { profile } from '../data/profile'
import SocialIcons from './SocialIcons'
import LocationTime from './LocationTime'

export default function Hero() {
  const [showTip, setShowTip] = useState(false)

  const btn =
    'hero-border-btn relative inline-flex h-9 items-center gap-2 overflow-hidden rounded-md bg-white px-3.5 text-base font-medium text-zinc-900 shadow-[0_1px_2.5px_rgba(0,0,0,0.95)] transition-colors duration-300 hover:bg-zinc-100 dark:bg-zinc-950 dark:text-zinc-100 dark:shadow-[0_1px_2.5px_rgba(255,255,255,0.95)] dark:hover:bg-zinc-900'

  return (
    <section id="home" className="px-10 pb-9 pt-2">
      <motion.div
        className="flow-root"
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Avatar */}
        <div className="relative mb-4 h-32 w-32">
          <div className="h-full w-full overflow-hidden rounded-full bg-white dark:bg-[#d9dbdd]">
            <img
              src={lightAvatar}
              alt={profile.fullName}
              className="block h-full w-full object-cover object-top dark:hidden"
            />

            <img
              src={darkAvatar}
              alt={profile.fullName}
              className={`hidden h-full w-full object-cover object-top dark:block ${hasDarkAvatar ? '' : 'mix-blend-multiply'}`}
            />
          </div>

          {/* Online status */}
          <span
            className="absolute bottom-6 right-2 h-3 w-3"
            onMouseEnter={() => setShowTip(true)}
            onMouseLeave={() => setShowTip(false)}
          >
            <span className="absolute -inset-2" />

            <motion.span
              animate={{
                backgroundColor: ['#10b981', '#6ee7b7', '#10b981'],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="block h-full w-full rounded-full border border-[#eeeeee] dark:border-zinc-700"
            />

            <AnimatePresence>
              {showTip && (
                <motion.span
                  role="tooltip"
                  initial={{ opacity: 0, x: -4, y: '-50%' }}
                  animate={{ opacity: 1, x: 0, y: '-50%' }}
                  exit={{ opacity: 0, x: -4, y: '-50%' }}
                  transition={{ duration: 0.15 }}
                  className="pointer-events-none absolute left-full top-1/2 z-20 ml-3 w-[211px] rounded-lg bg-[#383838] px-3 py-1 text-base font-normal leading-[22px] text-white shadow-md"
                >
                  Open to SDE and AI/ML Internships
                  <span className="absolute -left-[3.5px] top-1/2 h-[7px] w-[7px] -translate-y-1/2 rotate-45 bg-[#383838]" />
                </motion.span>
              )}
            </AnimatePresence>
          </span>
        </div>

        {/* Heading - 36px Single Line + Smooth Left-to-Right Soft Wipe Reveal */}
        <h1 className="text-[36px] font-bold leading-tight tracking-tight lg:whitespace-nowrap">
          Hey, I&apos;m {profile.name} -{' '}
          <motion.span
            className="inline text-zinc-500"
            initial={{
              maskImage:
                'linear-gradient(90deg, #000 0%, rgba(0,0,0,0) 0%)',
              opacity: 0.4,
            }}
            animate={{
              maskImage:
                'linear-gradient(90deg, #000 100%, rgba(0,0,0,0) 125%)',
              opacity: 1,
            }}
            transition={{
              duration: 1.8,
              delay: 0.15,
              ease: [0.25, 0.1, 0.25, 1],
            }}
          >
            An AI &amp; Data Science developer.
          </motion.span>
        </h1>

        {/* Intro paragraphs */}
        <div className="mt-2.5 space-y-3 text-[17px] leading-normal text-zinc-800 dark:text-zinc-300">
          {profile.intro.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>

        {/* Location + socials */}
        <div className="mt-9 flex flex-wrap items-center justify-between gap-4">
          <LocationTime />

          <SocialIcons />
        </div>

        {/* Buttons */}
        <div className="mt-3.5 flex flex-wrap gap-3.5">
          <a href="/resume.pdf" target="_blank" rel="noreferrer" className={btn}>
            <svg
              aria-hidden="true"
              className="hero-border-svg pointer-events-none absolute inset-0 h-full w-full"
            >
              <rect
                x="0"
                y="0"
                width="100%"
                height="100%"
                rx="6"
                pathLength="1"
              />
            </svg>
            <FileText className="relative z-10 h-4 w-4" />
            <span className="relative z-10">Resume</span>
          </a>

          <a href="#contact" className={btn}>
            <svg
              aria-hidden="true"
              className="hero-border-svg pointer-events-none absolute inset-0 h-full w-full"
            >
              <rect
                x="0"
                y="0"
                width="100%"
                height="100%"
                rx="6"
                pathLength="1"
              />
            </svg>
            <Send className="relative z-10 h-4 w-4" />
            <span className="relative z-10">Get in touch</span>
          </a>
        </div>
      </motion.div>
    </section>
  )
}
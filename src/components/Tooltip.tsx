import { useState, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

export default function Tooltip({ label, children }: { label: string; children: ReactNode }) {
  const [show, setShow] = useState(false)

  return (
    <span
      className="relative inline-flex"
      onMouseEnter={() => setShow(true)}
      onMouseLeave={() => setShow(false)}
      onFocus={() => setShow(true)}
      onBlur={() => setShow(false)}
    >
      {children}

      <AnimatePresence>
        {show && (
          <motion.span
            role="tooltip"
            initial={{ opacity: 0, y: 6, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: 4, x: '-50%' }}
            transition={{ duration: 0.15 }}
            className="pointer-events-none absolute bottom-full left-1/2 z-[60] mb-[18px] whitespace-nowrap rounded-lg bg-zinc-700 px-2.5 py-1 text-sm font-normal leading-5 text-white shadow-md dark:bg-zinc-100 dark:text-zinc-900"
          >
            {label}
            <span className="absolute -bottom-1 left-1/2 h-2 w-2 -translate-x-1/2 rotate-45 bg-zinc-700 dark:bg-zinc-100" />
          </motion.span>
        )}
      </AnimatePresence>
    </span>
  )
}
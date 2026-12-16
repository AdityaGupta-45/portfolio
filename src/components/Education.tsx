import { motion } from 'framer-motion'
import { education } from '../data/education'

export default function Education() {
  return (
    <section id="education" className="px-10 pb-20">
      <h2 className="text-[30px] font-bold">Education</h2>

      <div className="mt-8 space-y-7">
        {education.map((e, i) => (
          <motion.div
            key={e.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: i * 0.05 }}
            className="border-l-2 border-zinc-300 pl-5 dark:border-zinc-700"
          >
            <h3 className="text-xl font-semibold">{e.title}</h3>

            <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-[14px] text-zinc-600 dark:text-zinc-400">
              <span>
                {e.institute} • {e.city}
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-zinc-400" />
              <span>{e.years}</span>
            </div>

            <p className="mt-2 text-[14px] font-semibold text-zinc-700 dark:text-zinc-300">
              {e.score}
            </p>

            {e.coursework && (
              <p className="mt-3 text-[14px] leading-6 text-zinc-500 dark:text-zinc-400">
                {e.coursework}
              </p>
            )}
          </motion.div>
        ))}
      </div>
    </section>
  )
}
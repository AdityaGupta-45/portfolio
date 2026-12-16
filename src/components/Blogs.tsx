import { motion } from 'framer-motion'
import { ArrowRight, CalendarDays, Clock } from 'lucide-react'
import { blogs, type Blog } from '../data/blogs'

function BlogCard({ b, index }: { b: Blog; index: number }) {
  const shown = b.tags.slice(0, 4)
  const extra = b.tags.length - shown.length

  const tag =
    'inline-flex items-center rounded-md bg-slate-200/80 px-2.5 py-1 text-xs font-medium text-slate-700 dark:bg-neutral-800 dark:text-neutral-300'

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45, delay: (index % 2) * 0.08 }}
      className="flex h-full flex-col rounded-xl border border-neutral-200 bg-gray-100 p-5 shadow-sm dark:border-neutral-800 dark:bg-neutral-900"
    >
      {b.featured && (
        <span className="mb-4 inline-block self-start rounded-md bg-blue-500 px-3 py-1 text-xs font-semibold text-white">
          Featured
        </span>
      )}

      <h3 className="text-2xl font-bold leading-tight text-slate-900 dark:text-neutral-100">
        {b.title}
      </h3>

      <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-neutral-400">
        {b.description}
      </p>

      <div className="mt-6 flex flex-wrap gap-2">
        {shown.map((t) => (
          <span key={t} className={tag}>
            {t}
          </span>
        ))}
        {extra > 0 && <span className={tag}>+{extra}</span>}
      </div>

      <div className="mt-auto pt-6">
        <div className="flex items-center justify-between gap-3 border-t border-slate-300 pt-6 text-sm text-slate-500 dark:border-neutral-700 dark:text-neutral-400">
          <span className="inline-flex items-center gap-2">
            <CalendarDays className="h-4 w-4" />
            {b.date}
          </span>
          <span className="inline-flex items-center gap-2">
            <Clock className="h-4 w-4" />
            {b.readTime}
          </span>
          <a
            href={b.url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 transition hover:text-slate-900 dark:hover:text-neutral-100"
          >
            Read Article <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </motion.article>
  )
}

export default function Blogs() {
  return (
    <section id="blogs" className="border-t border-zinc-200 px-10 py-20 dark:border-zinc-800">
      <h2 className="text-4xl font-bold">Blogs</h2>
      <p className="mt-3 text-lg text-zinc-800 dark:text-zinc-300">
        Thoughts, insights, and experiences from my learning journey
      </p>

      <div className="mt-10 grid gap-10 md:grid-cols-2">
        {blogs.map((b, i) => (
          <BlogCard key={b.url} b={b} index={i} />
        ))}
      </div>
    </section>
  )
}
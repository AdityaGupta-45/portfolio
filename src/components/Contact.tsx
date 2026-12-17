import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { CalendarDays, Check, Copy, Send } from 'lucide-react'
import { lightAvatar } from '../data/avatars'
import { profile } from '../data/profile'
import SocialIcons from './SocialIcons'

const CAL_URL = 'https://cal.com/aditya.gupta/30min?user=aditya.gupta&overlayCalendar=true'
const ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_KEY as string | undefined

const SUBJECTS = [
  {
    label: 'A project idea',
    placeholder: "Hey Aditya, I've got this idea for...",
  },
  {
    label: 'Freelance work',
    placeholder: "Hey Aditya, we're building... and could use a hand with...",
  },
  {
    label: 'A full-time role',
    placeholder: "Hey Aditya, we're hiring for... and your work on... caught my eye.",
  },
  {
    label: 'Just saying hi',
    placeholder: 'Hey Aditya, just wanted to say...',
  },
]

const rowLabel = 'w-[68px] shrink-0 text-sm font-light text-neutral-400'
const rowBorder = 'border-b border-neutral-200 dark:border-neutral-700'

type Status = 'idle' | 'sending' | 'sent' | 'error'

export default function Contact() {
  const email = profile.links.email.replace('mailto:', '')
  const [active, setActive] = useState(0)
  const [name, setName] = useState('')
  const [senderEmail, setSenderEmail] = useState('')
  const [message, setMessage] = useState('')
  const [trap, setTrap] = useState('') // spam bots ke liye chhupa field
  const [status, setStatus] = useState<Status>('idle')
  const [errorMsg, setErrorMsg] = useState('')
  const [copied, setCopied] = useState(false)

  const textRef = useRef<HTMLTextAreaElement>(null)
  const emailRef = useRef<HTMLInputElement>(null)
  const resetTimer = useRef<number | undefined>(undefined)

  useEffect(() => {
    return () => window.clearTimeout(resetTimer.current)
  }, [])

  async function copyEmail() {
    let ok = false

    try {
      await navigator.clipboard.writeText(email)
      ok = true
    } catch {
      // fallback agar clipboard API na chale
      try {
        const temp = document.createElement('textarea')
        temp.value = email
        temp.style.position = 'fixed'
        temp.style.opacity = '0'
        document.body.appendChild(temp)
        temp.select()
        ok = document.execCommand('copy')
        document.body.removeChild(temp)
      } catch {
        ok = false
      }
    }

    if (ok) {
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2400)
    }
  }

  // Backup: agar form fail ho jaye to visitor mail app se bhej sake
  function openMailApp() {
    const subject = `${SUBJECTS[active].label}${name.trim() ? ` – ${name.trim()}` : ''}`
    const body = message.trim()
      ? `${message.trim()}${name.trim() ? `\n\n— ${name.trim()}` : ''}`
      : ''

    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  }

  async function send() {
    if (status === 'sending') return

    // Spam bot ne chhupa field bhara to chup chaap "sent" dikha do
    if (trap) {
      setStatus('sent')
      return
    }

    if (!message.trim()) {
      textRef.current?.focus()
      return
    }

    if (!/^\S+@\S+\.\S+$/.test(senderEmail.trim())) {
      setErrorMsg('Please add a valid email so I can reply.')
      setStatus('error')
      emailRef.current?.focus()
      return
    }

    if (!ACCESS_KEY) {
      setErrorMsg('The form is not set up yet.')
      setStatus('error')
      return
    }

    setStatus('sending')
    setErrorMsg('')

    const visitorName = name.trim() || 'Not given'
    const visitorEmail = senderEmail.trim()

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          // Subject aur sender naam har baar same => Gmail filter pakka lagega, spam kam hoga
          subject: `Portfolio message: ${SUBJECTS[active].label}`,
          from_name: 'Portfolio Contact Form',
          // Reply seedha visitor ko jayega
          replyto: visitorEmail,
          name: visitorName,
          email: visitorEmail,
          // Visitor ki details message ke andar
          message: `From: ${visitorName} (${visitorEmail})\nTopic: ${SUBJECTS[active].label}\n\n${message.trim()}`,
        }),
      })
      const data = await res.json()

      if (!res.ok || !data.success) {
        throw new Error(data.message || 'Something went wrong.')
      }

      setStatus('sent')
      setName('')
      setSenderEmail('')
      setMessage('')

      window.clearTimeout(resetTimer.current)
      resetTimer.current = window.setTimeout(() => setStatus('idle'), 6000)
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Could not send. Please try again.')
      setStatus('error')
    }
  }

  return (
    <section
      id="contact"
      className="border-t border-zinc-200 px-10 py-20 dark:border-zinc-800"
      style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
    >
      <h2 className="text-4xl font-bold">Get In Touch!</h2>

      <p className="mt-3 text-lg text-zinc-800 dark:text-zinc-300">
        Hiring, collaborating, or just want to connect? I'd love to hear from you.
      </p>

      {/* Mail window */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="relative mt-10 overflow-hidden rounded-[14px] border border-neutral-200 bg-white shadow-[0_8px_30px_rgba(15,23,42,0.08)] dark:border-neutral-700 dark:bg-neutral-900"
      >
        {/* Title bar */}
        <div
          className={`relative flex h-[46px] items-center bg-[#f6f6f8] pl-[23px] pr-6 dark:bg-neutral-800 ${rowBorder}`}
        >
          <div className="flex items-center gap-1.5">
            <span className="h-3.5 w-3.5 rounded-full bg-[#ff5f57]" />
            <span className="h-3.5 w-3.5 rounded-full bg-[#febc2e]" />
            <span className="h-3.5 w-3.5 rounded-full bg-[#28c840]" />
          </div>

          <span className="absolute left-1/2 -translate-x-1/2 text-[15px] font-light text-neutral-800 dark:text-neutral-100">
            New Message
          </span>

          <button
            onClick={send}
            disabled={status === 'sending'}
            aria-label="Send message"
            className="ml-auto text-neutral-500 transition hover:text-neutral-900 disabled:opacity-50 dark:hover:text-white"
          >
            <Send className="h-5 w-5" strokeWidth={1.75} />
          </button>
        </div>

        {/* To */}
        <div className={`flex h-11 items-center px-5 ${rowBorder}`}>
          <span className={rowLabel}>To:</span>

          <span className="inline-flex h-6 items-center gap-1.5 rounded-full bg-[#e6f3ff] pl-[3px] pr-3 text-sm font-light text-[#0a6fe0] dark:bg-blue-950 dark:text-blue-300">
            <img
              src={lightAvatar}
              alt=""
              className="h-[19px] w-[19px] rounded-full bg-white object-cover"
            />
            {profile.fullName}
          </span>

          <span className="ml-3.5 hidden truncate text-sm font-light text-neutral-400 sm:inline">
            {email}
          </span>

          <button
            onClick={copyEmail}
            aria-live="polite"
            className="ml-auto inline-flex items-center gap-1.5 text-sm font-light text-neutral-500 transition hover:text-neutral-900 dark:hover:text-white"
          >
            {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            {copied ? 'Copied. Now say hi.' : 'Copy'}
          </button>
        </div>

        {/* Subject */}
        <div className={`flex min-h-11 flex-wrap items-center gap-y-2 px-5 py-2 ${rowBorder}`}>
          <span className={rowLabel}>Subject:</span>

          <div className="flex flex-wrap gap-1">
            {SUBJECTS.map((s, i) => (
              <button
                key={s.label}
                onClick={() => setActive(i)}
                className={`h-7 rounded-full border px-3.5 text-sm font-light tracking-normal transition ${
                  active === i
                    ? 'border-neutral-900 bg-neutral-900 text-white dark:border-white dark:bg-white dark:text-neutral-900'
                    : 'border-neutral-200 bg-white text-neutral-700 hover:bg-neutral-50 dark:border-neutral-600 dark:bg-neutral-900 dark:text-neutral-200 dark:hover:bg-neutral-800'
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>

        {/* Name */}
        <div className={`flex h-11 items-center px-5 ${rowBorder}`}>
          <span className={rowLabel}>Name:</span>

          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className="h-full flex-1 bg-transparent text-sm font-light text-neutral-800 outline-none placeholder:font-light placeholder:text-neutral-300 dark:text-neutral-100"
          />
        </div>

        {/* Email (reply ke liye) */}
        <div className={`flex h-11 items-center px-5 ${rowBorder}`}>
          <span className={rowLabel}>Email:</span>

          <input
            ref={emailRef}
            type="email"
            value={senderEmail}
            onChange={(e) => setSenderEmail(e.target.value)}
            placeholder="you@example.com"
            className="h-full flex-1 bg-transparent text-sm font-light text-neutral-800 outline-none placeholder:font-light placeholder:text-neutral-300 dark:text-neutral-100"
          />
        </div>

        {/* Spam bots ke liye chhupa field (insaan ko nahi dikhta) */}
        <input
          type="text"
          name="website"
          value={trap}
          onChange={(e) => setTrap(e.target.value)}
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="absolute -left-[9999px] h-0 w-0 opacity-0"
        />

        {/* Message */}
        <textarea
          ref={textRef}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={SUBJECTS[active].placeholder}
          className="block h-[151px] w-full resize-none bg-transparent px-5 py-4 text-[15px] font-light text-neutral-800 outline-none placeholder:font-light placeholder:text-neutral-300 dark:text-neutral-100"
        />

        {/* Footer */}
        <div className="flex flex-wrap items-center gap-1.5 border-t border-neutral-200 bg-[#fbfbfc] px-5 py-2.5 dark:border-neutral-700 dark:bg-neutral-800">
          <button
            onClick={send}
            disabled={status === 'sending'}
            className="inline-flex h-9 items-center gap-2 rounded-lg px-4 text-sm font-light text-white shadow-[0_1px_2px_rgba(23,129,255,0.45),inset_0_1px_0_rgba(255,255,255,0.25)] transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-70"
            style={{ background: 'linear-gradient(180deg, #3494ff 0%, #1781ff 100%)' }}
          >
            {status === 'sent' ? <Check className="h-4 w-4" /> : <Send className="h-4 w-4" />}
            {status === 'sending' ? 'Sending...' : status === 'sent' ? 'Sent' : 'Send'}
          </button>

          <a
            href={CAL_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-9 items-center gap-2 rounded-lg border border-neutral-200 bg-white px-4 text-sm font-light text-neutral-800 transition hover:bg-neutral-50 dark:border-neutral-600 dark:bg-neutral-900 dark:text-neutral-100 dark:hover:bg-neutral-800"
          >
            <CalendarDays className="h-4 w-4" />
            Or grab 15 minutes
          </a>

          <span
            aria-live="polite"
            className={`ml-auto text-xs font-light ${
              status === 'sent'
                ? 'text-emerald-600 dark:text-emerald-400'
                : status === 'error'
                  ? 'text-red-600 dark:text-red-400'
                  : 'hidden text-neutral-400 sm:block'
            }`}
          >
            {status === 'sent' && 'Message sent. Thanks, I will reply soon!'}
            {status === 'error' && (
              <>
                {errorMsg}{' '}
                <button
                  type="button"
                  onClick={openMailApp}
                  className="underline underline-offset-2"
                >
                  Open mail app instead
                </button>
              </>
            )}
            {(status === 'idle' || status === 'sending') && 'Goes straight to my inbox'}
          </span>
        </div>
      </motion.div>

      {/* Or find me on */}
      <div className="relative mt-10 flex items-center justify-center">
        <div className="absolute inset-x-0 h-px bg-zinc-300 dark:bg-zinc-700" />

        <span className="relative bg-zinc-400 px-3 text-sm font-light leading-5 text-white dark:bg-zinc-600">
          Or find me on
        </span>
      </div>

      <div className="mt-8 flex justify-center">
        <SocialIcons gap="gap-6" />
      </div>
    </section>
  )
}
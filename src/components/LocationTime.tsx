import { useEffect, useState } from 'react'
import { profile } from '../data/profile'
const LOCATION = profile.location
const TZ = 'Asia/Kolkata'

function getIST() {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: TZ,
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).formatToParts(new Date())
  const hour = Number(parts.find((p) => p.type === 'hour')?.value ?? 0) % 24
  const minute = parts.find((p) => p.type === 'minute')?.value ?? '00'
  return { time: `${String(hour).padStart(2, '0')}:${minute}`, night: hour < 6 || hour >= 18 }
}

function MoonIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className="h-[23px] w-[23px]"
    >
      <path d="M21 15A10 10 0 0 1 9 3a9.8 9.8 0 1 0 12 12Z" />
      <path d="m17 1 1.2 3.8L22 6l-3.8 1.2L17 11l-1.2-3.8L12 6l3.8-1.2L17 1Z" />
    </svg>
  )
}

// Yash ke portfolio wala exact sun icon: gol center + 8 patli rays
function SunIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="h-[23px] w-[23px]"
    >
      <circle cx="12" cy="12" r="5.5" fill="currentColor" />
      <path
        d="M12 1v2.6M12 20.4V23M1 12h2.6M20.4 12H23M4.2 4.2 6 6m12 12 1.8 1.8M4.2 19.8 6 18M18 6l1.8-1.8"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  )
}

export default function LocationTime() {
  const [now, setNow] = useState(getIST)

  useEffect(() => {
    const id = setInterval(() => setNow(getIST()), 1000 * 15)
    return () => clearInterval(id)
  }, [])

  return (
    <div className="flex items-center gap-3 text-zinc-600 dark:text-[#C1BFB7]">
      {now.night ? <MoonIcon /> : <SunIcon />}
      <span className="flex items-center font-mono text-[17px] tracking-tight">
        {LOCATION}
        <span className="mx-3 inline-block h-[2.5px] w-[2.5px] bg-current" aria-hidden="true" />
        {now.time} IST
      </span>
    </div>
  )
}
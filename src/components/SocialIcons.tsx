import { motion } from 'framer-motion'
import { FaLinkedin, FaGithub, FaXTwitter } from 'react-icons/fa6'
import { profile } from '../data/profile'
import Tooltip from './Tooltip'

function GmailLogo({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="52 42 88 66" className={className} aria-hidden="true">
      <path fill="#4285f4" d="M58 108h14V74L52 59v43c0 3.32 2.69 6 6 6" />
      <path fill="#34a853" d="M120 108h14c3.32 0 6-2.69 6-6V59l-20 15" />
      <path fill="#fbbc04" d="M120 48v26l20-15v-8c0-7.42-8.47-11.65-14.4-7.2" />
      <path fill="#ea4335" d="M72 74V48l24 18 24-18v26L96 92" />
      <path fill="#c5221f" d="M52 51v8l20 15V48l-5.6-4.2c-5.94-4.45-14.4-.22-14.4 7.2" />
    </svg>
  )
}

const tile =
  'flex h-8 w-8 items-center justify-center rounded-[9px] shadow-[0_2px_6px_rgba(0,0,0,0.2)] ring-1 ring-black/5'

// Hover par saare icons left taraf itne degree tedhe honge (minus = left)
const TILT = 4

type Props = { gap?: string }

export default function SocialIcons({ gap = 'gap-4' }: Props) {
  const { links } = profile

  const items = [
    {
      label: 'Linkedin',
      href: links.linkedin,
      bg: 'bg-white',
      icon: <FaLinkedin className="h-5 w-5 text-[#0A66C2]" />,
    },
    {
      label: 'Github',
      href: links.github,
      bg: 'bg-[#0d1117]',
      icon: <FaGithub className="h-5 w-5 text-white" />,
    },
    {
      label: 'Email',
      href: links.email,
      bg: 'bg-white',
      icon: <GmailLogo className="h-4 w-5" />,
    },
    {
      label: 'X',
      href: links.x,
      bg: 'bg-black',
      icon: <FaXTwitter className="h-4 w-4 text-white" />,
    },
  ].filter((i) => i.href)

  return (
    <div className={`flex items-center ${gap}`}>
      {items.map((i) => (
        <Tooltip key={i.label} label={i.label}>
          <motion.a
            href={i.href}
            target={i.label === 'Email' ? undefined : '_blank'}
            rel="noreferrer"
            aria-label={i.label}
            className={`${tile} ${i.bg}`}
            whileHover={{ y: -6, scale: 1.12, rotate: TILT }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
          >
            {i.icon}
          </motion.a>
        </Tooltip>
      ))}
    </div>
  )
}
import { profile } from '../data/profile'
import GithubIcon from './GithubIcon'

/* LinkedIn: khokhla bold "in" (i ka dot ring, stem khokhla, n khokhla arch) */
function LinkedinOutline({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <g transform="translate(0 1.4)">
        <circle cx="3.9" cy="3" r="1.3" />
        <rect x="2.6" y="7.6" width="2.6" height="12.9" rx="1" />
        <path d="M9.4 20.5V14A6.4 6.4 0 0 1 22.2 14V20.5H17.9V14A2.1 2.1 0 0 0 13.7 14V20.5Z" />
      </g>
    </svg>
  )
}

/* Email: moti outline wala envelope (andar khali) */
function MailOutline({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 26 19"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="1" y="1" width="24" height="17" rx="2.4" />
      <path d="M2.2 2.4 10.9 11.1C12.1 12.3 13.9 12.3 15.1 11.1L23.8 2.4" />
      <path d="M2.2 16.8 9.9 9.9M23.8 16.8 16.1 9.9" />
    </svg>
  )
}

export default function Footer() {
  const { links } = profile

  const icons = [
    { href: links.github, label: 'Github', icon: <GithubIcon className="h-6 w-6" />, external: true },
    { href: links.linkedin, label: 'Linkedin', icon: <LinkedinOutline className="h-6 w-6" />, external: true },
    { href: links.email, label: 'Email', icon: <MailOutline className="h-5 w-[27px] translate-y-[2px]" />, external: false },
  ].filter((i) => i.href)

  return (
    <footer className="border-t border-zinc-200 px-10 py-12 text-center dark:border-zinc-800">
      <div className="flex items-center justify-center gap-5 text-neutral-600 dark:text-gray-500">
        {icons.map((i) => (
          <a
            key={i.label}
            href={i.href}
            target={i.external ? '_blank' : undefined}
            rel="noreferrer"
            aria-label={i.label}
            className="transition hover:opacity-60"
          >
            {i.icon}
          </a>
        ))}
      </div>

      <p className="mt-5 text-[14px] text-zinc-600 dark:text-zinc-400">
        © {new Date().getFullYear()} Aditya Gupta. All rights reserved.
      </p>
    </footer>
  )
}
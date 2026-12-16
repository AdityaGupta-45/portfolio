export type ExperienceItem = {
  date: string
  location: string
  title: string
  company: string
  type: string
  github: string
  live: string
  heading: string
  bullets: string[]
  tech: string[]
}

export const experience: ExperienceItem[] = [
  {
    date: 'Nov 2026 – Present',
    location: 'Remote',
    title: 'AI/ML Intern',
    company: 'Maincrafts Technology',
    type: 'Internship',
    github: '', // abhi empty
    live: '', // abhi empty
    heading: 'Artificial Intelligence & Machine Learning',
    bullets: [
      // TODO: apna real kaam yahan likho
      'Working as an AI/ML intern in a 16-week remote internship program.',
      'Add what you built or worked on here.',
    ],
    tech: [], // TODO: jo tools use karo wo yahan add karo, e.g. 'Python'
  },
]
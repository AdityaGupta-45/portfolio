export type EducationItem = {
  title: string
  institute: string
  city: string
  years: string
  score: string
  coursework?: string
}

export const education: EducationItem[] = [
  {
    title: 'B.Tech in Computer Engineering',
    institute: 'Pillai College of Engineering, New Panvel (Autonomous)',
    city: 'Navi Mumbai',
    years: '2023 – 2027 (Expected)',
    score: 'CGPA: 7.36',
    coursework:
      'Relevant Coursework: Data Structures & Algorithms, Machine Learning, Operating Systems, Database Management Systems, Computer Networks.',
  },
  {
    title: 'Intermediate (Class XII)',
    institute: "Jnan Vikas Mandal's Mehta College",
    city: 'Navi Mumbai',
    years: '2021 – 2023',
    score: 'Percentage: 71.33%',
  },
  {
    title: 'Class X (Secondary School)',
    institute: 'Mahatma Gandhi High School',
    city: 'Navi Mumbai',
    years: '2021',
    score: 'Percentage: 81.80%',
  },
]
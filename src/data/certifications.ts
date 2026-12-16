export type Certificate = {
  title: string
  org: string
  detail: string
  chips: string[]
  description: string
  file: string
  icon: 'java' | 'python' | 'git' | 'school' | 'math'
  topics?: string[]
  takeawaysLabel?: string
  takeaways?: string[]
}

export const certificates: Certificate[] = [
  {
    title: 'Programming in Java',
    org: 'NPTEL',
    detail: 'IIT Kharagpur',
    chips: ['12 weeks', 'Jan–Apr 2024'],
    description:
      '12-week NPTEL online certification course by IIT Kharagpur, covering object-oriented programming and Java application development.',
    file: '/certificates/nptel-java.pdf',
    icon: 'java',
    topics: [
      'OOP Fundamentals',
      'Java Programming',
      'Input-Output Handling',
      'Encapsulation & Inheritance',
      'Exception Handling',
      'Multithreading',
      'Java Applets & Servlets',
      'Java Swing & AWT',
      'Java Networking',
      'Database Connectivity',
    ],
    takeawaysLabel: 'Key Takeaways – NPTEL',
    takeaways: [
      'Gained a strong understanding of Java fundamentals and Object-Oriented Programming (OOP), including encapsulation, inheritance, interfaces, and packages.',
      'Explored core Java concepts such as input-output handling, exception handling, multithreading, networking, and database connectivity.',
      'Learned application development concepts using Java Applets, Servlets, Swing, and Abstract Windowing Toolkit (AWT).',
      'Strengthened programming and problem-solving skills through weekly online assessments and doubt-solving sessions, gaining a deeper understanding of real-world Java development.',
    ],
  },
  {
    title: 'Python 3.4.3 Training',
    org: 'Spoken Tutorial',
    detail: 'IIT Bombay',
    chips: ['Oct 2024', '4 credits'],
    description:
      'Online exam on Python 3.4.3 from the Spoken Tutorial Project, IIT Bombay, taken at Pillai College of Engineering.',
    file: '/certificates/python-spoken-tutorial.pdf',
    icon: 'python',
  },
  {
    title: 'Git and GitHub',
    org: 'Alegria 2024',
    detail: 'Pillai Group of Institutions',
    chips: ['Participation', '2024'],
    description:
      'Participated in the Git and Github session conducted as part of Alegria - The Festival of Joy 2024 at Pillai College of Engineering, New Panvel.',
    file: '/certificates/git-github.pdf',
    icon: 'git',
  },
  {
    title: 'Skill Enhancement Day',
    org: 'Pillai University',
    detail: 'Navi Mumbai',
    chips: ['Participation', 'Sep 2026'],
    description:
      'Participated in Skill Enhancement Day organized by Pillai University in association with the Mathematics and Statistics Association.',
    file: '/certificates/skill-enhancement-day.pdf',
    icon: 'school',
  },
  {
    title: 'National Level Mathematics Quiz',
    org: 'Pillai College of Engineering',
    detail: 'New Panvel',
    chips: ['Feb 2025', 'Elimination round cleared'],
    description:
      'Cleared the elimination round of the National Level Mathematics Quiz 2024-2025 held on 28 February 2025.',
    file: '/certificates/math-quiz.pdf',
    icon: 'math',
  },
]
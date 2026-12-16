export type Blog = {
  title: string
  description: string
  tags: string[]
  date: string // DD-MM-YYYY
  readTime: string
  url: string
  featured?: boolean
}

export const blogs: Blog[] = [
  {
    title: 'Top 9 Vs code Extensions I use as a Full Stack web developer',
    description:
      'I use VS Code every day while building my personal web projects. And extensions help me write code faster and with less stress.',
    tags: ['Web Development', 'Productivity', 'VS Code', 'Full Stack Development', 'Developer Tools'],
    date: '24-11-2026', // TODO: apni asli publish date
    readTime: '3 min read', // TODO: Medium wala read time
    url: 'https://medium.com/@adityagupta1212349/top-9-vs-code-extensions-i-use-as-a-full-stack-web-developer-15e27a593bf0',
    featured: true,
  },
  {
    title: "If You Understand These 5 AI Terms, You're Ahead of 90% of People",
    description:
      'A quick and intuitive breakdown of the core AI concepts driving the industry today, without the technical jargon.',
    tags: ['AI', 'Machine Learning', 'Tech Trends'],
    date: '25-11-2026', // TODO: apni asli publish date
    readTime: '7 min read', // TODO
    url: 'https://medium.com/@adityagupta1212349/if-you-understand-these-5-ai-terms-youre-ahead-of-90-of-people-1befa1dae9d1',
  },
  {
    title: '6 HTML5 Features That Instantly Made My Websites Feel Premium',
    description:
      'Simple but powerful native HTML5 features to elevate the user experience on your site without relying on heavy JavaScript.',
    tags: ['HTML5', 'Frontend', 'Web Design', 'UX'],
    date: '25-11-2026', // TODO: apni asli publish date
    readTime: '5 min read', // TODO
    url: 'https://medium.com/@adityagupta1212349/6-html5-features-that-instantly-made-my-websites-feel-premium-c5e36051ef62',
  },
  {
    title: "Stop Confusing SQL and NoSQL: Here's the Only Explanation That Actually Sticks",
    description:
      'The fundamental differences between relational and non-relational databases explained with intuitive real-world analogies.',
    tags: ['Databases', 'SQL', 'NoSQL', 'Backend'],
    date: '25-11-2026', // TODO: apni asli publish date
    readTime: '6 min read',
    url: 'https://medium.com/@adityagupta1212349/stop-confusing-sql-and-nosql-heres-the-only-explanation-that-actually-sticks-c5ed558b4f05',
  },
]

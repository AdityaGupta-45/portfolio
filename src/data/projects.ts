import flipfile from '../assets/flipfile.png'

export type Project = {
  title: string
  image: string
  description: string
  tech: string[]
  live: string
  github: string
  features: string[]
  learned: string[]
}

export const projects: Project[] = [
  {
    title: 'FlipFile',
    image: flipfile,
    description:
      'Free online file converter with PDF, image, audio and Word tools. No sign-up needed, and most tools run directly in the browser so files stay on the device.',
    tech: [
      'React',
      'Vite',
      'Tailwind CSS',
      'pdf-lib',
      'pdf.js',
      'Node.js',
      'Express',
      'LibreOffice',
      'Docker',
    ],
    live: 'https://tryflipfile.vercel.app/',
    github: 'https://github.com/AdityaGupta-45/FlipFile',
    features: [
      'Merge, split, compress, rotate, sign and convert PDFs, plus image and audio tools',
      'Most tools run on the user\'s device, so files never leave the browser',
      'Live progress bar during every conversion',
      'Tool search, category filters and light/dark theme',
      'Express server with LibreOffice for Word to PDF, packaged with Docker',
    ],
    learned: [
      'Processing PDFs fully in the browser with pdf-lib and pdf.js',
      'Running LibreOffice conversions through a Node.js/Express server',
      'Packaging the server and site in a Docker image',
      'Deploying the frontend on Vercel',
    ],
  },
]
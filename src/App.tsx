import TabAttention from './components/TabAttention'
import { useEffect } from 'react'
import Navbar from './components/Navbar'
import ScrollRail from './components/ScrollRail'
import Hero from './components/Hero'
import Experience from './components/Experience'
import Certifications from './components/Certifications'
import Education from './components/Education'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Blogs from './components/Blogs'
import Contact from './components/Contact'
import Footer from './components/Footer'
import { useTheme } from './hooks/useTheme'
import { useTabEffects } from './hooks/useTabEffects'

function App() {
  const { dark, toggle } = useTheme()
  useTabEffects()

  // cursor ke paas glass pe shine
  useEffect(() => {
    const move = (e: MouseEvent) => {
      const el = (e.target as HTMLElement).closest<HTMLElement>('.glass, .glass-surface, .glass-btn')
      if (!el) return
      const r = el.getBoundingClientRect()
      el.style.setProperty('--mx', `${e.clientX - r.left}px`)
      el.style.setProperty('--my', `${e.clientY - r.top}px`)
    }
    document.addEventListener('mousemove', move)
    return () => document.removeEventListener('mousemove', move)
  }, [])

  return (
    <>
      {/* Screen ke sabse upar scroll progress line */}
      <div className="relative isolate mx-auto min-h-screen max-w-[866.4px] border-x border-zinc-200 bg-white text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100">
        {/* peeche ke rangeen blobs (glass inhi se refract hota dikhta hai) */}
        <div aria-hidden className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
          <div className="blob -left-20 top-[4%] h-72 w-72 bg-sky-300" />
          <div className="blob -right-20 top-[18%] h-80 w-80 bg-fuchsia-300" style={{ animationDelay: '-3s' }} />
          <div className="blob -left-16 top-[36%] h-72 w-72 bg-amber-200" style={{ animationDelay: '-6s' }} />
          <div className="blob -right-16 top-[54%] h-80 w-80 bg-emerald-200" style={{ animationDelay: '-9s' }} />
          <div className="blob -left-20 top-[72%] h-72 w-72 bg-violet-300" style={{ animationDelay: '-4s' }} />
          <div className="blob -right-16 top-[88%] h-72 w-72 bg-sky-300" style={{ animationDelay: '-7s' }} />
        </div>

        <div className="relative z-10">
          <Navbar dark={dark} toggle={toggle} />

          <main>
            <Hero />
            <Experience />
            <Certifications />
            <Education />
            <Projects />
            <Skills />
            <Blogs />
            <Contact />
            <TabAttention />
          </main>

          <Footer />
        </div>
      </div>

      {/* Right-Center Gaussian Scroll Ruler */}
      <ScrollRail />
    </>
  )
}

export default App
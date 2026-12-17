# Aditya Gupta — Portfolio

Personal portfolio for Aditya Gupta, an AI & Data Science developer in Mumbai, India.

Live site: [guptaaditya.vercel.app](https://guptaaditya.vercel.app/)  
Repository: [github.com/AdityaGupta-45/portfolio](https://github.com/AdityaGupta-45/portfolio)

## Development

Use Node.js and npm.

```bash
npm install
npm run dev
npm run build
npm run preview
 
 Vite builds the production bundle into dist/ for deployment to Vercel.
 
 Editing
Edit profile details, links, avatars, experience, certifications, education, projects, skills, and blog entries in src/data/ (profile.ts, avatars.ts, experience.ts, certifications.ts, education.ts, projects.ts, skills.ts, blogs.ts).

The single-page layout and background effects live in src/App.tsx. Section and UI components live in src/components/: Navbar.tsx, Hero.tsx, Experience.tsx, Certifications.tsx, Education.tsx, Projects.tsx, Skills.tsx, Blogs.tsx, Contact.tsx, Footer.tsx, ThemeSwitch.tsx, ScrollRail.tsx, LocationTime.tsx, CustomCursor.tsx, CustomScrollbar.tsx, TabAttention.tsx, Tooltip.tsx, SocialIcons.tsx, GithubIcon.tsx, and MaincraftsLogo.tsx.

Reusable state and browser effect hooks live in src/hooks/ (useTheme.ts, useTabEffects.ts).

Static logos, avatars, and images live in src/assets/. The resume (resume.pdf), certificates, and favicons live in public/.

Global styles, Tailwind CSS v4 tokens, liquid-glass surfaces, custom scrollbar styles, and the Eclipse theme switch styles live in src/index.css. The site uses Bricolage Grotesque globally.

Design notes
The single page uses section links with smooth native scrolling and a scroll-synced navigation bar powered by a Framer Motion spring-driven Vaso liquid-glass lens.

A right-side ScrollRail renders 18 ticks that animate smoothly using Framer Motion useScroll and useSpring with GPU-accelerated scaleX transforms. Clicking any tick jumps smoothly to that position on the page.

Light and dark modes are toggled via a compact Eclipse liquid-glass ThemeSwitch (58px × 30px) backed by useTheme.ts, paired with CustomCursor, CustomScrollbar, TabAttention effects, and a live Asia/Kolkata (IST) clock in LocationTime.tsx.
'@ | Set-Content -Path "README.md" -Encoding UTF8
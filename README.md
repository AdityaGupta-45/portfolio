
# Aditya Gupta — Portfolio

Personal portfolio for Aditya Gupta, an AI & Data Science developer in Mumbai, India.

[Live Portfolio](https://guptaaditya.vercel.app/) · [GitHub Repository](https://github.com/AdityaGupta-45/portfolio)

## Development

Use Node.js and npm.

```bash
npm install
npm run dev
npm run build
npm run preview
```

Vite generates the production build in `dist/` for deployment to Vercel.

## Editing

- Edit profile details, social links, avatars, experience, certifications, education, projects, skills, and blog entries in `src/data/` (`profile.ts`, `avatars.ts`, `experience.ts`, `certifications.ts`, `education.ts`, `projects.ts`, `skills.ts`, and `blogs.ts`).

- The single-page layout and background effects live in `src/App.tsx`.

- UI components live in `src/components/`. These cover navigation, hero, experience, certifications, education, projects, skills, blogs, contact, footer, theme switching, scroll navigation, location time, custom cursor, scrollbar, tab attention, tooltips, social icons, and company branding.

- Reusable state and browser effect hooks live in `src/hooks/` (`useTheme.ts` and `useTabEffects.ts`).

- Static logos, avatars, and images live in `src/assets/`. The resume (`resume.pdf`), certificates, and favicons live in `public/`.

- Global styles, Tailwind CSS v4 tokens, liquid-glass surfaces, custom scrollbar styles, and Eclipse theme switch styles live in `src/index.css`. The site uses Bricolage Grotesque globally.

## Design notes

The single-page portfolio uses section links with smooth native scrolling and a scroll-synced navigation bar powered by a Framer Motion spring-driven Vaso liquid-glass lens.

A right-side ScrollRail renders 18 ticks that animate smoothly using Framer Motion's `useScroll` and `useSpring` with GPU-accelerated `scaleX` transforms. Clicking any tick smoothly jumps to the corresponding position on the page.

Light and dark modes are toggled through a compact Eclipse liquid-glass ThemeSwitch (58px × 30px) backed by `useTheme.ts`.

The interface also includes CustomCursor, CustomScrollbar, TabAttention effects, and a live Asia/Kolkata (IST) clock in `LocationTime.tsx`.

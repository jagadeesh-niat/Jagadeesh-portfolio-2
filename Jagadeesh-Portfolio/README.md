# JAGADEESH PORTFOLIO

Personal developer portfolio for **Jagadeesh Kuramsetty V S M N Sai** — Software Developer & BSc Student at BITS Hyderabad (Expected Graduation: 2027).

## Tech Stack

- **React 18** + **TypeScript**
- **Vite 6** + **Tailwind CSS 4**
- **Framer Motion** + **Lenis** smooth scrolling
- **Lucide React** icons

## Local Development

Requires **Node.js 18+**.

```bash
npm.cmd install
npm.cmd run dev
```

Production build:

```bash
npm.cmd run build
npm.cmd run preview
```

## Project Structure

- `src/data/portfolioData.ts` — Central source of truth for profile info, education, projects (including **RescueNet AI**), skills, leadership, volunteer experience, and contact links.
- `src/components/IntroSequence.tsx` — Cinematic opening animation and Play trigger.
- `src/components/ProfileGate.tsx` — Perspective switcher (`Jagadeesh`, `Recruiter`, `Developer`).
- `src/components/HeroBillboard.tsx` — Hero showcase featuring `public/assets/jagadeesh-profile.webp`.
- `src/components/AboutSection.tsx` — Education, engineering focus, and core interests.
- `src/components/JourneyTimeline.tsx` — Education, development, and campus leadership timeline.
- `src/components/ProjectsShowcase.tsx` — Project showcase with detail modal.
- `src/components/SkillsMatrix.tsx` — Technical skill categories and soft skills.
- `src/components/AchievementsSection.tsx` — Campus leadership and event-organizing experience.
- `src/components/ResumeSection.tsx` — Interactive digital Resume Dossier and PDF download (`public/assets/Jagadeesh_Kuramsetty_Resume.pdf`).
- `src/components/ContactFinale.tsx` — Contact links and closing section.

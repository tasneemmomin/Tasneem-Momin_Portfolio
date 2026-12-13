# Project memory

## Product intent & audience

- Personal portfolio for Tasneem Momin (AI & Data Science Engineer | Data Analyst), targeting recruiters/HR; must impress within 5 seconds while staying clean, fast, professional.
- Single-page static site; target roles: AI/ML Engineer, Data Scientist, Data Analyst; open to internships and full-time roles.
- All content centralized in `src/data/`; only real, verifiable numbers (stats now: 8 projects, 4 internships, 8 core technologies; CGPA 8.26 in About + Education).
- Hero intro rewritten in first person: "I'm Tasneem Momin — I build machine learning products and turn raw data into decisions…".

## Brand personality & voice

- Premium, alive, recruiter-friendly; concise and specific, no lorem ipsum, no fluff or fabricated claims.
- Professional yet personal tone; "exceptional but readable" as the guiding bar.

## Visual design & UX direction

- Dark theme: bg #070B1A, cards #0E1530 with 1px rgba(255,255,255,0.08) border; headings #F8FAFC, body #94A3B8; never pure black/white.
- Palette: primary #3B82F6, secondary #22D3EE, tertiary #8B5CF6; signature gradient (135deg blue→cyan→violet) reserved for hero name, primary buttons, active nav indicator, hover borders. WCAG AA contrast.
- Typography: Space Grotesk/Sora headings, Inter body; fluid clamp() hero type; max content width ~1200px.
- Motion system: skippable <2s "TM" loader, 3D neural-constellation hero (R3F, lazy-loaded, capped DPR, mobile/reduced-motion fallbacks), staggered reveals, GSAP ScrollTrigger, Framer Motion layout-animated tabs, magnetic buttons, 3D tilt cards, desktop-only glowing cursor, scroll progress bar, glass sticky navbar.
- Project cards now have animated Overview / Case Study tabs (sliding gradient indicator, matching filter-tab style); Case Study shows full write-up with staggered animated entry: The Problem → The Solution → How I Built It → What I Learned.

## Decisions, constraints & rationale

- Static site — no database/Supabase needed.
- Stack: React 18 + Vite + Tailwind + Framer Motion + GSAP ScrollTrigger + Lenis + R3F/drei (pinned v8 for React 18) + lucide-react; Netlify deploy with `netlify.toml` SPA redirects; contact form uses Netlify Forms.
- Featured Projects section removed; single Projects section with All / AI-ML / Data Analytics filter tabs is the only showcase.
- Projects data: full descriptive titles (FairLend AI – Cold-Start, Explainable and Voice-Enabled Loan Decision Support; DairyOS Pro – Real-Time AI-Powered Dairy Order Management System; ChefMind AI – AI-Powered Cooking Assistant; Enterprise-Grade XAI Misinformation & Fake News Detection Platform). Removed AgriSense, E-Waste Intelligence, Real-time Loan Assistant.
- Live demo + GitHub URLs now real for FairLend AI (onrender.com), DairyOS Pro (vercel.app), ChefMind AI (vercel.app), TruthLens AI (lovable.app); see `src/data/projects.ts`.
- Case-study narratives (problem/solution/how/learned) were AI-drafted from project descriptions — user must review/adjust wording in `src/data/projects.ts`.
- SVG `line` type clash avoided via drei `Line`; helpers split into own module; `@/` path alias used per `.bolt/prompt`.

## Open questions & assumptions

- Case-study copy needs user review for accuracy/interview consistency.
- Analytics projects without links show "Links available on request" — confirm acceptable.
- Still awaiting real values: resume PDF in `/public/`, og-image PNG (1200×630), canonical URL in `index.html`; Netlify form detection must be enabled post-deploy.
- Contact form confirmation is optimistic; verify once live on Netlify.
- Assumed target deploy is Netlify; no backend/auth requirements in scope.
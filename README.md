# Math Explorer — CBSE Grade 6 Interactive Learning

A small, extensible Vite + React + TypeScript website for teaching and practicing concepts from the NCERT Ganita Prakash Grade 6 chapters.

## Features
- Chapter overviews with key concepts
- **Interactive sequence generator** (in Patterns chapter) — change type and length live
- Practice quizzes with Easy / Medium / Hard questions
- Mixed Practice Exam mode
- Score review with explanations
- Kid-friendly UI
- Fully data-driven (easy to add more chapters, grades, or subjects)

## Chapters included
1. Patterns in Mathematics
2. Lines and Angles
3. Number Play
4. Data Handling and Presentation
5. Prime Time
6. Perimeter and Area
7. Fractions
8. Playing with Constructions

## Getting Started

```bash
git clone https://github.com/ytee/math-explorer.git
cd math-explorer
npm install
npm run dev
```

Open http://localhost:5173

## Deploy to Netlify

The repo includes a `netlify.toml` that sets:
- Build command: `npm run build`
- Publish directory: `dist`
- Node version: 20

Just connect the GitHub repo on Netlify and deploy. No extra configuration needed.

## Extending the app
- Add new chapters in `src/data/chapters.ts`
- Create more interactive components (sequence visualisers, geometry canvas, fraction bars, etc.)
- Add localStorage progress tracking
- Later: add more grades/subjects by expanding the data structure

## Learning notes
This project uses:
- React functional components + hooks (`useState`)
- TypeScript interfaces for type safety
- CSS for styling (no extra UI library)
- Data-driven architecture so content lives separately from UI

Perfect starting point for learning modern web development while building something useful for students.

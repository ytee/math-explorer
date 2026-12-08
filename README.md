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
cd math-learning
npm install
npm run dev
```

Open http://localhost:5173

## Build for deployment

```bash
npm run build
```

The `dist/` folder can be deployed directly to **Vercel** or **Netlify**:

### Vercel
1. Push the folder to a GitHub repo
2. Import the repo on vercel.com
3. Framework preset: Vite
4. Deploy

### Netlify
1. Drag & drop the `dist` folder on netlify.com, **or**
2. Connect the GitHub repo (build command: `npm run build`, publish directory: `dist`)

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

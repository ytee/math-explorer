import { useState } from 'react'
import './App.css'
import { chapters } from './data/chapters'
import type { Chapter, Question } from './types'
import ChapterView from './components/ChapterView'
import Quiz from './components/Quiz'

function App() {
  const [selectedChapter, setSelectedChapter] = useState<Chapter | null>(null)
  const [mode, setMode] = useState<'learn' | 'practice' | 'exam'>('learn')
  const [currentQuestions, setCurrentQuestions] = useState<Question[]>([])

  const startPractice = (chapter: Chapter, difficulty?: 'easy' | 'medium' | 'hard') => {
    let qs = chapter.questions
    if (difficulty) {
      qs = qs.filter(q => q.difficulty === difficulty)
    }
    // Shuffle and take up to 8
    qs = [...qs].sort(() => Math.random() - 0.5).slice(0, 8)
    setCurrentQuestions(qs)
    setSelectedChapter(chapter)
    setMode('practice')
  }

  const startExam = () => {
    // Mix questions from all chapters
    const all = chapters.flatMap(c => c.questions)
    const mixed = [...all].sort(() => Math.random() - 0.5).slice(0, 10)
    setCurrentQuestions(mixed)
    setSelectedChapter(null)
    setMode('exam')
  }

  return (
    <div className="app">
      <header className="header">
        <h1>📚 Math Explorer</h1>
        <p>CBSE Grade 6 — Interactive Learning & Practice</p>
        <nav>
          <button onClick={() => { setSelectedChapter(null); setMode('learn') }}>Home</button>
          <button onClick={startExam}>Practice Exam</button>
        </nav>
      </header>

      <main>
        {!selectedChapter && mode !== 'exam' && (
          <div className="chapter-grid">
            <h2>Choose a Chapter</h2>
            <div className="cards">
              {chapters.map(ch => (
                <div key={ch.id} className="card" onClick={() => setSelectedChapter(ch)}>
                  <div className="card-icon">{ch.icon}</div>
                  <h3>{ch.title}</h3>
                  <p>{ch.description}</p>
                  <div className="card-actions">
                    <button onClick={(e) => { e.stopPropagation(); setSelectedChapter(ch); setMode('learn') }}>Learn</button>
                    <button onClick={(e) => { e.stopPropagation(); startPractice(ch) }}>Practice</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {selectedChapter && mode === 'learn' && (
          <ChapterView 
            chapter={selectedChapter} 
            onBack={() => setSelectedChapter(null)}
            onPractice={() => startPractice(selectedChapter)}
          />
        )}

        {(mode === 'practice' || mode === 'exam') && (
          <Quiz 
            questions={currentQuestions}
            title={mode === 'exam' ? 'Practice Exam' : `${selectedChapter?.title} Practice`}
            onBack={() => { setMode('learn'); setSelectedChapter(selectedChapter) }}
          />
        )}
      </main>

      <footer>
        <p>Built for learning — extendable to more grades & subjects</p>
      </footer>
    </div>
  )
}

export default App

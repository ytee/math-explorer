import { useState } from 'react'
import type { Question } from '../types'

interface Props {
  questions: Question[]
  title: string
  onBack: () => void
}

export default function Quiz({ questions, title, onBack }: Props) {
  const [current, setCurrent] = useState(0)
  const [answers, setAnswers] = useState<Record<number, string>>({})
  const [showResult, setShowResult] = useState(false)
  const [score, setScore] = useState(0)
  const [shortAnswer, setShortAnswer] = useState('')

  if (questions.length === 0) {
    return (
      <div className="quiz">
        <p>No questions available yet for this selection.</p>
        <button onClick={onBack}>Back</button>
      </div>
    )
  }

  const q = questions[current]
  const isLast = current === questions.length - 1

  const submitAnswer = (ans: string) => {
    const trimmed = ans.trim()
    if (!trimmed) return

    const newAnswers = { ...answers, [current]: trimmed }
    setAnswers(newAnswers)
    setShortAnswer('')

    if (isLast) {
      let s = 0
      questions.forEach((qq, idx) => {
        const user = (idx === current ? trimmed : newAnswers[idx]) || ''
        if (user.trim().toLowerCase() === qq.answer.trim().toLowerCase()) {
          s++
        }
      })
      setScore(s)
      setShowResult(true)
    } else {
      setCurrent(current + 1)
    }
  }

  const restart = () => {
    setCurrent(0)
    setAnswers({})
    setShowResult(false)
    setScore(0)
    setShortAnswer('')
  }

  if (showResult) {
    return (
      <div className="quiz result">
        <h2>{title} — Results</h2>
        <p className="score">Score: {score} / {questions.length}</p>
        <div className="review">
          {questions.map((qq, idx) => {
            const userAns = answers[idx] || '(no answer)'
            const correct = userAns.trim().toLowerCase() === qq.answer.trim().toLowerCase()
            return (
              <div key={idx} className={`review-item ${correct ? 'correct' : 'wrong'}`}>
                <p><strong>Q{idx + 1}:</strong> {qq.question}</p>
                <p>Your answer: {userAns}</p>
                <p>Correct: {qq.answer}</p>
                {qq.explanation && <p className="explanation">{qq.explanation}</p>}
              </div>
            )
          })}
        </div>
        <div className="actions">
          <button onClick={restart}>Try Again</button>
          <button onClick={onBack}>Back</button>
        </div>
      </div>
    )
  }

  return (
    <div className="quiz">
      <button className="back-btn" onClick={onBack}>← Exit</button>
      <h2>{title}</h2>
      <p className="progress">Question {current + 1} of {questions.length} ({q.difficulty})</p>
      
      <div className="question-card">
        <h3>{q.question}</h3>
        
        {q.type === 'mcq' && q.options ? (
          <div className="options">
            {q.options.map(opt => (
              <button key={opt} onClick={() => submitAnswer(opt)}>
                {opt}
              </button>
            ))}
          </div>
        ) : (
          <div className="short-answer">
            <input 
              type="text" 
              placeholder="Type your answer..."
              value={shortAnswer}
              onChange={(e) => setShortAnswer(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  submitAnswer(shortAnswer)
                }
              }}
            />
            <button onClick={() => submitAnswer(shortAnswer)}>Submit</button>
          </div>
        )}
      </div>
    </div>
  )
}

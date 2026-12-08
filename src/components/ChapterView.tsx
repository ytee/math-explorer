import type { Chapter } from '../types'
import SequenceDemo from './SequenceDemo'

interface Props {
  chapter: Chapter
  onBack: () => void
  onPractice: () => void
}

export default function ChapterView({ chapter, onBack, onPractice }: Props) {
  return (
    <div className="chapter-view">
      <button className="back-btn" onClick={onBack}>← Back to Chapters</button>
      <h2>{chapter.icon} {chapter.title}</h2>
      <p className="desc">{chapter.description}</p>

      {chapter.sections.map((sec, i) => (
        <div key={i} className="section">
          <h3>{sec.title}</h3>
          <p>{sec.content}</p>
          {sec.example && (
            <pre className="example">{sec.example}</pre>
          )}
        </div>
      ))}

      {chapter.id === 'patterns' && <SequenceDemo />}

      <div className="actions">
        <button className="primary" onClick={onPractice}>Start Practice</button>
      </div>
    </div>
  )
}

export interface Question {
  id: string
  question: string
  options?: string[]
  answer: string
  explanation?: string
  difficulty: 'easy' | 'medium' | 'hard'
  type: 'mcq' | 'short'
}

export interface LessonSection {
  title: string
  content: string
  example?: string
}

export interface Chapter {
  id: string
  title: string
  icon: string
  description: string
  sections: LessonSection[]
  questions: Question[]
}

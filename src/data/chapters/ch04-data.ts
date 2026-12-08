import type { Chapter } from '../types'

export const data: Chapter = {
    id: 'data',
    title: 'Data Handling and Presentation',
    icon: '📊',
    description: 'Collecting, organising and presenting data',
    sections: [
      {
        title: 'What is Data?',
        content: 'Data is any collection of facts, numbers, measures, observations or descriptions that give information. Examples include a list of favourite colours, weights of students, or scores in a game.\n\nWe live in an age of information, so learning to collect, organise, display and interpret data is an important skill.'
      },
      {
        title: '4.1 Collecting and Organising Data',
        content: 'To find the most popular game in a class, students can survey each classmate and make a list. Counting how many times each response appears (frequency) reveals the answer.\n\nTally marks are a quick way to count while collecting data: four vertical marks and a fifth diagonal mark make a group of five. This makes counting large numbers easier.\n\nOrganising data in tables or arranging numbers in ascending/descending order helps answer questions about the largest, smallest, or most common values.'
      },
      {
        title: '4.2 Pictographs',
        content: 'A pictograph represents data using pictures or symbols. Each symbol stands for a fixed number of items (e.g. one smiley face = 1 student, or one triangle = 10 children).\n\nPictographs allow us to compare quantities at a glance without reading numbers. Partial symbols can represent fractions of the unit.'
      }
    ],
    questions: [
      {
        id: 'd1',
        question: 'Which of these needs data collection?',
        options: ['Capital of India', 'Most popular game in class', 'Date of independence', 'None'],
        answer: 'Most popular game in class',
        explanation: 'You need to ask classmates to find the most popular game.',
        difficulty: 'easy',
        type: 'mcq'
      },
      {
        id: 'd2',
        question: 'In tally marks, a group of five is usually shown as:',
        options: ['Five vertical lines', 'Four vertical lines with a diagonal across them', 'A circle', 'A square'],
        answer: 'Four vertical lines with a diagonal across them',
        explanation: 'This is the standard tally grouping for easy counting.',
        difficulty: 'easy',
        type: 'mcq'
      },
      {
        id: 'd3',
        question: 'In a pictograph where one symbol = 10 children, 3½ symbols represent how many children?',
        options: ['3', '30', '35', '40'],
        answer: '35',
        explanation: '3 × 10 = 30 and half of 10 = 5, total 35.',
        difficulty: 'medium',
        type: 'mcq'
      }
    ]
  }

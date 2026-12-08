import type { Chapter } from '../types'

export const perimeter_area: Chapter = {
    id: 'perimeter-area',
    title: 'Perimeter and Area',
    icon: '📐',
    description: 'Measuring boundaries and regions',
    sections: [
      {
        title: '6.1 Perimeter',
        content: 'The perimeter of a closed plane figure is the total distance around its boundary.\n\nFor a polygon, the perimeter is the sum of the lengths of all its sides.\n\nFormulas:\n• Rectangle: 2 × (length + breadth)\n• Square: 4 × side\n• Triangle: sum of the three sides\n• Equilateral triangle: 3 × side\n• Regular polygon: number of sides × length of one side'
      },
      {
        title: 'Examples and Applications',
        content: 'Perimeter is used to find the length of fencing, lace, tape or rope needed to go around a shape, or the distance covered in one or more rounds of a track.\n\nWhen a shape is cut and rejoined, the perimeter can change even if the area stays the same. Estimating perimeter and then measuring helps develop spatial sense.'
      }
    ],
    questions: [
      {
        id: 'pa1',
        question: 'A rectangle has length 12 cm and breadth 8 cm. What is its perimeter?',
        options: ['20 cm', '40 cm', '96 cm', '32 cm'],
        answer: '40 cm',
        explanation: '2 × (12 + 8) = 2 × 20 = 40 cm.',
        difficulty: 'easy',
        type: 'mcq'
      },
      {
        id: 'pa2',
        question: 'Perimeter of a square of side 1 m is:',
        options: ['1 m', '2 m', '4 m', '8 m'],
        answer: '4 m',
        explanation: '4 × 1 m = 4 m.',
        difficulty: 'easy',
        type: 'mcq'
      },
      {
        id: 'pa3',
        question: 'A triangle has sides 4 cm, 5 cm and 7 cm. What is its perimeter?',
        options: ['16 cm', '15 cm', '14 cm', '20 cm'],
        answer: '16 cm',
        explanation: '4 + 5 + 7 = 16 cm.',
        difficulty: 'easy',
        type: 'mcq'
      },
      {
        id: 'pa4',
        question: 'The cost of fencing a rectangular park of length 150 m and breadth 120 m at ₹40 per metre is:',
        options: ['₹10800', '₹21600', '₹5400', '₹18000'],
        answer: '₹21600',
        explanation: 'Perimeter = 2×(150+120)=540 m. Cost = 540 × 40 = ₹21600.',
        difficulty: 'medium',
        type: 'mcq'
      }
    ]
  }

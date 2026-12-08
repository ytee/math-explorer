import type { Chapter } from '../types'

export const perimeter_area: Chapter = {
  id: 'perimeter-area',
  title: 'Perimeter and Area',
  icon: '📐',
  description: 'Perimeter of polygons and area of rectangles, squares and triangles',
  sections: [
    {
      title: '6.1 Perimeter',
      content: 'The perimeter of a closed plane figure is the distance covered along its boundary when you go around it once.\n\nFor a polygon, perimeter = sum of the lengths of all its sides.\n\n**Rectangle**: Perimeter = 2 × (length + breadth)\nExample: Length 12 cm, breadth 8 cm → Perimeter = 2 × (12 + 8) = 40 cm.\n\n**Square**: Perimeter = 4 × side\nExample: Side 5 cm → Perimeter = 20 cm.\n\n**Triangle**: Perimeter = sum of its three sides.\nExample: Sides 4 cm, 5 cm, 7 cm → Perimeter = 16 cm.\n\nThese formulas are useful for finding missing sides when perimeter is known, and for real-life problems like fencing a field.'
    },
    {
      title: '6.2 Area',
      content: 'Area is the amount of surface enclosed by a closed figure.\n\n**Rectangle**: Area = length × breadth\n**Square**: Area = side × side\n\nUnits: If sides are in cm, area is in square centimetres (cm²).\n\nThe text explores how area changes when shapes are combined or rearranged, and uses unit squares to understand area.\n\nExample: A rectangular field of length 230 m and breadth 120 m has area = 230 × 120 = 27600 m².'
    },
    {
      title: '6.3 Area of a Triangle',
      content: 'Any triangle can be seen as half of a parallelogram (or rectangle) with the same base and height.\n\nArea of a triangle = (1/2) × base × height\n\nThe height is the perpendicular distance from the opposite vertex to the base (or its extension).\n\nThis formula works for all triangles. The text includes activities of drawing borders and finding areas of triangular regions.'
    },
    {
      title: 'Summary',
      content: '• Perimeter = distance around the boundary = sum of all sides.\n• Rectangle: P = 2(l + b), A = l × b\n• Square: P = 4 × side, A = side²\n• Triangle: P = a + b + c, A = (1/2) × base × height\n• Area is measured in square units.'
    }
  ],
  questions: [
    {
      id: 'pa1',
      question: 'The perimeter of a rectangle with length 12 cm and breadth 8 cm is:',
      options: ['20 cm', '40 cm', '96 cm', '30 cm'],
      answer: '40 cm',
      explanation: '2 × (12 + 8) = 40 cm.',
      difficulty: 'easy',
      type: 'mcq'
    },
    {
      id: 'pa2',
      question: 'Perimeter of a square of side 5 cm is:',
      options: ['10 cm', '20 cm', '25 cm', '15 cm'],
      answer: '20 cm',
      explanation: '4 × 5 = 20 cm.',
      difficulty: 'easy',
      type: 'mcq'
    },
    {
      id: 'pa3',
      question: 'A triangle has sides 4 cm, 5 cm and 7 cm. Its perimeter is:',
      options: ['16 cm', '14 cm', '12 cm', '15 cm'],
      answer: '16 cm',
      explanation: '4 + 5 + 7 = 16 cm.',
      difficulty: 'easy',
      type: 'mcq'
    },
    {
      id: 'pa4',
      question: 'Area of a rectangle 15 cm long and 8 cm wide is:',
      options: ['46 cm²', '120 cm²', '23 cm²', '60 cm²'],
      answer: '120 cm²',
      explanation: '15 × 8 = 120 cm².',
      difficulty: 'easy',
      type: 'mcq'
    },
    {
      id: 'pa5',
      question: 'Area of a triangle with base 10 cm and height 6 cm is:',
      options: ['60 cm²', '30 cm²', '16 cm²', '32 cm²'],
      answer: '30 cm²',
      explanation: '(1/2) × 10 × 6 = 30 cm².',
      difficulty: 'medium',
      type: 'mcq'
    },
    {
      id: 'pa6',
      question: 'A square park has perimeter 80 m. What is the length of each side?',
      options: ['20 m', '40 m', '10 m', '16 m'],
      answer: '20 m',
      explanation: 'Side = Perimeter ÷ 4 = 80 ÷ 4 = 20 m.',
      difficulty: 'medium',
      type: 'mcq'
    },
    {
      id: 'pa7',
      question: 'A rectangular field is 230 m long and 120 m broad. Its area is:',
      options: ['27600 m²', '700 m²', '350 m²', '2760 m²'],
      answer: '27600 m²',
      explanation: '230 × 120 = 27600 m².',
      difficulty: 'medium',
      type: 'mcq'
    },
    {
      id: 'pa8',
      question: 'If the perimeter of a rectangle is 14 cm and breadth is 2 cm, the length is:',
      options: ['5 cm', '6 cm', '4 cm', '3 cm'],
      answer: '5 cm',
      explanation: '2(l + 2) = 14 → l + 2 = 7 → l = 5 cm.',
      difficulty: 'medium',
      type: 'mcq'
    },
    {
      id: 'pa9',
      question: 'Which has greater area: a square of side 6 cm or a rectangle of length 8 cm and breadth 4 cm?',
      options: ['Square', 'Rectangle', 'Both equal', 'Cannot say'],
      answer: 'Square',
      explanation: 'Square: 36 cm²; Rectangle: 32 cm².',
      difficulty: 'medium',
      type: 'mcq'
    },
    {
      id: 'pa10',
      question: 'The formula for the area of a triangle is:',
      options: ['base × height', '(1/2) × base × height', '2 × base × height', 'base + height'],
      answer: '(1/2) × base × height',
      explanation: 'Standard formula: half the product of base and corresponding height.',
      difficulty: 'easy',
      type: 'mcq'
    },
    {
      id: 'pa11',
      question: 'Find the perimeter of a square whose area is 49 cm².',
      answer: '28 cm',
      explanation: 'Side = √49 = 7 cm; Perimeter = 4 × 7 = 28 cm.',
      difficulty: 'medium',
      type: 'short'
    },
    {
      id: 'pa12',
      question: 'A farmer wants to fence a rectangular field of length 50 m and breadth 30 m. How much wire is needed for one round of fencing?',
      answer: '160 m',
      explanation: 'Perimeter = 2(50 + 30) = 160 m.',
      difficulty: 'easy',
      type: 'short'
    },
    {
      id: 'pa13',
      question: 'The base of a triangle is 12 cm and its area is 48 cm². Find its height.',
      answer: '8 cm',
      explanation: '(1/2) × 12 × h = 48 → 6h = 48 → h = 8 cm.',
      difficulty: 'medium',
      type: 'short'
    },
    {
      id: 'pa14',
      question: 'How many square centimetres are there in 1 square metre?',
      answer: '10000',
      explanation: '1 m = 100 cm, so 1 m² = 100 × 100 = 10000 cm².',
      difficulty: 'hard',
      type: 'short'
    },
    {
      id: 'pa15',
      question: 'A rectangular garden is 20 m long and 15 m wide. A path 1 m wide is built all around it. What is the area of the path? (Optional challenge)',
      answer: '74 m²',
      explanation: 'Outer rectangle 22 × 17 = 374; garden 20 × 15 = 300; path = 74 m².',
      difficulty: 'hard',
      type: 'short'
    }
  ]
}

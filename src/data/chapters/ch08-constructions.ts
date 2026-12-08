import type { Chapter } from '../types'

export const constructions: Chapter = {
  id: 'constructions',
  title: 'Playing with Constructions',
  icon: '✏️',
  description: 'Using ruler and compass to construct squares, rectangles and explore geometric properties',
  sections: [
    {
      title: '8.1 Artwork',
      content: 'The chapter begins with freehand drawings of interesting figures, then moves to precise constructions using a ruler and compass.\n\nA compass is used to draw circles and arcs. All points on a circle are at the same distance (radius) from the centre.\n\nActivity: Mark a point P. Mark many points that are 4 cm away from P. These points lie on a circle of radius 4 cm centred at P.\n\nThe compass helps draw accurate circles and transfer distances.'
    },
    {
      title: '8.2 Squares and Rectangles',
      content: 'A square has all sides equal and all angles 90°.\nA rectangle has opposite sides equal and all angles 90°.\n\nProperties explored:\n• Diagonals of a square are equal and bisect each other at 90°.\n• Diagonals of a rectangle are equal and bisect each other (but not necessarily at 90°).\n\nThe text encourages drawing these shapes and checking properties with ruler and compass.'
    },
    {
      title: '8.3 Constructing Squares and Rectangles',
      content: 'Using ruler and compass:\n\n**Square of side 5 cm**:\n1. Draw side AB = 5 cm.\n2. At A and B construct perpendiculars (using compass or set square).\n3. Mark points C and D such that AD = BC = 5 cm.\n4. Join CD.\n\n**Rectangle of length 6 cm and breadth 4 cm**:\nSimilar steps with different side lengths.\n\nAccurate construction ensures right angles and equal sides.'
    },
    {
      title: '8.4 An Exploration in Rectangles',
      content: 'Students explore different rectangles with the same perimeter or same area, or with given diagonal lengths.\n\nQuestions include:\n• How many rectangles can be drawn with a given perimeter?\n• What happens to the area when the shape becomes longer and thinner?\n\nThese explorations build intuition about geometric constraints.'
    },
    {
      title: '8.5 Exploring Diagonals of Rectangles and Squares',
      content: 'Diagonals of a rectangle are equal in length.\nDiagonals of a square are equal and perpendicular bisectors of each other.\n\nActivity: Draw a rectangle, measure its diagonals, and verify they are equal.\nDraw a square and check that diagonals intersect at right angles and bisect each other.\n\nThese properties can be used in constructions and proofs later.'
    },
    {
      title: '8.6 Points Equidistant from Two Given Points',
      content: 'The set of points equidistant from two given points A and B lies on the perpendicular bisector of the segment AB.\n\nConstruction: To find the perpendicular bisector, draw arcs of the same radius from A and B that intersect at two points; the line joining those points is the perpendicular bisector.\n\nThis is a fundamental compass-and-ruler construction used in many geometric drawings.'
    },
    {
      title: 'Summary',
      content: '• A compass draws circles and transfers distances accurately.\n• Squares and rectangles can be constructed with ruler and compass.\n• Diagonals of rectangles are equal; diagonals of squares are equal and perpendicular.\n• The perpendicular bisector is the set of points equidistant from two given points.\n• Precise constructions help explore and verify geometric properties.'
    }
  ],
  questions: [
    {
      id: 'cn1',
      question: 'All points at a fixed distance from a given point lie on a:',
      options: ['Straight line', 'Circle', 'Square', 'Rectangle'],
      answer: 'Circle',
      explanation: 'Definition of a circle: set of points at equal distance (radius) from the centre.',
      difficulty: 'easy',
      type: 'mcq'
    },
    {
      id: 'cn2',
      question: 'Which tool is used to draw a circle accurately?',
      options: ['Ruler only', 'Compass', 'Protractor', 'Set square'],
      answer: 'Compass',
      explanation: 'A compass is designed to draw circles of a given radius.',
      difficulty: 'easy',
      type: 'mcq'
    },
    {
      id: 'cn3',
      question: 'In a square, all angles are:',
      options: ['60°', '90°', '45°', '180°'],
      answer: '90°',
      explanation: 'By definition, a square has four right angles.',
      difficulty: 'easy',
      type: 'mcq'
    },
    {
      id: 'cn4',
      question: 'The diagonals of a rectangle are:',
      options: ['Always unequal', 'Always equal', 'Perpendicular always', 'None of these'],
      answer: 'Always equal',
      explanation: 'Diagonals of a rectangle are equal in length.',
      difficulty: 'medium',
      type: 'mcq'
    },
    {
      id: 'cn5',
      question: 'The diagonals of a square:',
      options: ['Are equal and bisect each other at 90°', 'Are unequal', 'Do not bisect each other', 'Are parallel'],
      answer: 'Are equal and bisect each other at 90°',
      explanation: 'Key property of a square.',
      difficulty: 'medium',
      type: 'mcq'
    },
    {
      id: 'cn6',
      question: 'To construct a square of side 4 cm, the first step is usually:',
      options: ['Draw a circle', 'Draw one side of 4 cm', 'Draw a diagonal', 'Measure an angle of 45°'],
      answer: 'Draw one side of 4 cm',
      explanation: 'Start by drawing one side accurately with the ruler.',
      difficulty: 'easy',
      type: 'mcq'
    },
    {
      id: 'cn7',
      question: 'Points equidistant from two given points A and B lie on the:',
      options: ['Angle bisector', 'Perpendicular bisector of AB', 'Circle with diameter AB', 'Median'],
      answer: 'Perpendicular bisector of AB',
      explanation: 'Standard locus theorem.',
      difficulty: 'medium',
      type: 'mcq'
    },
    {
      id: 'cn8',
      question: 'A rectangle has length 6 cm and breadth 4 cm. Its perimeter is:',
      options: ['10 cm', '20 cm', '24 cm', '12 cm'],
      answer: '20 cm',
      explanation: '2 × (6 + 4) = 20 cm.',
      difficulty: 'easy',
      type: 'mcq'
    },
    {
      id: 'cn9',
      question: 'When using a compass to draw a circle of radius 5 cm, the distance between the needle and the pencil tip should be:',
      options: ['5 cm', '10 cm', '2.5 cm', 'Any distance'],
      answer: '5 cm',
      explanation: 'The opening of the compass equals the radius.',
      difficulty: 'easy',
      type: 'mcq'
    },
    {
      id: 'cn10',
      question: 'Which of the following is true for both squares and rectangles?',
      options: ['All sides equal', 'Diagonals equal', 'All angles 60°', 'Diagonals perpendicular'],
      answer: 'Diagonals equal',
      explanation: 'Both have equal diagonals; only the square has perpendicular diagonals and all sides equal.',
      difficulty: 'medium',
      type: 'mcq'
    },
    {
      id: 'cn11',
      question: 'Describe briefly how to construct a square of side 5 cm using ruler and compass.',
      answer: 'Draw AB = 5 cm. Construct perpendiculars at A and B. Mark D and C at 5 cm on the perpendiculars. Join CD.',
      explanation: 'Ensures all sides equal and all angles 90°.',
      difficulty: 'medium',
      type: 'short'
    },
    {
      id: 'cn12',
      question: 'What is the radius of the circle that passes through all four vertices of a square of side 6 cm? (Optional)',
      answer: '3√2 cm (half the diagonal)',
      explanation: 'Diagonal = 6√2; circumradius = half the diagonal = 3√2 cm.',
      difficulty: 'hard',
      type: 'short'
    },
    {
      id: 'cn13',
      question: 'Why do we use a compass instead of freehand drawing for accurate geometric figures?',
      answer: 'Compass gives precise equal distances and perfect circles; freehand is approximate.',
      explanation: 'Precision is essential for constructions that verify properties.',
      difficulty: 'easy',
      type: 'short'
    },
    {
      id: 'cn14',
      question: 'In a square, the diagonals intersect at:',
      options: ['90° and bisect each other', '60°', 'Do not intersect', '45° only'],
      answer: '90° and bisect each other',
      explanation: 'Diagonals of a square are perpendicular bisectors of each other.',
      difficulty: 'medium',
      type: 'mcq'
    },
    {
      id: 'cn15',
      question: 'Name one real-life use of the perpendicular bisector construction.',
      answer: 'Finding the centre of a circular object, or dividing a segment into two equal parts accurately',
      explanation: 'Useful in design, architecture and geometry.',
      difficulty: 'medium',
      type: 'short'
    }
  ]
}

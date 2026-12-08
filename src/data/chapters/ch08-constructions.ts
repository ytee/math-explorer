import type { Chapter } from '../types'

export const constructions: Chapter = {
  id: 'constructions',
  title: 'Playing with Constructions',
  icon: '✏️',
  description: 'Using ruler and compass to construct squares, rectangles, explore diagonals and geometric loci',
  sections: [
    {
      title: '8.1 Artwork and the Compass',
      content: 'The chapter opens with freehand artwork and then introduces precise tools.\n\nA **compass** is used to draw circles and arcs. Every point on a circle is exactly the same distance (the radius) from the centre.\n\nActivity: Mark a point P. Using a compass set to 4 cm, mark many points that are 4 cm away from P. All these points lie on a circle of radius 4 cm centred at P.\n\nYou can also transfer distances with a compass (open the compass between two points, then mark the same distance elsewhere).\n\nCurves include straight lines, circles, and many other shapes that can be drawn with a pencil.'
    },
    {
      title: '8.2 Squares and Rectangles — Properties',
      content: 'A **rectangle** has:\nR1) Opposite sides equal in length\nR2) All angles equal to 90°\n\nA **square** has:\nS1) All four sides equal in length\nS2) All angles equal to 90°\n\nNaming: In rectangle ABCD, AB and CD are one pair of opposite sides; AD and BC are the other pair. The four corners are the vertices.\n\nThese properties can be checked with a ruler and set-square or compass after construction.'
    },
    {
      title: '8.3 Constructing Squares and Rectangles',
      content: '**To construct a square of side 5 cm**:\n1. Draw base AB = 5 cm with a ruler.\n2. At point A, construct a perpendicular line (using compass method or set-square).\n3. On this perpendicular, mark point D such that AD = 5 cm.\n4. At point B, construct a perpendicular and mark point C such that BC = 5 cm.\n5. Join CD. All sides equal and all angles 90°.\n\n**To construct a rectangle of length 7 cm and breadth 4 cm**:\nSame steps, but AD = BC = 4 cm while AB = CD = 7 cm.\n\nYou can also construct when one side and a diagonal are given (e.g., side 5 cm, diagonal 7 cm) by drawing the base, erecting a perpendicular, and using the compass set to the diagonal length to locate the opposite vertex.'
    },
    {
      title: '8.4 Explorations with Rectangles',
      content: 'Explore rectangles that can be divided into identical squares:\n\n• A rectangle made of two identical squares has length = 2 × breadth.\n• A rectangle made of three identical squares has length = 3 × breadth.\n\nMethod: Draw one square first (any side length), then attach identical squares using compass to transfer the side length.\n\nOther explorations:\n• Rectangles with the same perimeter but different areas.\n• How area changes when a rectangle becomes longer and thinner.\n• Placing points X and Y at equal distances from A and B and observing the figure ABYX.'
    },
    {
      title: '8.5 Exploring Diagonals of Rectangles and Squares',
      content: '**Diagonals** join opposite vertices.\n\nProperties:\n• In a **rectangle**, the two diagonals are equal in length and bisect each other (cut each other into two equal parts).\n• In a **square**, the diagonals are equal, bisect each other, and are perpendicular (intersect at 90°).\n\nYou can verify these by constructing the shapes and measuring the diagonals with a ruler or compass.\n\nThe intersection point of the diagonals is the centre of the figure.'
    },
    {
      title: '8.6 Points Equidistant from Two Given Points',
      content: 'The set of all points that are at the same distance from two fixed points A and B is the **perpendicular bisector** of the segment AB.\n\nConstruction of the perpendicular bisector of AB:\n1. Draw segment AB.\n2. Open the compass to more than half of AB.\n3. With centre A draw arcs above and below AB.\n4. With centre B (same radius) draw arcs that intersect the previous ones.\n5. Join the two intersection points. This line is the perpendicular bisector; it cuts AB at its midpoint at 90°.\n\nAny point on this line is equidistant from A and B.\n\nThis construction is useful for finding the centre of a circle, dividing a segment into two equal parts, and many other geometric tasks.'
    },
    {
      title: 'Summary of Key Ideas',
      content: '• A compass draws perfect circles and transfers distances accurately.\n• Squares and rectangles are defined by equal sides (all or opposite) and right angles.\n• Precise constructions use ruler + compass (or set-square) to guarantee properties.\n• Diagonals of rectangles and squares have special properties that can be verified by measurement.\n• The perpendicular bisector is the locus of points equidistant from two given points.\n• Planning with a rough diagram before constructing helps.'
    }
  ],
  questions: [
    {
      id: 'cn1',
      question: 'What tool is used to draw a perfect circle?',
      options: ['Ruler only', 'Compass', 'Protractor', 'Set-square'],
      answer: 'Compass',
      explanation: 'A compass draws a circle by keeping a constant distance (radius) from a fixed centre.',
      difficulty: 'easy',
      type: 'mcq'
    },
    {
      id: 'cn2',
      question: 'In a rectangle, opposite sides are:',
      options: ['Always unequal', 'Equal in length', 'Perpendicular', 'Parallel only'],
      answer: 'Equal in length',
      explanation: 'By definition, opposite sides of a rectangle are equal.',
      difficulty: 'easy',
      type: 'mcq'
    },
    {
      id: 'cn3',
      question: 'All angles in a square measure:',
      options: ['45°', '60°', '90°', '180°'],
      answer: '90°',
      explanation: 'A square has four right angles.',
      difficulty: 'easy',
      type: 'mcq'
    },
    {
      id: 'cn4',
      question: 'To construct a square of side 6 cm, after drawing the base you must:',
      options: ['Draw any lines', 'Construct perpendiculars at the ends of the base', 'Only measure with a ruler', 'Draw diagonals first'],
      answer: 'Construct perpendiculars at the ends of the base',
      explanation: 'Right angles are essential for a square.',
      difficulty: 'medium',
      type: 'mcq'
    },
    {
      id: 'cn5',
      question: 'Diagonals of a rectangle:',
      options: ['Are unequal', 'Are equal and bisect each other', 'Are perpendicular', 'Do not intersect'],
      answer: 'Are equal and bisect each other',
      explanation: 'This is a key property of rectangles.',
      difficulty: 'medium',
      type: 'mcq'
    },
    {
      id: 'cn6',
      question: 'Diagonals of a square:',
      options: ['Are unequal', 'Bisect each other at 90°', 'Never intersect', 'Are of different lengths'],
      answer: 'Bisect each other at 90°',
      explanation: 'In a square the diagonals are equal, bisect each other, and are perpendicular.',
      difficulty: 'medium',
      type: 'mcq'
    },
    {
      id: 'cn7',
      question: 'The set of points equidistant from two given points A and B is the:',
      options: ['Angle bisector', 'Perpendicular bisector of AB', 'Circle through A and B', 'Median'],
      answer: 'Perpendicular bisector of AB',
      explanation: 'This is the definition of the perpendicular bisector locus.',
      difficulty: 'medium',
      type: 'mcq'
    },
    {
      id: 'cn8',
      question: 'A rectangle that can be divided into two identical squares has:',
      options: ['Length = breadth', 'Length = 2 × breadth', 'Length = 3 × breadth', 'No special relation'],
      answer: 'Length = 2 × breadth',
      explanation: 'Two equal squares side by side make a rectangle whose length is twice the side of the square.',
      difficulty: 'medium',
      type: 'mcq'
    },
    {
      id: 'cn9',
      question: 'Which of the following is true for both a square and a rectangle?',
      options: ['All sides equal', 'Diagonals are equal', 'All angles 60°', 'Diagonals are perpendicular'],
      answer: 'Diagonals are equal',
      explanation: 'Both have equal diagonals; only the square has all sides equal and perpendicular diagonals.',
      difficulty: 'medium',
      type: 'mcq'
    },
    {
      id: 'cn10',
      question: 'Describe the steps to construct a square of side 5 cm using ruler and compass.',
      answer: 'Draw AB = 5 cm. Construct perpendiculars at A and B. Mark D and C 5 cm along the perpendiculars. Join CD.',
      explanation: 'This ensures all sides equal and all angles 90°.',
      difficulty: 'medium',
      type: 'short'
    },
    {
      id: 'cn11',
      question: 'How do you transfer a length using a compass?',
      answer: 'Open the compass between the two points of the given length, then place the compass point at the new starting location and mark the arc.',
      explanation: 'This copies the distance accurately without a ruler.',
      difficulty: 'easy',
      type: 'short'
    },
    {
      id: 'cn12',
      question: 'What is the length of each diagonal of a square of side 4 cm?',
      answer: '4√2 cm (approximately 5.66 cm)',
      explanation: 'Diagonal of a square = side × √2.',
      difficulty: 'hard',
      type: 'short'
    },
    {
      id: 'cn13',
      question: 'Why is a rough diagram useful before constructing a figure?',
      answer: 'It helps plan the order of steps and identify which lengths or angles to construct first.',
      explanation: 'Planning prevents mistakes and makes construction efficient.',
      difficulty: 'easy',
      type: 'short'
    },
    {
      id: 'cn14',
      question: 'In the perpendicular bisector construction, the two arcs from A and B must:',
      options: ['Have different radii', 'Intersect above and below the segment', 'Be drawn with a ruler', 'Pass through the midpoint only'],
      answer: 'Intersect above and below the segment',
      explanation: 'The joining line of the intersection points is the perpendicular bisector.',
      difficulty: 'medium',
      type: 'mcq'
    },
    {
      id: 'cn15',
      question: 'Name one practical use of the perpendicular bisector construction.',
      answer: 'Finding the centre of a circle that passes through two points, or dividing a line segment into two equal parts accurately.',
      explanation: 'Common in geometry, design and architecture.',
      difficulty: 'medium',
      type: 'short'
    },
    {
      id: 'cn16',
      question: 'To construct a rectangle with one side 5 cm and diagonal 7 cm, which length do you set the compass to when locating the opposite vertex?',
      answer: '7 cm (the diagonal length)',
      explanation: 'From one end of the base you swing an arc of radius equal to the diagonal.',
      difficulty: 'medium',
      type: 'short'
    },
    {
      id: 'cn17',
      question: 'Are the diagonals of a rectangle perpendicular? (Yes/No + reason)',
      answer: 'No. Only in a square (a special rectangle) are the diagonals perpendicular.',
      explanation: 'In a general rectangle the diagonals are equal and bisect each other but do not meet at 90°.',
      difficulty: 'medium',
      type: 'short'
    }
  ]
}

import type { Chapter } from '../types'

export const chapters: Chapter[] = [
  {
    id: 'patterns',
    title: 'Patterns in Mathematics',
    icon: '🔢',
    description: 'Discover patterns in numbers and shapes',
    sections: [
      {
        title: 'What is Mathematics?',
        content: 'Mathematics is the search for patterns and the explanations for why those patterns exist. Patterns are everywhere — in nature, shopping, games, weather, and technology.'
      },
      {
        title: 'Number Sequences',
        content: 'Sequences like counting numbers, odd/even numbers, squares, cubes, and Virahānka (Fibonacci-like) numbers follow clear rules.',
        example: 'Counting: 1, 2, 3, 4, 5, ...\nSquares: 1, 4, 9, 16, 25, ...\nTriangular: 1, 3, 6, 10, 15, ...'
      }
    ],
    questions: [
      {
        id: 'p1',
        question: 'What is the next number in the sequence: 1, 3, 5, 7, 9, ...?',
        options: ['10', '11', '12', '13'],
        answer: '11',
        explanation: 'These are odd numbers. Next is 11.',
        difficulty: 'easy',
        type: 'mcq'
      },
      {
        id: 'p2',
        question: 'What is the 6th square number?',
        options: ['25', '36', '49', '16'],
        answer: '36',
        explanation: '1²=1, 2²=4, 3²=9, 4²=16, 5²=25, 6²=36.',
        difficulty: 'easy',
        type: 'mcq'
      },
      {
        id: 'p3',
        question: 'The sequence 1, 2, 3, 5, 8, 13, ... is called:',
        options: ['Counting numbers', 'Virahānka numbers', 'Powers of 2', 'Triangular numbers'],
        answer: 'Virahānka numbers',
        explanation: 'Each number is the sum of the two before it.',
        difficulty: 'medium',
        type: 'mcq'
      },
      {
        id: 'p4',
        question: 'Write the next three numbers in the triangular sequence: 1, 3, 6, 10, 15, ...',
        answer: '21, 28, 36',
        explanation: 'Add consecutive numbers: 15+6=21, 21+7=28, 28+8=36.',
        difficulty: 'medium',
        type: 'short'
      }
    ]
  },
  {
    id: 'lines-angles',
    title: 'Lines and Angles',
    icon: '📏',
    description: 'Points, lines, rays, segments and angles',
    sections: [
      {
        title: 'Point',
        content: 'A point is a precise location with no length, breadth or height. We name points with capital letters (Point A, Point B).'
      },
      {
        title: 'Line Segment',
        content: 'A line segment has two end points. It is the shortest path between two points. Written as AB̅.'
      },
      {
        title: 'Line and Ray',
        content: 'A line extends forever in both directions. A ray starts at one point and goes forever in one direction.'
      }
    ],
    questions: [
      {
        id: 'la1',
        question: 'How many lines can pass through a single point?',
        options: ['1', '2', 'Infinite', '0'],
        answer: 'Infinite',
        explanation: 'Infinitely many lines can pass through one point.',
        difficulty: 'easy',
        type: 'mcq'
      },
      {
        id: 'la2',
        question: 'How many different lines can pass through two distinct points?',
        options: ['1', '2', 'Infinite', 'None'],
        answer: '1',
        explanation: 'Exactly one unique line passes through any two distinct points.',
        difficulty: 'easy',
        type: 'mcq'
      },
      {
        id: 'la3',
        question: 'A ray has:',
        options: ['Two end points', 'One end point', 'No end points', 'Three end points'],
        answer: 'One end point',
        explanation: 'A ray has a starting point and extends infinitely in one direction.',
        difficulty: 'medium',
        type: 'mcq'
      }
    ]
  },
  {
    id: 'number-play',
    title: 'Number Play',
    icon: '🎲',
    description: 'Numbers that tell us things and supercells',
    sections: [
      {
        title: 'Numbers can Tell us Things',
        content: 'Children standing in a line say a number based on how many taller neighbours they have (0, 1, or 2).'
      },
      {
        title: 'Supercells',
        content: 'A cell is a supercell if its number is larger than its adjacent cells.'
      }
    ],
    questions: [
      {
        id: 'np1',
        question: 'In the height game, a child says "2" if:',
        options: ['Both neighbours are shorter', 'Both neighbours are taller', 'One neighbour is taller', 'No one is taller'],
        answer: 'Both neighbours are taller',
        explanation: '2 means both children next to them are taller.',
        difficulty: 'easy',
        type: 'mcq'
      },
      {
        id: 'np2',
        question: 'Which number is a supercell in the row: 10, 25, 18, 40, 30?',
        options: ['10', '25', '18', '40'],
        answer: '40',
        explanation: '40 is larger than both its neighbours (18 and 30).',
        difficulty: 'medium',
        type: 'mcq'
      }
    ]
  },
  {
    id: 'data',
    title: 'Data Handling and Presentation',
    icon: '📊',
    description: 'Collecting, organising and presenting data',
    sections: [
      {
        title: 'What is Data?',
        content: 'Data is any collection of facts, numbers, measures or observations that give information.'
      },
      {
        title: 'Tally Marks',
        content: 'We use tally marks to count quickly. Every fifth mark is a diagonal line crossing the previous four.'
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
      }
    ]
  },
  {
    id: 'prime',
    title: 'Prime Time',
    icon: '🔢',
    description: 'Multiples, factors and the Idli-Vada game',
    sections: [
      {
        title: 'Idli-Vada Game',
        content: 'Say “idli” for multiples of 3, “vada” for multiples of 5, and “idli-vada” for common multiples (multiples of 15).'
      },
      {
        title: 'Factors',
        content: 'Factors of a number divide it exactly. The factors of 24 are 1, 2, 3, 4, 6, 8, 12, 24.'
      }
    ],
    questions: [
      {
        id: 'pr1',
        question: 'The first number for which players say “idli-vada” is:',
        options: ['3', '5', '15', '30'],
        answer: '15',
        explanation: '15 is the smallest common multiple of 3 and 5.',
        difficulty: 'easy',
        type: 'mcq'
      },
      {
        id: 'pr2',
        question: 'Which of these are factors of 24?',
        options: ['5 and 7', '6 and 8', '9 and 10', '11 and 13'],
        answer: '6 and 8',
        explanation: '6×4=24 and 8×3=24. Both divide 24 exactly.',
        difficulty: 'medium',
        type: 'mcq'
      }
    ]
  },
  {
    id: 'perimeter-area',
    title: 'Perimeter and Area',
    icon: '📐',
    description: 'Measuring boundaries and regions',
    sections: [
      {
        title: 'Perimeter',
        content: 'Perimeter is the total distance around a closed shape. For a rectangle it is 2 × (length + breadth). For a square it is 4 × side.'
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
      }
    ]
  },
  {
    id: 'fractions',
    title: 'Fractions',
    icon: '🍕',
    description: 'Equal shares and fractional units',
    sections: [
      {
        title: 'Fractional Units',
        content: 'When one whole is divided into equal parts, each part is a fractional unit (½, ⅓, ¼, …). Sharing with more people gives a smaller share.'
      }
    ],
    questions: [
      {
        id: 'f1',
        question: 'Which is greater: ½ or ¼?',
        options: ['½', '¼', 'They are equal', 'Cannot say'],
        answer: '½',
        explanation: 'When one roti is shared by 2 children each gets ½; when shared by 4 each gets ¼. So ½ > ¼.',
        difficulty: 'easy',
        type: 'mcq'
      },
      {
        id: 'f2',
        question: 'Three guavas weigh 1 kg together. Each guava weighs roughly:',
        options: ['⅓ kg', '¼ kg', '½ kg', '1 kg'],
        answer: '⅓ kg',
        explanation: '1 kg ÷ 3 = ⅓ kg each.',
        difficulty: 'medium',
        type: 'mcq'
      }
    ]
  },
  {
    id: 'constructions',
    title: 'Playing with Constructions',
    icon: '✏️',
    description: 'Drawing with ruler and compass',
    sections: [
      {
        title: 'Using a Compass',
        content: 'A compass draws circles. The fixed point is the centre and the distance to the pencil is the radius. All points on the circle are the same distance from the centre.'
      }
    ],
    questions: [
      {
        id: 'c1',
        question: 'All points on a circle are at the same distance from the:',
        options: ['Any point', 'Centre', 'Edge', 'Radius'],
        answer: 'Centre',
        explanation: 'The distance from the centre to any point on the circle is the radius.',
        difficulty: 'easy',
        type: 'mcq'
      }
    ]
  }
]

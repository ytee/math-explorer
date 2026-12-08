import type { Chapter } from '../types'

export const chapters: Chapter[] = [
  {
    id: 'patterns',
    title: 'Patterns in Mathematics',
    icon: '🔢',
    description: 'Discover patterns in numbers and shapes',
    sections: [
      {
        title: '1.1 What is Mathematics?',
        content: 'Mathematics is largely the search for patterns and the reasons why those patterns exist. Patterns appear everywhere — in nature, at home and school, in the motion of the sun, moon and stars, and in everyday activities such as shopping, cooking, playing games, understanding weather, and using technology.\n\nDiscovering and explaining patterns is a creative process. Mathematicians see mathematics as both an art and a science. The goal is not only to find patterns but also to understand why they occur, so the explanations can be used in many other situations and help move human knowledge forward.\n\nExamples include the patterns in the motion of planets and stars that led to the theory of gravitation (allowing satellites and rockets), and patterns in genomes that help diagnose and treat diseases.'
      },
      {
        title: '1.2 Patterns in Numbers',
        content: 'One of the most basic kinds of mathematical patterns is patterns in whole numbers: 0, 1, 2, 3, 4, …\n\nThe branch of mathematics that studies patterns in whole numbers is called number theory.\n\nNumber sequences are among the simplest and most fascinating patterns mathematicians study. Important examples include:\n\n• All 1’s: 1, 1, 1, 1, 1, …\n• Counting numbers: 1, 2, 3, 4, 5, 6, 7, …\n• Odd numbers: 1, 3, 5, 7, 9, 11, 13, …\n• Even numbers: 2, 4, 6, 8, 10, 12, 14, …\n• Triangular numbers: 1, 3, 6, 10, 15, 21, 28, …\n• Squares: 1, 4, 9, 16, 25, 36, 49, …\n• Cubes: 1, 8, 27, 64, 125, 216, …\n• Virahānka numbers: 1, 2, 3, 5, 8, 13, 21, …\n• Powers of 2: 1, 2, 4, 8, 16, 32, 64, …\n• Powers of 3: 1, 3, 9, 27, 81, 243, 729, …',
        example: 'Counting: 1, 2, 3, 4, 5, ...\nSquares: 1, 4, 9, 16, 25, ...\nTriangular: 1, 3, 6, 10, 15, ...\nVirahānka: 1, 2, 3, 5, 8, 13, ...'
      },
      {
        title: '1.3 Visualising Number Sequences',
        content: 'Many number sequences can be shown with pictures. Drawing dots, squares, or cubes helps us understand the pattern more clearly.\n\nFor example:\n• All 1’s can be shown as single dots.\n• Counting numbers as rows of increasing dots.\n• Odd and even numbers as growing groups of dots.\n• Triangular numbers as dots arranged in triangles.\n• Squares as perfect square grids of dots.\n• Cubes as solid cubes made of smaller cubes.\n\nThe same number can sometimes be shown in more than one way. For instance, 36 is both a triangular number and a square number. Hexagonal numbers (1, 7, 19, 37, …) can also be drawn with dots in hexagon shapes. Powers of 2 can be visualised as growing connected groups of dots or lines.'
      },
      {
        title: '1.4 Relations among Number Sequences',
        content: 'Number sequences are often related in surprising ways.\n\nOne beautiful relation: adding consecutive odd numbers gives square numbers.\n1 = 1\n1 + 3 = 4\n1 + 3 + 5 = 9\n1 + 3 + 5 + 7 = 16\n1 + 3 + 5 + 7 + 9 = 25\nand so on.\n\nThis can be explained with a picture of a square grid that is partitioned into layers of 1, 3, 5, 7, … dots.\n\nAnother pattern: adding counting numbers up and then down also produces square numbers:\n1 = 1\n1 + 2 + 1 = 4\n1 + 2 + 3 + 2 + 1 = 9\n1 + 2 + 3 + 4 + 3 + 2 + 1 = 16\nand so on.\n\nOther interesting relations include:\n• Adding pairs of consecutive triangular numbers gives square numbers.\n• Adding powers of 2 and then adding 1 produces numbers related to powers of 2.\n• Multiplying triangular numbers by 6 and adding 1 produces hexagonal numbers.\n• Adding hexagonal numbers relates to cube numbers.\n\nPictures often make these relations clear and show why they continue forever.'
      },
      {
        title: '1.5 Patterns in Shapes',
        content: 'Mathematics also studies patterns in shapes. These can be in one, two, or three dimensions (or more). The branch that studies shape patterns is called geometry.\n\nImportant shape sequences include:\n• Regular polygons: triangle, quadrilateral (square), pentagon, hexagon, heptagon, octagon, nonagon, decagon, …\n• Complete graphs: K2, K3, K4, K5, K6, …\n• Stacked squares (growing square grids)\n• Stacked triangles (growing triangular grids)\n• Koch snowflake (a fractal-like curve that becomes more detailed with each step)\n\nIn regular polygons, all sides are equal and all angles are equal.'
      },
      {
        title: '1.6 Relation to Number Sequences',
        content: 'Shape sequences are often linked to number sequences.\n\nFor regular polygons, the number of sides (and also the number of corners) follows the counting numbers starting from 3: 3, 4, 5, 6, 7, 8, 9, 10, …\n\nFor complete graphs, the number of lines follows a clear pattern related to triangular numbers.\n\nStacked squares give square numbers for the total number of small squares.\n\nStacked triangles give triangular numbers for the total number of small triangles.\n\nThe Koch snowflake sequence has a number of line segments that follows 3, 12, 48, … (3 times powers of 4).\n\nThese connections help us understand both the shapes and the numbers better.'
      },
      {
        title: 'Summary',
        content: 'Mathematics is the search for patterns and the explanations for why they exist.\n\nNumber sequences (counting, odd, even, square, triangular, cube, Virahānka, powers of 2, etc.) are fundamental.\n\nSequences are often related in beautiful ways (for example, sums of odd numbers give squares).\n\nVisualising sequences with pictures makes patterns and relations easier to understand.\n\nShape sequences (regular polygons, complete graphs, stacked squares and triangles, Koch snowflake) are another important type of pattern and are closely connected to number sequences.'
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
      },
      {
        id: 'p5',
        question: 'What is the sum of the first 10 odd numbers?',
        options: ['100', '81', '121', '50'],
        answer: '100',
        explanation: 'The sum of the first n odd numbers is n². For n=10, 10²=100.',
        difficulty: 'medium',
        type: 'mcq'
      },
      {
        id: 'p6',
        question: '36 is both a triangular number and a square number. True or false?',
        options: ['True', 'False'],
        answer: 'True',
        explanation: '36 = 8th triangular number and 6th square number.',
        difficulty: 'easy',
        type: 'mcq'
      },
      {
        id: 'p7',
        question: 'The number of sides in regular polygons starting from a triangle follows which sequence?',
        options: ['1, 2, 3, 4, ...', '3, 4, 5, 6, ...', '2, 4, 6, 8, ...', '1, 3, 5, 7, ...'],
        answer: '3, 4, 5, 6, ...',
        explanation: 'Triangle has 3 sides, quadrilateral 4, pentagon 5, and so on.',
        difficulty: 'easy',
        type: 'mcq'
      },
      {
        id: 'p8',
        question: 'Adding consecutive odd numbers starting from 1 gives which sequence?',
        options: ['Triangular numbers', 'Square numbers', 'Cube numbers', 'Powers of 2'],
        answer: 'Square numbers',
        explanation: '1=1, 1+3=4, 1+3+5=9, 1+3+5+7=16, etc.',
        difficulty: 'medium',
        type: 'mcq'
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

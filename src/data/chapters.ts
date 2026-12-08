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
    description: 'Points, lines, rays, segments, angles and measuring with a protractor',
    sections: [
      {
        title: '2.1 Point',
        content: 'A point is a precise location that has no length, breadth or height. Models for a point include the tip of a compass, the sharpened end of a pencil, or the pointed end of a needle.\n\nPoints are named with capital letters: Point A, Point B, Point Z, etc. The dots we draw represent these precise locations and should be imagined as invisibly thin.'
      },
      {
        title: '2.2 Line Segment',
        content: 'A line segment is the shortest path between two points. It has two definite end points.\n\nIf the end points are A and B, the line segment is written as \\(\\overline{AB}\\) or \\(\\overline{BA}\\). The points A and B are the end points of the segment.\n\nFolding a paper and seeing the crease gives a good everyday model of a line segment. Among all possible routes connecting two points, the line segment is the shortest.'
      },
      {
        title: '2.3 Line',
        content: 'A line is formed when a line segment is extended endlessly in both directions. It has no end points.\n\nA line through points A and B is written as \\(\\overleftrightarrow{AB}\\). Lines are sometimes named with a single lowercase letter such as \\(l\\) or \\(m\\).\n\nAny two distinct points determine exactly one unique line. You cannot draw a complete picture of a line because it goes on forever in both directions.'
      },
      {
        title: '2.4 Ray',
        content: 'A ray is a part of a line that starts at one point (the starting point or initial point) and goes on forever in one direction.\n\nEveryday models include a beam of light from a lighthouse, a torch beam, or sun rays.\n\nA ray starting at A and passing through P is written as \\(\\overrightarrow{AP}\\). The starting point is always written first. The ray also passes through any point beyond P on the same path.\n\nNote: \\(\\overrightarrow{OA}\\) is not the same as \\(\\overrightarrow{AO}\\) because the starting points are different.'
      },
      {
        title: '2.5 Angle',
        content: 'An angle is formed by two rays that share a common starting point. The common starting point is called the vertex. The two rays are called the arms of the angle.\n\nAn angle with vertex B and arms BD and BE is named ∠DBE or ∠EBD (the vertex letter is always in the middle). We can also simply call it Angle B when the context is clear.\n\nThe size of an angle is the amount of rotation or turn needed about the vertex to move one arm onto the other. Opening a book cover, a pair of scissors, or a compass shows angles of different sizes formed by rotation.\n\nReal-life examples: compass arms, scissors blades, spectacles, wallets, and door openings all form angles by turning one part relative to another.'
      },
      {
        title: '2.6 Comparing Angles',
        content: 'Angles can be compared by the amount of turn. A larger turn means a larger angle.\n\nSuperimposition: Place one angle on top of the other so that the vertices coincide. After placing them, the angle whose arm sticks out farther is the larger one.\n\nEqual angles: If the vertices and both arms overlap exactly, the angles are equal in size because the same amount of rotation is needed for both.\n\nAnother method uses a transparent circle: place the centre on the vertex and mark where the arms cross the circle. Comparing the arcs between the marks shows which angle is larger.'
      },
      {
        title: '2.7 Making Rotating Arms',
        content: 'You can make rotating arms using two paper straws and a paper clip:\n1. Take two paper straws and a paper clip.\n2. Insert the straws into the arms of the paper clip.\n3. Your rotating arm is ready!\n\nMake several rotating arms with different angles. Arrange them from smallest to largest by comparing with superimposition.\n\nPassing through a slit: Make an angle-shaped slit in cardboard by tracing one rotating arm. Only the rotating arm whose angle exactly matches the slit will pass through. The lengths of the arms do not matter (as long as they fit in the slit); only the angle between them determines whether it passes.'
      },
      {
        title: '2.8 Special Types of Angles',
        content: 'Straight angle: When the arms of an angle lie in a straight line (half a full turn), it is a straight angle. Opening a book fully on a table makes a straight angle.\n\nRight angle: A straight angle can be divided into two equal angles by folding. Each of these equal angles is a right angle. A right angle looks like the letter L. Two lines that meet at right angles are called perpendicular lines.\n\nA full turn contains four right angles. A straight angle contains two right angles.\n\nAcute angles: Angles smaller than a right angle (less than a quarter turn).\n\nObtuse angles: Angles larger than a right angle but smaller than a straight angle (more than a quarter turn but less than a half turn).\n\nThe words "acute" means sharp and "obtuse" means blunt — matching the appearance of the angles.'
      },
      {
        title: '2.9 Measuring Angles',
        content: 'To measure angles precisely, we divide a full turn into 360 equal parts. Each part is 1 degree, written as 1°.\n\n• Full turn = 360°\n• Straight angle (half turn) = 180°\n• Right angle (quarter turn) = 90°\n\nWhy 360? The division of a circle into 360 parts goes back to ancient times (Rigveda mentions a wheel with 360 spokes). 360 is useful because it is divisible by 1, 2, 3, 4, 5, 6, 8, 9, 10 and 12.\n\nProtractor: A tool used to measure angles. It is usually a semicircle divided into 180 degrees. Place the centre of the protractor on the vertex, align one arm with the 0° mark, and read where the other arm points.\n\nYou can make your own protractor by folding a paper circle repeatedly to mark 180°, 90°, 45°, 135°, etc. Folding in half each time is called bisecting the angle; the crease is the angle bisector.'
      },
      {
        title: '2.10 Drawing Angles',
        content: 'To draw an angle of a given measure (for example 30°) using a protractor:\n\n1. Draw one arm (the base) and mark the vertex.\n2. Place the centre of the protractor on the vertex and align the base arm with the 0° line.\n3. Count to the desired degree measure and mark a point.\n4. Join the vertex to the marked point. This forms the required angle.\n\nPractice games:\n• Guess the measure of an angle by looking at it, then check with a protractor.\n• Draw an angle of a given measure without a protractor, then measure it to see how close you were.\n\nThese games build intuition about angle sizes.'
      },
      {
        title: '2.11 Types of Angles and their Measures',
        content: 'Angles are classified by their degree measures:\n\n• Acute angle: greater than 0° and less than 90°\n• Right angle: exactly 90°\n• Obtuse angle: greater than 90° and less than 180°\n• Straight angle: exactly 180°\n• Reflex angle: greater than 180° and less than 360°\n• Full turn: 360°\n\nWhen measuring angles around a point or in a figure, remember that adjacent angles on a straight line add up to 180°.'
      },
      {
        title: 'Summary',
        content: '• A point determines a location and is denoted by a capital letter.\n• A line segment is the shortest distance between two points, denoted \\(\\overline{ST}\\).\n• A line extends a line segment indefinitely in both directions, denoted \\(\\overleftrightarrow{ST}\\) or by a lowercase letter.\n• A ray starts at one point and goes indefinitely in one direction, denoted \\(\\overrightarrow{DP}\\).\n• An angle is formed by two rays from a common vertex. Its size is the amount of rotation needed to turn one arm onto the other.\n• Angles are measured in degrees. One full rotation is 360°.\n• A protractor is used to measure and draw angles accurately.\n• Types: acute (<90°), right (90°), obtuse (90°–180°), straight (180°), reflex (180°–360°).'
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
        difficulty: 'easy',
        type: 'mcq'
      },
      {
        id: 'la4',
        question: 'In the name ∠ABC, which letter is the vertex?',
        options: ['A', 'B', 'C', 'Any of them'],
        answer: 'B',
        explanation: 'The middle letter is always the vertex.',
        difficulty: 'easy',
        type: 'mcq'
      },
      {
        id: 'la5',
        question: 'A straight angle measures:',
        options: ['90°', '180°', '360°', '45°'],
        answer: '180°',
        explanation: 'A straight angle is half of a full turn, so 180°.',
        difficulty: 'easy',
        type: 'mcq'
      },
      {
        id: 'la6',
        question: 'A right angle measures:',
        options: ['45°', '90°', '180°', '360°'],
        answer: '90°',
        explanation: 'A right angle is a quarter of a full turn, or half of a straight angle.',
        difficulty: 'easy',
        type: 'mcq'
      },
      {
        id: 'la7',
        question: 'An angle of 45° is:',
        options: ['Acute', 'Right', 'Obtuse', 'Reflex'],
        answer: 'Acute',
        explanation: 'Acute angles are greater than 0° and less than 90°.',
        difficulty: 'medium',
        type: 'mcq'
      },
      {
        id: 'la8',
        question: 'An angle of 120° is:',
        options: ['Acute', 'Right', 'Obtuse', 'Reflex'],
        answer: 'Obtuse',
        explanation: 'Obtuse angles are greater than 90° and less than 180°.',
        difficulty: 'medium',
        type: 'mcq'
      },
      {
        id: 'la9',
        question: 'The angle between two adjacent spokes of the Ashoka Chakra (24 spokes) is:',
        options: ['10°', '15°', '20°', '30°'],
        answer: '15°',
        explanation: '360° ÷ 24 = 15°.',
        difficulty: 'medium',
        type: 'mcq'
      },
      {
        id: 'la10',
        question: 'Two angles are equal if, when superimposed, their vertices and arms overlap exactly. True or false?',
        options: ['True', 'False'],
        answer: 'True',
        explanation: 'Exact overlap means the same amount of rotation.',
        difficulty: 'easy',
        type: 'mcq'
      }
    ]
  },
  {
    id: 'number-play',
    title: 'Number Play',
    icon: '🎲',
    description: 'Numbers that tell us things, supercells, palindromes and Kaprekar',
    sections: [
      {
        title: '3.1 Numbers can Tell us Things',
        content: 'Children standing in a line can use numbers to describe their situation. Each child says a number equal to how many taller neighbours they have:\n\n• 0 if neither neighbour is taller\n• 1 if exactly one neighbour is taller\n• 2 if both neighbours are taller\n\nThis creates interesting patterns and constraints depending on the heights.'
      },
      {
        title: '3.2 Supercells',
        content: 'In a grid of numbers, a cell is a supercell if its number is larger than every adjacent cell (left, right, and in multi-row grids also up and down).\n\nSupercells create visual patterns. Exploring how to place numbers to maximise or minimise supercells reveals number relationships.'
      },
      {
        title: '3.3 Patterns of Numbers on the Number Line',
        content: 'Number lines help us place and compare numbers accurately. Marking positions, finding midpoints, and ordering numbers on a line strengthens understanding of place value and relative size.'
      },
      {
        title: '3.4 Playing with Digits',
        content: 'Digit sums (adding the digits of a number) create interesting patterns. For example, many different numbers can share the same digit sum.\n\nCounting how often a particular digit appears (e.g. the digit 7 from 1 to 100) is another digit-based investigation.'
      },
      {
        title: '3.5 Pretty Palindromic Patterns',
        content: 'Palindromic numbers read the same forwards and backwards (e.g. 121, 3443, 7).\n\nA fun process is reverse-and-add: take a number, reverse its digits, add them, and repeat until you reach a palindrome. Most 2-digit numbers eventually reach a palindrome this way.'
      },
      {
        title: '3.6 The Magic Number of Kaprekar',
        content: 'D.R. Kaprekar discovered that for most 4-digit numbers (with at least two different digits):\n\n1. Form the largest number from the digits\n2. Form the smallest number from the digits\n3. Subtract the smaller from the larger\n4. Repeat with the result\n\nYou always reach the Kaprekar constant 6174.'
      },
      {
        title: '3.7 Clock and Calendar Numbers',
        content: 'Times and dates often form interesting number patterns (e.g. 12:21, 4:44, or dates that are palindromes). Exploring these connects number play with everyday life.'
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
      },
      {
        id: 'np3',
        question: 'Which of these is a palindrome?',
        options: ['123', '121', '132', '144'],
        answer: '121',
        explanation: '121 reads the same forwards and backwards.',
        difficulty: 'easy',
        type: 'mcq'
      },
      {
        id: 'np4',
        question: 'The Kaprekar constant for 4-digit numbers is:',
        options: ['495', '6174', '1089', '2178'],
        answer: '6174',
        explanation: 'Repeated largest-minus-smallest on 4-digit numbers leads to 6174.',
        difficulty: 'medium',
        type: 'mcq'
      }
    ]
  }
]
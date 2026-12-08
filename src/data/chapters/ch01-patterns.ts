import type { Chapter } from '../types'

export const patterns: Chapter = {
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
    
      ,
      {
        id: 'p9',
        question: 'What are the next three Virahānka (Fibonacci-like) numbers after 1, 2, 3, 5, 8, 13?',
        answer: '21, 34, 55',
        explanation: 'Each number is the sum of the two before it: 13+8=21, 21+13=34, 34+21=55.',
        difficulty: 'medium',
        type: 'short'
      },
      {
        id: 'p10',
        question: 'The sequence 1, 4, 9, 16, 25, ... consists of:',
        options: ['Triangular numbers', 'Square numbers', 'Cube numbers', 'Powers of 2'],
        answer: 'Square numbers',
        explanation: 'These are 1², 2², 3², 4², 5², ...',
        difficulty: 'easy',
        type: 'mcq'
      },
      {
        id: 'p11',
        question: 'How many sides does the 5th regular polygon in the sequence starting from a triangle have?',
        options: ['5', '6', '7', '8'],
        answer: '7',
        explanation: 'Triangle (3), quadrilateral (4), pentagon (5), hexagon (6), heptagon (7).',
        difficulty: 'medium',
        type: 'mcq'
      },
      {
        id: 'p12',
        question: 'Powers of 2: 1, 2, 4, 8, 16, 32, ... What is the 8th term?',
        answer: '128',
        explanation: '2⁷ = 128 (starting from 2⁰ = 1 as the first term).',
        difficulty: 'medium',
        type: 'short'
      },
      {
        id: 'p13',
        question: 'Why do mathematicians study patterns in numbers?',
        options: ['Only for fun', 'To understand why they occur and apply the ideas elsewhere', 'Because numbers are random', 'To avoid shapes'],
        answer: 'To understand why they occur and apply the ideas elsewhere',
        explanation: 'Finding the reason behind a pattern allows it to be used in many other situations.',
        difficulty: 'easy',
        type: 'mcq'
      },
      {
        id: 'p14',
        question: 'Triangular numbers can be visualised as dots arranged in the shape of:',
        options: ['A square', 'A triangle', 'A circle', 'A cube'],
        answer: 'A triangle',
        explanation: 'The name comes from the triangular arrangement of dots.',
        difficulty: 'easy',
        type: 'mcq'
      },
      {
        id: 'p15',
        question: 'The sum of the first n counting numbers is the nth triangular number. What is the 7th triangular number?',
        answer: '28',
        explanation: '1+2+3+4+5+6+7 = 28.',
        difficulty: 'medium',
        type: 'short'
      }

    ]
  }

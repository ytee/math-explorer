import type { Chapter } from '../types'

export const number_play: Chapter = {
  id: 'number-play',
  title: 'Number Play',
  icon: '🎲',
  description: 'Numbers that tell us things, supercells, palindromes, Kaprekar and estimation',
  sections: [
    {
      title: '3.1 Numbers can Tell us Things',
      content: 'Children standing in a line can use numbers to describe their situation. Each child says a number equal to how many taller neighbours they have:\n\n• 0 if neither neighbour is taller\n• 1 if exactly one neighbour is taller\n• 2 if both neighbours are taller\n\nThis creates interesting patterns and constraints depending on the heights.\n\nQuestions to explore:\n• Can the children at the ends say 2?\n• Can everyone say only 0s?\n• Can two children next to each other say the same number?\n• For 5 children of different heights, is the sequence 1,1,1,1,1 possible?\n• Is 0,1,2,1,0 possible?\n• How can you arrange them so the maximum number say 2?'
    },
    {
      title: '3.2 Supercells',
      content: 'In a grid of numbers, a cell is a supercell if its number is larger than every adjacent cell (left, right, and in multi-row grids also up and down).\n\nExample: In the row 43, 79, 75, 63, 10, 29, 28, 34 — the supercells are 79, 29 and 34.\n\nExplorations:\n• The largest number is always a supercell.\n• The smallest number is never a supercell (unless it is the only number).\n• To maximise supercells, place large numbers next to smaller ones in a high-low pattern.\n• You can fill a table so there are no supercells by arranging numbers in strictly increasing or decreasing order.\n\nIn 2D grids, a supercell must be larger than its up, down, left and right neighbours.'
    },
    {
      title: '3.3 Patterns of Numbers on the Number Line',
      content: 'Number lines help us place and compare numbers accurately. Marking positions, finding midpoints, and ordering numbers on a line strengthens understanding of place value and relative size.\n\nPractice placing numbers such as 2180, 2754, 1500, 3600, 9950, etc. on a number line from 1000 to 10000, and identifying the smallest and largest in each sequence.'
    },
    {
      title: '3.4 Playing with Digits',
      content: 'There are 9 one-digit numbers (1–9), 90 two-digit numbers (10–99), 900 three-digit numbers, and so on.\n\nDigit sums: Adding the digits of a number creates interesting patterns. Many different numbers can share the same digit sum (e.g. 68, 176 and 545 all have digit sum 14).\n\n• Smallest number with digit sum 14 is 59 (or 68, etc.; the smallest is 59).\n• Largest 5-digit with digit sum 14 is 95000.\n\nDigit detectives: Count how many times the digit 7 appears from 1 to 100, or from 1 to 1000.'
    },
    {
      title: '3.5 Pretty Palindromic Patterns',
      content: 'Palindromic numbers read the same forwards and backwards (e.g. 66, 121, 3443, 1111).\n\nAll 3-digit palindromes using digits 1, 2, 3: 111, 121, 131, 212, 222, 232, 313, 323, 333.\n\nReverse-and-add: Start with a 2-digit number, reverse its digits, add them, and repeat until you reach a palindrome. Most 2-digit numbers eventually reach a palindrome this way. (For some 3-digit numbers such as 196, it is unknown whether a palindrome is ever reached.)\n\nPuzzle: I am a 5-digit palindrome. I am odd. My tens digit is double my units digit. My hundreds digit is double my tens digit. Who am I?'
    },
    {
      title: '3.6 The Magic Number of Kaprekar',
      content: 'D.R. Kaprekar (a mathematics teacher from Devlali, Maharashtra) discovered in 1949 that for most 4-digit numbers with at least two different digits:\n\n1. Form the largest number from the digits (A)\n2. Form the smallest number from the digits (B)\n3. Subtract: C = A − B\n4. Repeat with the result\n\nYou always reach the Kaprekar constant 6174.\n\nExample starting with 6382:\n8632 − 2368 = 6264\n6642 − 2466 = 4176\n7641 − 1467 = 6174\n\nFor 3-digit numbers the process leads to 495.'
    },
    {
      title: '3.7 Clock and Calendar Numbers',
      content: 'Times and dates often form interesting number patterns.\n\n• Palindromic times on a 12-hour clock: 12:21, 1:01, 2:02, 3:03, …, 10:01, etc.\n• Dates that repeat digits (e.g. 20/12/2012) or are palindromes (e.g. 11/02/2011).\n\nCalendar reuse: Calendars repeat every 28 years in the Gregorian system under certain conditions, but leap years make the pattern more complex. Will any year’s calendar match exactly with another year?'
    },
    {
      title: '3.8 Mental Math',
      content: 'Mental math with addition and subtraction of larger numbers builds number sense.\n\nExample: 38800 = 25000 + 400 × 2 + 13000\n3400 = 1500 + 1500 + 400\n\nUsing both addition and subtraction:\n39800 = 40000 − 800 + 300 + 300\n\nDigits and operations: Explore which combinations of digit lengths produce a sum or difference of a given length (e.g. when does 5-digit + 5-digit give a 5-digit sum? Always, sometimes, or never?).'
    },
    {
      title: '3.9 Playing with Number Patterns',
      content: 'Numbers arranged in patterns (grids, shapes) can be summed efficiently without adding one by one.\n\nLook for repeated values, symmetry, or grouping strategies to find quicker ways to calculate the total.'
    },
    {
      title: '3.10 An Unsolved Mystery — the Collatz Conjecture',
      content: 'The Collatz rule: Start with any whole number. If it is even, divide by 2. If it is odd, multiply by 3 and add 1. Repeat.\n\nExamples:\n• 12 → 6 → 3 → 10 → 5 → 16 → 8 → 4 → 2 → 1\n• 17 → 52 → 26 → 13 → 40 → 20 → 10 → 5 → 16 → 8 → 4 → 2 → 1\n\nIn 1937, Lothar Collatz conjectured that every starting whole number eventually reaches 1. This remains unsolved even today — one of the most famous unsolved problems in mathematics.\n\nThe conjecture is known to hold for all powers of 2 (they simply keep dividing by 2 until they reach 1).'
    },
    {
      title: '3.11 Simple Estimation',
      content: 'Estimation is useful when an exact count is not needed or not known.\n\nExamples:\n• Estimating the number of students in a school from the size of one class.\n• Estimating steps to walk across a ground, or time to walk a long distance.\n• Estimating how many times you blink in a day, or the cost of ingredients for a dish.\n\nGood estimates use sensible assumptions and round numbers. Compare your estimate with the exact value when possible to improve your sense of magnitude.'
    },
    {
      title: '3.12 Games and Winning Strategies',
      content: 'Game of 21: Players take turns adding 1, 2 or 3. The player who reaches 21 wins.\n\nWinning strategy: The key numbers are 17, 13, 9, 5, 1. The player who can force the opponent into these positions can always win.\n\nVariation to 99 (adding 1–10): The key numbers are multiples of 11 below 99 (88, 77, 66, …).\n\nThese games develop computational thinking — planning ahead and finding patterns that guarantee a win.'
    },
    {
      title: 'Summary',
      content: '• Numbers can convey information (heights, frequencies), make and discover patterns, estimate magnitudes, pose puzzles, and play games.\n• Thinking about set procedures to use numbers for these purposes is called computational thinking.\n• Many problems about numbers are easy to pose but hard to solve. Some, like the Collatz Conjecture, remain unsolved.'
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
    },
    {
      id: 'np5',
      question: 'Can the children at both ends of a line say "2"?',
      options: ['Yes', 'No'],
      answer: 'No',
      explanation: 'An end child has only one neighbour, so they can say at most 1.',
      difficulty: 'medium',
      type: 'mcq'
    },
    {
      id: 'np6',
      question: 'The largest number in a table is always a supercell. True or false?',
      options: ['True', 'False'],
      answer: 'True',
      explanation: 'The largest number is bigger than every other number, including its neighbours.',
      difficulty: 'easy',
      type: 'mcq'
    },
    {
      id: 'np7',
      question: 'What is the smallest number whose digits add up to 14?',
      options: ['59', '68', '77', '149'],
      answer: '59',
      explanation: '59 has digit sum 14 and is the smallest such positive integer.',
      difficulty: 'medium',
      type: 'mcq'
    },
    {
      id: 'np8',
      question: 'How many 3-digit palindromes can be formed using only the digits 1, 2 and 3?',
      options: ['6', '9', '12', '27'],
      answer: '9',
      explanation: '111,121,131,212,222,232,313,323,333 — nine in total.',
      difficulty: 'medium',
      type: 'mcq'
    },
    {
      id: 'np9',
      question: 'Starting with 12, the Collatz sequence reaches 1. True or false?',
      options: ['True', 'False'],
      answer: 'True',
      explanation: '12 → 6 → 3 → 10 → 5 → 16 → 8 → 4 → 2 → 1.',
      difficulty: 'easy',
      type: 'mcq'
    },
    {
      id: 'np10',
      question: 'In the game of 21 (add 1, 2 or 3), which player can always win with perfect play?',
      options: ['First player', 'Second player', 'Either', 'Neither'],
      answer: 'First player',
      explanation: 'The first player can always force the key positions 1, 5, 9, 13, 17 and then 21.',
      difficulty: 'hard',
      type: 'mcq'
    },
    {
      id: 'np11',
      question: 'For 3-digit numbers, the Kaprekar process leads to which number?',
      options: ['495', '6174', '1089', '0'],
      answer: '495',
      explanation: 'The 3-digit Kaprekar constant is 495.',
      difficulty: 'medium',
      type: 'mcq'
    },
    {
      id: 'np12',
      question: 'Is the sequence 0, 1, 2, 1, 0 possible in the height game with 5 children of different heights?',
      options: ['Yes', 'No'],
      answer: 'Yes',
      explanation: 'Arrange tallest in the middle: short, medium, tallest, medium, short.',
      difficulty: 'hard',
      type: 'mcq'
    },
    {
      id: 'np13',
      question: 'A 5-digit number + a 5-digit number always gives a 5-digit sum. True or false?',
      options: ['Always true', 'Sometimes true', 'Never true'],
      answer: 'Sometimes true',
      explanation: 'It is true only when there is no carry into a sixth digit (sum < 100000).',
      difficulty: 'medium',
      type: 'mcq'
    },
    {
      id: 'np14',
      question: 'How many times does the digit 7 appear in the numbers from 1 to 100?',
      answer: '20',
      explanation: '7,17,27,37,47,57,67,70-79,87,97 — count carefully (70-79 contribute extra).',
      difficulty: 'hard',
      type: 'short'
    },
    {
      id: 'np15',
      question: 'The Collatz conjecture is:',
      options: ['Proven true', 'Proven false', 'Still unsolved'],
      answer: 'Still unsolved',
      explanation: 'It remains an open problem whether every starting number reaches 1.',
      difficulty: 'easy',
      type: 'mcq'
    }
  ]
}

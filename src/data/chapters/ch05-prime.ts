import type { Chapter } from '../types'

export const prime: Chapter = {
    id: 'prime',
    title: 'Prime Time',
    icon: '🔢',
    description: 'Multiples, factors, primes and the Idli-Vada game',
    sections: [
      {
        title: '5.1 Common Multiples and Common Factors',
        content: 'In the Idli-Vada game, players say “idli” for multiples of 3, “vada” for multiples of 5, and “idli-vada” for common multiples (multiples of both, i.e. multiples of 15).\n\nCommon multiples of two numbers are numbers that are multiples of both.\n\nIn the Jump Jackpot game, the jump sizes that land on a number are exactly the factors of that number. Jump sizes that land on two different numbers are the common factors of those two numbers.'
      },
      {
        title: '5.2 Prime Numbers',
        content: 'A prime number has exactly two factors: 1 and itself. Examples: 2, 3, 5, 7, 11, 13, …\n\nA composite number has more than two factors. Examples: 4, 6, 8, 9, 10, 12, …\n\nThe number 1 is neither prime nor composite (it has only one factor).\n\nThe Sieve of Eratosthenes is a method to list primes: cross out 1, then cross out multiples of each successive prime. The numbers that remain are primes.\n\n2 is the only even prime number. Twin primes are pairs of primes that differ by 2 (e.g. 3 and 5, 11 and 13, 17 and 19).'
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
      },
      {
        id: 'pr3',
        question: 'Which of these is a prime number?',
        options: ['1', '9', '15', '17'],
        answer: '17',
        explanation: '17 has only two factors: 1 and 17. 1 is neither prime nor composite; 9 and 15 are composite.',
        difficulty: 'easy',
        type: 'mcq'
      },
      {
        id: 'pr4',
        question: 'How many even prime numbers are there?',
        options: ['None', '1', '2', 'Many'],
        answer: '1',
        explanation: '2 is the only even prime number.',
        difficulty: 'medium',
        type: 'mcq'
      },
      {
        id: 'pr5',
        question: 'The common factors of 14 and 36 are:',
        options: ['1 and 2', '1, 2 and 7', '2 and 14', '1 only'],
        answer: '1 and 2',
        explanation: 'Factors of 14: 1,2,7,14. Factors of 36: 1,2,3,4,6,9,12,18,36. Common: 1,2.',
        difficulty: 'medium',
        type: 'mcq'
      }
    ]
  }

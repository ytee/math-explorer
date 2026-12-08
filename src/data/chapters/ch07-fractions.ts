import type { Chapter } from '../types'

export const fractions: Chapter = {
  id: 'fractions',
  title: 'Fractions',
  icon: '½',
  description: 'Fractional units, parts of a whole, number line, mixed fractions, equivalent fractions, comparing and operations',
  sections: [
    {
      title: 'What are Fractions?',
      content: 'When a whole is divided into equal parts, a fraction tells us how many of those parts we have.\n\nIf one roti is shared equally between 2 children, each gets 1/2 roti.\nIf shared among 4 children, each gets 1/4 roti.\n\n1/2 > 1/4 because fewer people share the same whole, so each share is larger.\n\nFractions have been used in India since ancient times (e.g. tri-pada for 3/4 in the Rig Veda).'
    },
    {
      title: '7.1 Fractional Units and Equal Shares',
      content: 'A fractional unit is one equal part of a whole.\n\nExamples: 1/2, 1/3, 1/4, 1/5, …\n\nThe larger the denominator, the smaller the fractional unit (when the whole is the same).\n\nActivities in the text compare different fractional units by sharing and discuss which is greater.'
    },
    {
      title: '7.2 Fractional Units as Parts of a Whole',
      content: 'A whole (e.g. a chikki or roti) can be divided into equal parts in different ways.\n\nEach piece is a fraction of the whole.\n\nExample: Dividing into 6 equal parts gives pieces of 1/6 each.\n\nThe text shows different ways of cutting a whole into equal parts and asks how much each piece is.'
    },
    {
      title: '7.3 Measuring Using Fractional Units',
      content: 'We can measure lengths using fractional units.\n\nA paper strip of length 1 unit can be folded or marked into halves, quarters, etc.\n\nCollecting fractional units: 1/2 + 1/2 = 1, 1/4 + 1/4 + 1/4 = 3/4, etc.\n\nThis helps understand that fractions are numbers that can be added by collecting the same units.'
    },
    {
      title: '7.4 Marking Fraction Lengths on the Number Line',
      content: 'Fractions can be placed on the number line between whole numbers.\n\nTo mark 1/2, divide the segment from 0 to 1 into 2 equal parts.\nTo mark 3/4, divide into 4 equal parts and take 3 of them.\n\nProper fractions (numerator < denominator) lie between 0 and 1.\nImproper fractions lie at or beyond 1.'
    },
    {
      title: '7.5 Mixed Fractions',
      content: 'A mixed fraction has a whole number part and a proper fraction part.\n\nExample: 2 1/3 means 2 wholes + 1/3.\n\nConversion:\n• Mixed to improper: (whole × denominator + numerator) / denominator\n• Improper to mixed: divide numerator by denominator; quotient is whole, remainder over denominator is the fraction.\n\nExample: 7/3 = 2 1/3.'
    },
    {
      title: '7.6 Equivalent Fractions',
      content: 'Equivalent fractions represent the same quantity.\n\n1/2 = 2/4 = 3/6 = 4/8 = …\n\nTo find equivalent fractions, multiply or divide the numerator and denominator by the same non-zero number.\n\nA fraction is in lowest terms (simplest form) when numerator and denominator have no common factor other than 1.\n\nExample: 16/20 = 4/5 (divide by 4).'
    },
    {
      title: '7.7 Comparing Fractions',
      content: 'To compare fractions:\n• Same denominator: larger numerator is larger.\n• Same numerator: smaller denominator is larger.\n• Different: make equivalent fractions with a common denominator (LCM of denominators) and then compare.\n\nExample: 4/5 vs 7/9 → common denominator 45: 36/45 > 35/45, so 4/5 > 7/9.'
    },
    {
      title: '7.8 Addition and Subtraction of Fractions',
      content: 'Same denominator (like fractions):\nAdd/subtract numerators, keep the denominator.\nExample: 2/7 + 3/7 = 5/7.\n\nDifferent denominators (unlike fractions):\nFirst convert to equivalent fractions with common denominator, then add/subtract.\n\nExample: 1/2 + 1/3 = 3/6 + 2/6 = 5/6.\n\nSubtraction works the same way.'
    },
    {
      title: '7.9 A Pinch of History',
      content: 'Fractions have a long history in India and other ancient civilisations. Words for fractions in many Indian languages have ancient roots.\n\nThe chapter encourages exploring local words for fractions such as half, quarter, three-quarters, etc.'
    },
    {
      title: 'Summary',
      content: '• A fraction represents equal parts of a whole.\n• Equivalent fractions have the same value.\n• Mixed fractions combine whole and fractional parts.\n• Compare by making common denominators.\n• Add/subtract by using common denominators.\n• Fractions can be marked on the number line.'
    }
  ],
  questions: [
    {
      id: 'fr1',
      question: 'If one roti is shared equally among 4 children, each gets:',
      options: ['1/2 roti', '1/4 roti', '1/3 roti', '1 roti'],
      answer: '1/4 roti',
      explanation: 'One whole divided into 4 equal parts.',
      difficulty: 'easy',
      type: 'mcq'
    },
    {
      id: 'fr2',
      question: 'Which is greater: 1/2 or 1/4?',
      options: ['1/2', '1/4', 'Equal', 'Cannot say'],
      answer: '1/2',
      explanation: 'Fewer shares mean larger individual shares of the same whole.',
      difficulty: 'easy',
      type: 'mcq'
    },
    {
      id: 'fr3',
      question: 'Which of these is an equivalent fraction of 1/2?',
      options: ['2/3', '2/4', '3/5', '1/3'],
      answer: '2/4',
      explanation: '2/4 = 1/2 by dividing numerator and denominator by 2.',
      difficulty: 'easy',
      type: 'mcq'
    },
    {
      id: 'fr4',
      question: 'The mixed fraction 2 1/3 written as an improper fraction is:',
      options: ['7/3', '5/3', '6/3', '8/3'],
      answer: '7/3',
      explanation: '2 × 3 + 1 = 7, so 7/3.',
      difficulty: 'medium',
      type: 'mcq'
    },
    {
      id: 'fr5',
      question: 'Which is larger: 4/5 or 7/9?',
      options: ['4/5', '7/9', 'Equal', 'Cannot compare'],
      answer: '4/5',
      explanation: '4/5 = 36/45, 7/9 = 35/45; 36/45 > 35/45.',
      difficulty: 'medium',
      type: 'mcq'
    },
    {
      id: 'fr6',
      question: '1/2 + 1/4 = ?',
      options: ['2/6', '3/4', '1/3', '2/4'],
      answer: '3/4',
      explanation: '1/2 = 2/4; 2/4 + 1/4 = 3/4.',
      difficulty: 'medium',
      type: 'mcq'
    },
    {
      id: 'fr7',
      question: 'The simplest form of 16/20 is:',
      options: ['4/5', '8/10', '2/3', '16/20'],
      answer: '4/5',
      explanation: 'Divide numerator and denominator by 4.',
      difficulty: 'easy',
      type: 'mcq'
    },
    {
      id: 'fr8',
      question: 'On the number line, 3/4 lies between:',
      options: ['0 and 1', '1 and 2', '2 and 3', '3 and 4'],
      answer: '0 and 1',
      explanation: '3/4 is a proper fraction less than 1.',
      difficulty: 'easy',
      type: 'mcq'
    },
    {
      id: 'fr9',
      question: '3/7 + 2/7 = ?',
      options: ['5/14', '5/7', '1/7', '6/7'],
      answer: '5/7',
      explanation: 'Same denominator: add numerators.',
      difficulty: 'easy',
      type: 'mcq'
    },
    {
      id: 'fr10',
      question: 'Which fraction is greater: 2/3 or 3/4?',
      options: ['2/3', '3/4', 'Equal', 'Cannot say'],
      answer: '3/4',
      explanation: '2/3 = 8/12, 3/4 = 9/12; 9/12 > 8/12.',
      difficulty: 'medium',
      type: 'mcq'
    },
    {
      id: 'fr11',
      question: 'Convert 11/4 to a mixed fraction.',
      answer: '2 3/4',
      explanation: '11 ÷ 4 = 2 remainder 3, so 2 3/4.',
      difficulty: 'medium',
      type: 'short'
    },
    {
      id: 'fr12',
      question: 'Find two equivalent fractions of 3/5.',
      answer: '6/10 and 9/15',
      explanation: 'Multiply numerator and denominator by 2 and by 3.',
      difficulty: 'easy',
      type: 'short'
    },
    {
      id: 'fr13',
      question: 'Subtract: 5/6 - 1/3',
      answer: '1/2',
      explanation: '1/3 = 2/6; 5/6 - 2/6 = 3/6 = 1/2.',
      difficulty: 'medium',
      type: 'short'
    },
    {
      id: 'fr14',
      question: 'Arrange in ascending order: 1/2, 1/4, 3/4, 1/3',
      answer: '1/4, 1/3, 1/2, 3/4',
      explanation: 'Common denominator 12: 3/12, 4/12, 6/12, 9/12.',
      difficulty: 'hard',
      type: 'short'
    },
    {
      id: 'fr15',
      question: 'A chikki is divided into 6 equal parts. How much is 4 parts?',
      answer: '4/6 or 2/3',
      explanation: '4 out of 6 equal parts = 4/6 = 2/3.',
      difficulty: 'easy',
      type: 'short'
    }
  ]
}

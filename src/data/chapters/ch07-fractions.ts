import type { Chapter } from '../types'

export const fractions: Chapter = {
    id: 'fractions',
    title: 'Fractions',
    icon: '🍕',
    description: 'Equal shares and fractional units',
    sections: [
      {
        title: 'Fractional Units',
        content: 'When one whole is divided into equal parts, each part is a fractional unit.\n\nExamples: 1/2 (half), 1/3 (one-third), 1/4 (one-quarter), etc.\n\nSharing with more people gives a smaller share. For example, if one roti is shared by 2 children each gets 1/2; if shared by 4 children each gets 1/4. Therefore 1/2 > 1/4.\n\nFractions help us describe equal shares of objects such as chikki, fruit, or paper.'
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
      },
      {
        id: 'f3',
        question: 'If a chocolate is divided into 8 equal parts, each part is:',
        options: ['1/4', '1/8', '8/1', '1/2'],
        answer: '1/8',
        explanation: 'Each equal part of a whole divided into 8 is one-eighth.',
        difficulty: 'easy',
        type: 'mcq'
      }
    ]
  }

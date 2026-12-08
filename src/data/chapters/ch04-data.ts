import type { Chapter } from '../types'

export const data: Chapter = {
  id: 'data',
  title: 'Data Handling and Presentation',
  icon: '📊',
  description: 'Collecting, organising and presenting data with tally marks, pictographs and bar graphs',
  sections: [
    {
      title: 'What is Data?',
      content: 'Data is any collection of facts, numbers, measures, observations or other descriptions of things that convey information about those things.\n\nExamples:\n• A list of favourite colours of classmates\n• Weights of students in a class\n• Favourite games of students\n• Number of students using different modes of transport\n\nWe live in an age of information. Learning to collect, organise, display and interpret data helps us answer questions and make decisions.'
    },
    {
      title: '4.1 Collecting and Organising Data',
      content: 'To find the most popular game in a class, Navya and Naresh surveyed their classmates and made a list of responses.\n\nRaw lists are hard to interpret. We organise data using:\n\n**Tally Marks**: Four vertical lines and a fifth diagonal line make a group of 5. This makes counting easier.\n\nExample tally for games:\nCricket |||| |\nHockey |||| ||||\nFootball |||\nKabaddi |||| |\n\n**Frequency Table**: Count the tally marks to get the frequency (how many times each item occurs).\n\nOrganising data in tables or arranging numbers in ascending/descending order helps answer questions about the largest, smallest, most common, or least common values.\n\nFigure it Out ideas:\n• What would you do to find the most popular game?\n• Which questions need data collection (e.g. most popular TV show) and which do not (e.g. capital of India)?'
    },
    {
      title: '4.2 Pictographs',
      content: 'A pictograph represents data using pictures or symbols. Each symbol stands for a fixed number of items (the key or scale).\n\nExample: Modes of travelling where 😊 = 1 student.\n\nAdvantages: Quick visual comparison without reading numbers. Partial symbols can represent fractions of the unit.\n\nWhen numbers are large, one symbol can represent more than one item (e.g. 1 symbol = 10 children).\n\nChallenges: If one symbol = 1 student and there are 30–35 students, the pictograph becomes too large. Better to choose a suitable scale.\n\nQuestions from the text:\n• Which mode is used by the most/least students?\n• If one symbol = 10 children, what does 3½ symbols mean?'
    },
    {
      title: '4.3 Bar Graphs',
      content: 'A bar graph (or bar chart) uses rectangular bars of equal width to represent data. The height (or length) of each bar shows the frequency or value.\n\nBar graphs are better than pictographs for large numbers or when values are not nice multiples of a symbol.\n\nKey features:\n• Bars of equal width\n• Scale on the axis (must start from 0)\n• Title, labels for axes and categories\n• Can be vertical or horizontal\n\nFrom the text: Traffic data over hours, number of tigers in India over years, etc. can be shown clearly with bar graphs.'
    },
    {
      title: '4.4 Drawing a Bar Graph',
      content: 'Steps to draw a bar graph:\n1. Choose a suitable scale (e.g. 1 unit = 5 students).\n2. Draw axes and mark the scale starting from 0.\n3. Draw bars of equal width with correct heights.\n4. Label the axes, give a title, and colour the bars if desired.\n\nExample: Number of students absent in classes I to VIII.\n\nPractice: Roll a die 30 times, record outcomes, and draw a bar graph of the frequencies.'
    },
    {
      title: '4.5 Artistic and Aesthetic Considerations',
      content: 'While drawing graphs and pictographs, consider aesthetics:\n• Clear titles and labels\n• Pleasant colours\n• Proper spacing\n• Accurate scale\n• Attractive symbols in pictographs\n\nInfographics combine data, images and text to tell a story visually. Good presentation makes data easier to understand and more engaging.'
    },
    {
      title: 'Summary',
      content: '• Data = collection of facts, numbers, measures or observations that give information.\n• Organise data with tally marks and frequency tables.\n• Pictographs use symbols (with a key) for visual comparison.\n• Bar graphs use bars of equal width whose height shows the value.\n• Always start the scale from zero and choose a suitable scale.\n• Good presentation (titles, labels, colours) helps interpretation.'
    }
  ],
  questions: [
    {
      id: 'd1',
      question: 'Which of these is an example of data?',
      options: ['Capital of India', 'List of favourite games of classmates', 'Date of independence', 'Name of the teacher'],
      answer: 'List of favourite games of classmates',
      explanation: 'A list of favourite games is a collection of observations that give information.',
      difficulty: 'easy',
      type: 'mcq'
    },
    {
      id: 'd2',
      question: 'In tally marks, how is a group of 5 usually shown?',
      options: ['Five vertical lines', 'Four vertical lines with a diagonal across them', 'A circle with 5', 'Five dots'],
      answer: 'Four vertical lines with a diagonal across them',
      explanation: 'Standard tally: |||| with a diagonal slash for the fifth mark.',
      difficulty: 'easy',
      type: 'mcq'
    },
    {
      id: 'd3',
      question: 'In a pictograph, one symbol = 10 children. What does 3½ symbols represent?',
      options: ['3 children', '30 children', '35 children', '40 children'],
      answer: '35 children',
      explanation: '3 × 10 = 30 and half of 10 = 5, total 35.',
      difficulty: 'medium',
      type: 'mcq'
    },
    {
      id: 'd4',
      question: 'Which question needs data collection?',
      options: ['What is the capital of India?', 'What is the most popular TV show among classmates?', 'When did India get independence?', 'What is 5 + 7?'],
      answer: 'What is the most popular TV show among classmates?',
      explanation: 'You need to survey classmates; the others have fixed answers.',
      difficulty: 'easy',
      type: 'mcq'
    },
    {
      id: 'd5',
      question: 'Why are bar graphs preferred over pictographs for large numbers?',
      options: ['They look prettier', 'They do not need a scale', 'They handle large numbers and non-multiples better', 'They do not need labels'],
      answer: 'They handle large numbers and non-multiples better',
      explanation: 'Drawing hundreds of symbols is impractical; bars with a scale work well.',
      difficulty: 'medium',
      type: 'mcq'
    },
    {
      id: 'd6',
      question: 'In a bar graph, the scale must always start from:',
      options: ['1', '10', '0', 'The smallest value'],
      answer: '0',
      explanation: 'Starting from zero gives a true visual comparison of heights.',
      difficulty: 'easy',
      type: 'mcq'
    },
    {
      id: 'd7',
      question: 'The number of times a particular value occurs is called its:',
      options: ['Tally', 'Frequency', 'Scale', 'Key'],
      answer: 'Frequency',
      explanation: 'Frequency is the count of occurrences of a value.',
      difficulty: 'easy',
      type: 'mcq'
    },
    {
      id: 'd8',
      question: 'A class has the following favourite sweets: Jalebi 6, Gulab Jamun 9, Gujiya 13, Barfi 3, Rasgulla 7. What is the total number of students?',
      options: ['35', '38', '40', '36'],
      answer: '38',
      explanation: '6 + 9 + 13 + 3 + 7 = 38.',
      difficulty: 'medium',
      type: 'mcq'
    },
    {
      id: 'd9',
      question: 'In the above sweets data, which is the most popular?',
      options: ['Jalebi', 'Gulab Jamun', 'Gujiya', 'Rasgulla'],
      answer: 'Gujiya',
      explanation: 'Gujiya has the highest frequency (13).',
      difficulty: 'easy',
      type: 'mcq'
    },
    {
      id: 'd10',
      question: 'Shoe sizes of 25 students (arranged): 3,3,3,4,4,4,4,4,4,4,4,4,5,5,5,5,5,5,5,5,5,5,6,6,6,6,7. What is the most common shoe size?',
      options: ['3', '4', '5', '6'],
      answer: '5',
      explanation: 'Size 5 appears the most times (10 times).',
      difficulty: 'medium',
      type: 'mcq'
    },
    {
      id: 'd11',
      question: 'If one symbol in a pictograph represents 5 students and there are 4 symbols for Class III, how many students are in Class III?',
      answer: '20',
      explanation: '4 × 5 = 20 students.',
      difficulty: 'easy',
      type: 'short'
    },
    {
      id: 'd12',
      question: 'Name two advantages of a bar graph over a pictograph.',
      answer: 'Handles large numbers easily; accurate for values that are not nice multiples of a symbol',
      explanation: 'Bar graphs use a numerical scale so any value can be shown precisely.',
      difficulty: 'medium',
      type: 'short'
    },
    {
      id: 'd13',
      question: 'What must you include when drawing a bar graph so that others can understand it?',
      answer: 'Title, axis labels, scale starting from 0, equal width bars',
      explanation: 'These elements make the graph clear and interpretable.',
      difficulty: 'medium',
      type: 'short'
    },
    {
      id: 'd14',
      question: 'A pictograph of absent students uses one symbol per student. Classes have 20–35 students present. Why is this scale problematic?',
      answer: 'Too many symbols would be needed, making the pictograph very large and hard to draw',
      explanation: 'A better scale (e.g. 1 symbol = 5 students) should be chosen.',
      difficulty: 'medium',
      type: 'short'
    },
    {
      id: 'd15',
      question: 'From the tiger population data (approx.): 2006:1400, 2010:1700, 2014:2200, 2018:3000, 2022:3700. In which period was the increase the largest?',
      options: ['2006-2010', '2010-2014', '2014-2018', '2018-2022'],
      answer: '2014-2018',
      explanation: 'Increase of 800 (from 2200 to 3000), the largest among the intervals.',
      difficulty: 'hard',
      type: 'mcq'
    }
  ]
}

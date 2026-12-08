import type { Chapter } from '../types'

export const constructions: Chapter = {
    id: 'constructions',
    title: 'Playing with Constructions',
    icon: '✏️',
    description: 'Drawing with ruler and compass',
    sections: [
      {
        title: 'Using a Compass',
        content: 'A compass is used to draw circles and arcs. The fixed point (needle) is the centre, and the distance to the pencil is the radius.\n\nAll points on a circle are at the same distance (the radius) from the centre.\n\nA ruler (straightedge) is used to draw straight line segments.\n\nThese tools allow precise geometric constructions and artistic patterns.'
      },
      {
        title: 'Basic Constructions',
        content: 'Common constructions include:\n• Drawing a circle of a given radius\n• Copying a line segment\n• Constructing perpendiculars and parallels\n• Drawing regular shapes and decorative patterns\n\nCareful use of the compass and ruler develops accuracy and spatial reasoning.'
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
      },
      {
        id: 'c2',
        question: 'The fixed point of a compass when drawing a circle is called the:',
        options: ['Radius', 'Centre', 'Diameter', 'Circumference'],
        answer: 'Centre',
        explanation: 'The needle of the compass is fixed at the centre.',
        difficulty: 'easy',
        type: 'mcq'
      }
    ]
  }

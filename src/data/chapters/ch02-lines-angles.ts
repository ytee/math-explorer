import type { Chapter } from '../types'

export const lines_angles: Chapter = {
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
        content: 'A line segment is the shortest path between two points. It has two definite end points.\n\nIf the end points are A and B, the line segment is written as AB̅ (or BA̅). The points A and B are the end points of the segment.\n\nFolding a paper and seeing the crease gives a good everyday model of a line segment. Among all possible routes connecting two points, the line segment is the shortest.'
      },
      {
        title: '2.3 Line',
        content: 'A line is formed when a line segment is extended endlessly in both directions. It has no end points.\n\nA line through points A and B is written as AB↔. Lines are sometimes named with a single lowercase letter such as l or m.\n\nAny two distinct points determine exactly one unique line. You cannot draw a complete picture of a line because it goes on forever in both directions.'
      },
      {
        title: '2.4 Ray',
        content: 'A ray is a part of a line that starts at one point (the starting point or initial point) and goes on forever in one direction.\n\nEveryday models include a beam of light from a lighthouse, a torch beam, or sun rays.\n\nA ray starting at A and passing through P is written as AP→. The starting point is always written first. The ray also passes through any point beyond P on the same path.\n\nNote: OA→ is not the same as AO→ because the starting points are different.'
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
        content: '• A point determines a location and is denoted by a capital letter.\n• A line segment is the shortest distance between two points.\n• A line extends a line segment indefinitely in both directions.\n• A ray starts at one point and goes indefinitely in one direction.\n• An angle is formed by two rays from a common vertex. Its size is the amount of rotation needed to turn one arm onto the other.\n• Angles are measured in degrees. One full rotation is 360°.\n• A protractor is used to measure and draw angles accurately.\n• Types: acute (<90°), right (90°), obtuse (90°–180°), straight (180°), reflex (180°–360°).'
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
    
      ,
      {
        id: 'la12',
        question: 'An angle greater than 0° and less than 90° is called:',
        options: ['Obtuse', 'Acute', 'Right', 'Reflex'],
        answer: 'Acute',
        explanation: 'Acute angles are smaller than a right angle.',
        difficulty: 'easy',
        type: 'mcq'
      },
      {
        id: 'la13',
        question: 'How many degrees are there in a straight angle?',
        options: ['90°', '180°', '270°', '360°'],
        answer: '180°',
        explanation: 'A straight angle is a half-turn.',
        difficulty: 'easy',
        type: 'mcq'
      },
      {
        id: 'la14',
        question: 'The hands of a clock at 3 o’clock form what type of angle?',
        options: ['Acute', 'Right', 'Obtuse', 'Straight'],
        answer: 'Right',
        explanation: 'They form a perfect 90° angle.',
        difficulty: 'easy',
        type: 'mcq'
      },
      {
        id: 'la15',
        question: 'A reflex angle measures:',
        options: ['Less than 90°', 'Between 90° and 180°', 'Between 180° and 360°', 'Exactly 90°'],
        answer: 'Between 180° and 360°',
        explanation: 'Reflex angles are greater than a straight angle but less than a full turn.',
        difficulty: 'medium',
        type: 'mcq'
      },
      {
        id: 'la16',
        question: 'Two rays that form an angle are called its:',
        options: ['Vertices', 'Arms or sides', 'Bases', 'Diagonals'],
        answer: 'Arms or sides',
        explanation: 'The two rays starting from the vertex are the arms of the angle.',
        difficulty: 'easy',
        type: 'mcq'
      },
      {
        id: 'la17',
        question: 'To measure an angle with a protractor, you place the centre of the protractor on the:',
        options: ['Any point', 'Vertex of the angle', 'End of one arm', 'Middle of one arm'],
        answer: 'Vertex of the angle',
        explanation: 'The vertex is the common starting point of the two rays.',
        difficulty: 'easy',
        type: 'mcq'
      },
      {
        id: 'la18',
        question: 'Adjacent angles on a straight line add up to:',
        answer: '180°',
        explanation: 'They form a straight angle together.',
        difficulty: 'medium',
        type: 'short'
      }

    ]
  }

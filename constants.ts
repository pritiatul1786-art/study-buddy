import { Course, Flashcard, QuizQuestion } from './types';

export const COURSES: Course[] = [
  // Existing NCERT Science
  {
    id: 'ncert-sci-9',
    title: 'Class 9 Science (NCERT)',
    type: 'NCERT',
    subject: 'Science',
    thumbnail: 'https://picsum.photos/400/200?random=1',
    chapters: [
      {
        id: 'c1',
        title: 'Matter in Our Surroundings',
        topics: [
          { id: 't1', title: 'Physical Nature of Matter', duration: '10:05', videoUrl: 'cnFERCIW548', description: 'Animated introduction to particles.', completed: true },
          { id: 't2', title: 'States of Matter', duration: '15:20', videoUrl: 's-KvoVzukHo', description: 'Solid, Liquid, Gas explained in Hindi.', completed: false },
        ]
      },
      {
        id: 'c2',
        title: 'Force and Laws of Motion',
        topics: [
          { id: 't3', title: 'First Law of Motion', duration: '12:00', videoUrl: '5zbnjryq-6I', description: 'Inertia concepts animated.', completed: false },
          { id: 't4', title: 'Second Law of Motion', duration: '14:30', videoUrl: 'rDGd_2O594I', description: 'F=ma derivation and examples.', completed: false },
        ]
      }
    ]
  },
  // New NCERT Math
  {
    id: 'ncert-math-9',
    title: 'Class 9 Math (NCERT)',
    type: 'NCERT',
    subject: 'Math',
    thumbnail: 'https://picsum.photos/400/200?random=3',
    chapters: [
      {
        id: 'nm1',
        title: 'Number Systems',
        topics: [
          { id: 'nmt1', title: 'Irrational Numbers', duration: '12:45', videoUrl: 'Y9QeGj-g0gM', description: 'Locating root 2 on number line.', completed: false },
          { id: 'nmt2', title: 'Real Numbers & Decimals', duration: '15:10', videoUrl: '1x6QYqXj1eE', description: 'Terminating vs Non-terminating.', completed: false }
        ]
      },
      {
        id: 'nm2',
        title: 'Polynomials',
        topics: [
          { id: 'nmt3', title: 'Zeroes of a Polynomial', duration: '10:20', videoUrl: '4Ek5J8k6v9I', description: 'Finding zeroes graphically and algebraically.', completed: false }
        ]
      }
    ]
  },
   // New NCERT English
   {
    id: 'ncert-eng-9',
    title: 'Class 9 English (Beehive)',
    type: 'NCERT',
    subject: 'English',
    thumbnail: 'https://picsum.photos/400/200?random=4',
    chapters: [
      {
        id: 'ne1',
        title: 'The Fun They Had',
        topics: [
          { id: 'net1', title: 'Story Summary', duration: '08:30', videoUrl: 'MHd7o2eG8Jk', description: 'Animated summary of Isaac Asimov\'s story.', completed: false },
          { id: 'net2', title: 'Q&A Discussion', duration: '10:00', videoUrl: 'MHd7o2eG8Jk', description: 'Important questions discussions.', completed: false }
        ]
      }
    ]
  },
  // New NCERT Social Science
  {
    id: 'ncert-sst-9',
    title: 'Class 9 Social Science',
    type: 'NCERT',
    subject: 'Social Science',
    thumbnail: 'https://picsum.photos/400/200?random=5',
    chapters: [
      {
        id: 'ns1',
        title: 'The French Revolution',
        topics: [
          { id: 'nst1', title: 'Causes of Revolution', duration: '18:00', videoUrl: 'lTTvKwCylFY', description: 'Social, Economic, and Political causes.', completed: false },
          { id: 'nst2', title: 'Storming of Bastille', duration: '05:45', videoUrl: 'lTTvKwCylFY', description: 'Animated visualization of the event.', completed: false }
        ]
      },
      {
        id: 'ns2',
        title: 'India - Size and Location',
        topics: [
          { id: 'nst3', title: 'Location and Neighbors', duration: '12:20', videoUrl: '3C7k3f_q6w4', description: 'Map work and standard meridian.', completed: false }
        ]
      }
    ]
  },
  // Pearson Math
  {
    id: 'pearson-math-9',
    title: 'Pearson Foundation Math',
    type: 'Pearson',
    subject: 'Math',
    thumbnail: 'https://picsum.photos/400/200?random=2',
    chapters: [
      {
        id: 'p1',
        title: 'Number Systems (Advanced)',
        topics: [
          { id: 'pt1', title: 'Real Numbers & Exponents', duration: '20:00', videoUrl: 'Y9QeGj-g0gM', description: 'Deep dive into exponents for IIT Foundation.', completed: false },
          { id: 'pt1b', title: 'Logarithms Basics', duration: '25:00', videoUrl: 'Zz95_Ccb1rE', description: 'Introduction to logs for foundation.', completed: false },
        ]
      },
      {
        id: 'p2',
        title: 'Polynomials & Factoring',
        topics: [
          { id: 'pt2', title: 'Algebraic Identities', duration: '18:30', videoUrl: '4Ek5J8k6v9I', description: 'Complex factoring techniques.', completed: false },
        ]
      }
    ]
  },
  // Pearson Physics
  {
    id: 'pearson-phy-9',
    title: 'Pearson Foundation Physics',
    type: 'Pearson',
    subject: 'Physics',
    thumbnail: 'https://picsum.photos/400/200?random=6',
    chapters: [
      {
        id: 'pp1',
        title: 'Kinematics (Advanced)',
        topics: [
          { id: 'ppt1', title: 'Motion in 1D vs 2D', duration: '22:15', videoUrl: 'rDGd_2O594I', description: 'Vectors and Projectile Motion basics.', completed: false },
          { id: 'ppt2', title: 'Relative Velocity', duration: '18:45', videoUrl: 'rDGd_2O594I', description: 'River-boat and rain-man problems.', completed: false }
        ]
      },
      {
        id: 'pp2',
        title: 'Dynamics',
        topics: [
          { id: 'ppt3', title: 'Constraint Motion', duration: '20:30', videoUrl: '5zbnjryq-6I', description: 'Pulley block systems advanced.', completed: false }
        ]
      }
    ]
  },
  // Pearson Chemistry
  {
    id: 'pearson-chem-9',
    title: 'Pearson Foundation Chemistry',
    type: 'Pearson',
    subject: 'Chemistry',
    thumbnail: 'https://picsum.photos/400/200?random=7',
    chapters: [
      {
        id: 'pc1',
        title: 'Atomic Structure',
        topics: [
          { id: 'pct1', title: 'Quantum Numbers', duration: '24:00', videoUrl: 's-KvoVzukHo', description: 'Introduction to s, p, d, f orbitals.', completed: false },
          { id: 'pct2', title: 'Electronic Configuration', duration: '15:30', videoUrl: 's-KvoVzukHo', description: 'Aufbau principle and Hund\'s rule.', completed: false }
        ]
      },
      {
        id: 'pc2',
        title: 'Mole Concept',
        topics: [
          { id: 'pct3', title: 'Stoichiometry', duration: '21:10', videoUrl: 'cnFERCIW548', description: 'Limiting reagent problems.', completed: false }
        ]
      }
    ]
  }
];

export const FLASHCARDS: Flashcard[] = [
  { id: 'f1', category: 'Science', question: 'What is the unit of Force?', answer: 'Newton (N)' },
  { id: 'f2', category: 'Math', question: 'Value of π (approx)', answer: '3.14 or 22/7' },
  { id: 'f3', category: 'Science', question: 'Powerhouse of the cell?', answer: 'Mitochondria' },
  { id: 'f4', category: 'Math', question: '(a+b)² = ?', answer: 'a² + 2ab + b²' },
  { id: 'f5', category: 'Physics', question: 'Scalar or Vector: Velocity?', answer: 'Vector' },
  { id: 'f6', category: 'Chemistry', question: 'Avogadro Number?', answer: '6.022 × 10²³' },
  { id: 'f7', category: 'History', question: 'Year of French Revolution?', answer: '1789' },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    question: 'Which state of matter has a definite shape and volume?',
    options: ['Liquid', 'Gas', 'Solid', 'Plasma'],
    correctAnswer: 2,
    explanation: 'Solids have strong intermolecular forces keeping them rigid.'
  },
  {
    id: 'q2',
    question: 'Find the zero of the polynomial p(x) = 2x + 1',
    options: ['1/2', '-1/2', '2', '-2'],
    correctAnswer: 1,
    explanation: '2x + 1 = 0 => 2x = -1 => x = -1/2'
  },
  {
    id: 'q3',
    question: 'Who discovered the cell?',
    options: ['Robert Brown', 'Robert Hooke', 'Darwin', 'Newton'],
    correctAnswer: 1,
    explanation: 'Robert Hooke discovered cells in 1665.'
  },
  {
    id: 'q4',
    question: 'Who was the king of France during the Revolution?',
    options: ['Louis XIV', 'Louis XVI', 'Napoleon', 'Robespierre'],
    correctAnswer: 1,
    explanation: 'Louis XVI was the monarch when the revolution began in 1789.'
  },
  {
    id: 'q5',
    question: 'In projectile motion, horizontal acceleration is?',
    options: ['9.8 m/s²', 'Zero', 'Variable', 'Depends on angle'],
    correctAnswer: 1,
    explanation: 'Gravity acts vertically; there is no horizontal force (ignoring air resistance).'
  }
];
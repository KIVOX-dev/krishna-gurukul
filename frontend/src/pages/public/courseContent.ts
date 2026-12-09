/** Extra copy for each course type, shown on the Courses and Course detail pages. */
export interface CourseCopy {
  tagline: string;
  learns: string[];
  who: string;
  format: string[];
  outcome: string;
}

export const COURSE_COPY: Record<string, CourseCopy> = {
  abacus: {
    tagline: 'Fast, confident mental maths',
    learns: ['Quick and accurate mental calculation', 'Strong concentration and memory', 'Picturing numbers on an imaginary abacus', 'Confidence with school maths'],
    who: 'Children aged 5 to 14, from complete beginners to those who want to get faster.',
    format: ['Weekly classes in small, level-based batches', 'Daily practice games to build speed', 'Regular tests with instant results and feedback', 'Level certificates as children progress'],
    outcome: 'Children calculate faster, focus longer and enjoy maths.',
  },
  vedic: {
    tagline: 'Ancient shortcuts for modern exams',
    learns: ['Shortcut methods for squares, multiplication and division', 'Quick ways to check answers', 'Number patterns and divisibility tricks', 'Less fear of maths'],
    who: 'Children aged 9 to 16 who want speed and accuracy in school and competitive exams.',
    format: ['Concept-first lessons with plenty of examples', 'Timed practice sets', 'Doubt-clearing time in every class', 'Progress reports for parents'],
    outcome: 'Students solve long sums in seconds and enjoy the logic behind them.',
  },
  tuition: {
    tagline: 'Caring help with school subjects',
    learns: ['Clear explanations of school lessons', 'Regular revision and weekly tests', 'Homework support and exam preparation', 'Good study habits and time management'],
    who: 'Students from Class 1 to Class 10 who need steady, personal support.',
    format: ['Small groups so every child gets attention', 'Class-wise and subject-wise planning', 'Monthly tests with feedback to parents', 'Open door to talk to the teacher'],
    outcome: 'Better understanding, better marks and a calmer child at exam time.',
  },
  music: {
    tagline: 'Sing with confidence and joy',
    learns: ['Sarali varisai, janta varisai and alankarams', 'Voice culture and a steady sense of shruti', 'Simple geethams and kritis', 'Confidence to sing in front of others'],
    who: 'Children and adults from 6 years upward, with no experience needed.',
    format: ['Gentle weekly lessons with a patient teacher', 'Step-by-step grades', 'Practice recordings to learn from', 'Chances to perform at events'],
    outcome: 'A strong foundation in Carnatic music and a lifelong love for it.',
  },
  hindi: {
    tagline: 'Prepare well for Hindi Prachar Sabha exams',
    learns: ['Reading, writing and grammar for each exam level', 'Model papers and regular practice', 'Vocabulary and sentence building', 'Confidence for oral and written exams'],
    who: 'School children and learners preparing for Hindi Prachar Sabha examinations.',
    format: ['Level-wise classes', 'Regular practice tests', 'Personal attention in small groups', 'Exam guidance'],
    outcome: 'Learners clear their Hindi exams with confidence.',
  },
  'spoken-hindi': {
    tagline: 'Speak Hindi with ease',
    learns: ['Everyday conversation', 'Correct pronunciation', 'Useful words and sentence patterns', 'Confidence to speak with others'],
    who: 'Children and adults who want to speak Hindi, with no experience needed.',
    format: ['Conversation-based classes', 'Role play and practice', 'Small friendly groups', 'Flexible timings'],
    outcome: 'Learners speak Hindi comfortably in daily life.',
  },
  dance: {
    tagline: 'Classical grace, rhythm and expression',
    learns: ['Basic adavus and hand gestures (mudras)', 'Rhythm (thalam) and posture', 'Facial expression (abhinaya)', 'Items for stage performance'],
    who: 'Children and adults who want to learn Bharatanatyam.',
    format: ['Weekly guided classes', 'Step-by-step progression', 'Practice at home with guidance', 'Chances to perform'],
    outcome: 'A strong foundation in Bharatanatyam and stage confidence.',
  },
  yoga: {
    tagline: 'Strength, flexibility and calm',
    learns: ['Basic asanas and breathing', 'Better posture and flexibility', 'Focus and relaxation', 'Healthy daily habits'],
    who: 'People of all ages.',
    format: ['Guided group sessions', 'Simple routines to repeat at home', 'Gentle pace for beginners', 'Regular attendance tracking'],
    outcome: 'A healthier body and a calmer mind.',
  },
  chess: {
    tagline: 'Think ahead, play smart',
    learns: ['Rules and basic openings', 'Tactics and checkmate patterns', 'Planning and strategy', 'Patience and sportsmanship'],
    who: 'Children from 6 years upward, beginners to improving players.',
    format: ['Small batches by skill', 'Practice games', 'Puzzles and tactics', 'Friendly matches'],
    outcome: 'Sharper thinking and better focus.',
  },
  drawing: {
    tagline: 'Draw, colour and imagine',
    learns: ['Sketching and shading basics', 'Colour and composition', 'Observation and creativity', 'Drawing from imagination and from life'],
    who: 'Children and adults of all ages.',
    format: ['Guided weekly classes', 'Step-by-step projects', 'Individual feedback', 'Display of finished work'],
    outcome: 'Creative confidence and a portfolio of artwork.',
  },
};

export const copyFor = (type?: string): CourseCopy => COURSE_COPY[type ?? ''] ?? COURSE_COPY.abacus;

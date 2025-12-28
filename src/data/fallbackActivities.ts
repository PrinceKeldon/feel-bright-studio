import { Activity } from '@/hooks/useActivities';

// Fallback activities used when database is unavailable
export const fallbackActivities: Record<string, Activity[]> = {
  sad: [
    {
      id: 'fallback-sad-1',
      title: 'Comfort Drawing',
      description: 'Create a peaceful drawing of your favorite happy memory or place. Art helps express feelings that are hard to put into words.',
      materials: ['Paper', 'Crayons or markers', 'A quiet space'],
      materialAlternatives: [
        { original: 'Paper', alternatives: ['Notebook', 'Cardboard'], difficulty: 'easy' }
      ],
      steps: [
        'Find a cozy spot where you feel comfortable',
        'Close your eyes and think of a happy memory',
        'Draw what you remember - colors, shapes, people',
        'Add details that make you smile',
        'Share your drawing with someone you trust (optional)'
      ],
      emotionalGoal: 'Express and process sad feelings through creative outlet',
      image: '',
      ageRange: '5-10',
      difficulty: 'easy',
      estimatedTime: '20 minutes',
      category: 'creative',
      tags: ['art', 'calm', 'indoor', 'solo'],
      supportiveMessages: {
        encouragement: "It's okay to feel sad sometimes. This activity helps you express those feelings.",
        validation: "Your feelings are important and valid. Art is a wonderful way to share them."
      }
    },
    {
      id: 'fallback-sad-2',
      title: 'Feelings Jar',
      description: 'Write down what makes you sad on paper, then create a jar of happy thoughts to balance it out.',
      materials: ['Small pieces of paper', 'A jar or container', 'Pen or pencil'],
      materialAlternatives: [
        { original: 'A jar or container', alternatives: ['Box', 'Envelope'], difficulty: 'easy' }
      ],
      steps: [
        'Write down what is making you feel sad',
        'Fold the paper and set it aside',
        'Now write 3 things that make you happy on separate papers',
        'Put all the happy papers in your jar',
        'Whenever you feel sad, pick a happy paper from the jar'
      ],
      emotionalGoal: 'Balance negative emotions with positive reminders',
      image: '',
      ageRange: '5-10',
      difficulty: 'easy',
      estimatedTime: '15 minutes',
      category: 'mindful',
      tags: ['writing', 'reflection', 'indoor'],
      supportiveMessages: {
        encouragement: "You're doing great by exploring your feelings!",
        validation: "It takes courage to face our emotions. You're very brave."
      }
    }
  ],
  anxious: [
    {
      id: 'fallback-anxious-1',
      title: 'Breathing Buddies',
      description: 'Use a stuffed animal to practice deep belly breathing. Watch your buddy rise and fall as you breathe.',
      materials: ['A stuffed animal or pillow', 'A comfortable spot to lie down'],
      materialAlternatives: [
        { original: 'A stuffed animal', alternatives: ['Pillow', 'Soft toy'], difficulty: 'easy' }
      ],
      steps: [
        'Lie down on your back',
        'Place your stuffed friend on your belly',
        'Breathe in slowly through your nose - watch your buddy rise!',
        'Breathe out slowly through your mouth - watch your buddy fall',
        'Do this 5 times and notice how calm you feel'
      ],
      emotionalGoal: 'Reduce anxiety through mindful breathing',
      image: '',
      ageRange: '5-10',
      difficulty: 'easy',
      estimatedTime: '10 minutes',
      category: 'mindful',
      tags: ['calm', 'breathing', 'indoor'],
      supportiveMessages: {
        encouragement: "Deep breaths are like magic - they help your body relax!",
        validation: "It's normal to feel worried sometimes. You're learning great ways to calm down."
      }
    },
    {
      id: 'fallback-anxious-2',
      title: 'Worry Stones',
      description: 'Decorate a smooth stone with calming colors and patterns. Carry it with you when you need comfort.',
      materials: ['A smooth stone', 'Paint or markers', 'Newspaper to protect surfaces'],
      materialAlternatives: [
        { original: 'A smooth stone', alternatives: ['Round piece of clay', 'Wooden disc'], difficulty: 'medium' }
      ],
      steps: [
        'Find or choose a smooth stone that fits in your hand',
        'Clean and dry the stone',
        'Paint calming colors and patterns on it',
        'Let it dry completely',
        'Hold your worry stone whenever you feel anxious'
      ],
      emotionalGoal: 'Create a tangible comfort object for anxious moments',
      image: '',
      ageRange: '5-10',
      difficulty: 'easy',
      estimatedTime: '25 minutes',
      category: 'creative',
      tags: ['craft', 'calm', 'sensory'],
      supportiveMessages: {
        encouragement: "You're creating something special that will help you feel better!",
        validation: "Having something to hold when we're worried can really help."
      }
    }
  ],
  angry: [
    {
      id: 'fallback-angry-1',
      title: 'Stomp It Out',
      description: 'Use movement to release angry energy in a safe and fun way.',
      materials: ['An open space', 'Comfortable shoes', 'Music (optional)'],
      materialAlternatives: [],
      steps: [
        'Find a safe space where you can move freely',
        'Start by stomping your feet on the ground',
        'Jump up and down a few times',
        'Shake your arms and hands',
        'Take 3 deep breaths when you start feeling calmer'
      ],
      emotionalGoal: 'Release anger through physical movement',
      image: '',
      ageRange: '5-10',
      difficulty: 'easy',
      estimatedTime: '10 minutes',
      category: 'physical',
      tags: ['movement', 'energy', 'release'],
      supportiveMessages: {
        encouragement: "Moving your body is a great way to let out big feelings!",
        validation: "Anger is a normal feeling. You're learning healthy ways to handle it."
      }
    },
    {
      id: 'fallback-angry-2',
      title: 'Tear It Up Art',
      description: 'Tear paper into pieces and create something new. A safe way to express frustration.',
      materials: ['Old newspapers or magazines', 'Glue', 'Paper for background'],
      materialAlternatives: [
        { original: 'Old newspapers', alternatives: ['Scrap paper', 'Junk mail'], difficulty: 'easy' }
      ],
      steps: [
        'Gather papers that are okay to destroy',
        'Tear them into pieces - as big or small as you want',
        'Notice how it feels to tear the paper',
        'Arrange the pieces on your background paper',
        'Glue them down to create a new picture'
      ],
      emotionalGoal: 'Transform angry energy into creative expression',
      image: '',
      ageRange: '5-10',
      difficulty: 'easy',
      estimatedTime: '20 minutes',
      category: 'creative',
      tags: ['art', 'release', 'craft'],
      supportiveMessages: {
        encouragement: "It's amazing how we can make something beautiful from torn pieces!",
        validation: "Using your hands to create helps your body process big feelings."
      }
    }
  ],
  happy: [
    {
      id: 'fallback-happy-1',
      title: 'Joy Jar',
      description: 'Capture your happy moments in a jar to revisit whenever you want!',
      materials: ['A jar or container', 'Colorful paper', 'Markers or crayons'],
      materialAlternatives: [
        { original: 'A jar', alternatives: ['Box', 'Bag'], difficulty: 'easy' }
      ],
      steps: [
        'Decorate your jar with happy colors',
        'Cut paper into small strips',
        'Write or draw something that made you happy today',
        'Fold it and put it in the jar',
        'Add more happy moments every day!'
      ],
      emotionalGoal: 'Capture and extend positive emotions',
      image: '',
      ageRange: '5-10',
      difficulty: 'easy',
      estimatedTime: '20 minutes',
      category: 'creative',
      tags: ['craft', 'gratitude', 'positive'],
      supportiveMessages: {
        encouragement: "You're collecting happiness like a treasure!",
        validation: "Noticing happy moments helps us feel even happier!"
      }
    },
    {
      id: 'fallback-happy-2',
      title: 'Dance Party',
      description: 'Celebrate your happy feelings with a fun dance party!',
      materials: ['Music', 'Space to move', 'Optional: dress-up clothes'],
      materialAlternatives: [],
      steps: [
        'Pick your favorite happy songs',
        'Clear a space for dancing',
        'Start moving to the music however you want',
        'Try spinning, jumping, and silly moves',
        'End with a big finish pose!'
      ],
      emotionalGoal: 'Express and amplify joy through movement',
      image: '',
      ageRange: '5-10',
      difficulty: 'easy',
      estimatedTime: '15 minutes',
      category: 'physical',
      tags: ['movement', 'music', 'fun'],
      supportiveMessages: {
        encouragement: "Let your happiness shine through your dancing!",
        validation: "It feels so good to celebrate our happy feelings!"
      }
    }
  ],
  scared: [
    {
      id: 'fallback-scared-1',
      title: 'Bravery Shield',
      description: 'Create a shield decorated with things that make you feel brave and protected.',
      materials: ['Cardboard', 'Markers or paint', 'Stickers (optional)'],
      materialAlternatives: [
        { original: 'Cardboard', alternatives: ['Paper plate', 'Thick paper'], difficulty: 'easy' }
      ],
      steps: [
        'Cut cardboard into a shield shape',
        'Think of things that make you feel brave',
        'Draw or write these on your shield',
        'Add colors that feel strong and safe',
        'Hold your shield when you need courage'
      ],
      emotionalGoal: 'Build confidence and create a tangible symbol of bravery',
      image: '',
      ageRange: '5-10',
      difficulty: 'easy',
      estimatedTime: '25 minutes',
      category: 'creative',
      tags: ['craft', 'courage', 'empowerment'],
      supportiveMessages: {
        encouragement: "You're creating your very own bravery tool!",
        validation: "Everyone feels scared sometimes. Your shield reminds you how brave you are!"
      }
    }
  ],
  calm: [
    {
      id: 'fallback-calm-1',
      title: 'Cloud Watching',
      description: 'Lie down and watch the clouds, finding shapes and telling stories about them.',
      materials: ['A blanket (optional)', 'A comfortable outdoor spot', 'Your imagination'],
      materialAlternatives: [],
      steps: [
        'Find a comfortable spot to lie down outdoors',
        'Look up at the clouds',
        'Find shapes in the clouds - animals, objects, faces',
        'Make up a story about what you see',
        'Notice how peaceful you feel'
      ],
      emotionalGoal: 'Maintain calm through mindful observation',
      image: '',
      ageRange: '5-10',
      difficulty: 'easy',
      estimatedTime: '15 minutes',
      category: 'mindful',
      tags: ['outdoor', 'nature', 'relaxation'],
      supportiveMessages: {
        encouragement: "The sky has endless stories to discover!",
        validation: "Taking quiet time to relax is so important for everyone."
      }
    }
  ]
};

export const getFallbackActivities = (mood: string): Activity[] => {
  const normalizedMood = mood.toLowerCase();
  return fallbackActivities[normalizedMood] || fallbackActivities.happy || [];
};

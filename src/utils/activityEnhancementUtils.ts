
// Utility functions for activity enhancement and database population
import { supabase } from '@/integrations/supabase/client';

export interface ComprehensiveActivityData {
  mood: string;
  sub_mood: string;
  title: string;
  description: string;
  materials: string[];
  steps: string[];
  categories: string[];
  tags: string[];
  age_min: number;
  age_max: number;
  difficulty_level: number;
  duration_minutes: number;
  indoor: boolean;
  outdoor: boolean;
  material_alternatives: Array<{
    original: string;
    alternatives: string[];
    difficulty: string;
  }>;
  emotional_goal: string;
  supportive_messages: {
    encouragement: string;
    validation: string;
  };
}

// Comprehensive activity database - this would contain all 90 activities
export const COMPREHENSIVE_ACTIVITIES: ComprehensiveActivityData[] = [
  // The database already has some activities, but we need to complete the full set
  // This is a placeholder for the comprehensive activity data structure
  
  // ANXIOUS mood activities
  {
    mood: 'anxious',
    sub_mood: 'worried,nervous',
    title: 'Worry Stone Painting',
    description: 'Create beautiful painted stones that fit perfectly in your hand for calming worry moments!',
    materials: ['Smooth stones', 'Washable paints', 'Small brushes', 'Clear sealant', 'Newspaper for workspace'],
    steps: [
      'Find smooth stones that feel good in your hand',
      'Clean stones and let them dry completely', 
      'Paint calming colors and patterns',
      'Add words like "breathe" or "calm" if desired',
      'Let paint dry and seal if using outdoors',
      'Keep your worry stone in your pocket for comfort'
    ],
    categories: ['creative', 'therapeutic'],
    tags: ['worry', 'nervous', 'anxious', 'calming', 'art therapy', 'self-soothing'],
    age_min: 5,
    age_max: 10,
    difficulty_level: 1,
    duration_minutes: 30,
    indoor: true,
    outdoor: false,
    material_alternatives: [
      {
        original: 'Washable paints',
        alternatives: ['Markers', 'Crayons', 'Natural materials for rubbing'],
        difficulty: 'easy'
      }
    ],
    emotional_goal: 'Create a tangible comfort tool for managing worry and anxiety',
    supportive_messages: {
      encouragement: 'Your worry stone will be a special tool to help you feel calm and brave!',
      validation: 'It\'s normal to feel worried sometimes. Having tools like this helps you take care of yourself.'
    }
  },
  
  // FRUSTRATED mood activities  
  {
    mood: 'frustrated',
    sub_mood: 'angry,mad',
    title: 'Anger Release Drum Circle',
    description: 'Create drums from household items and pound out frustrated feelings in a healthy way!',
    materials: ['Empty containers', 'Wooden spoons', 'Rubber bands', 'Fabric or paper for covering', 'Timer'],
    steps: [
      'Gather containers of different sizes for different sounds',
      'Cover containers with fabric or paper for better sound',
      'Use wooden spoons or hands as drumsticks',
      'Start drumming slowly, then build up intensity',
      'Pound out your frustrated feelings for 5 minutes',
      'Slow down gradually until you feel calmer'
    ],
    categories: ['physical', 'therapeutic'],
    tags: ['angry', 'mad', 'frustrated', 'physical release', 'drumming', 'energy outlet'],
    age_min: 5,
    age_max: 10,
    difficulty_level: 1,
    duration_minutes: 15,
    indoor: true,
    outdoor: true,
    material_alternatives: [
      {
        original: 'Empty containers',
        alternatives: ['Pots and pans', 'Cardboard boxes', 'Your hands on pillows'],
        difficulty: 'easy'
      }
    ],
    emotional_goal: 'Provide healthy physical outlet for anger and frustration',
    supportive_messages: {
      encouragement: 'Great job finding a healthy way to let out those big feelings! You\'re learning to take care of your emotions!',
      validation: 'Feeling angry is okay - everyone gets mad sometimes. What matters is how you handle it, and you\'re doing great!'
    }
  },
  
  // BORED mood activities
  {
    mood: 'bored',
    sub_mood: 'nothing to do,restless',
    title: 'Mystery Box Adventure Creator',
    description: 'Transform random household items into an exciting mystery adventure game!',
    materials: ['Various household objects', 'Large box or bag', 'Paper for clues', 'Timer', 'Imagination'],
    steps: [
      'Collect 10 random items from around the house',
      'Put them in a mystery box without looking',
      'Pull out items one at a time',
      'Create a story connecting all the items',
      'Act out your adventure story',
      'Challenge someone else to create their own mystery'
    ],
    categories: ['creative', 'imaginative'],
    tags: ['nothing to do', 'restless', 'bored', 'creativity', 'storytelling', 'adventure'],
    age_min: 6,
    age_max: 10,
    difficulty_level: 2,
    duration_minutes: 25,
    indoor: true,
    outdoor: false,
    material_alternatives: [
      {
        original: 'Various household objects',
        alternatives: ['Toys only', 'Kitchen utensils only', 'Art supplies only'],
        difficulty: 'easy'
      }
    ],
    emotional_goal: 'Transform boredom into creative engagement and imaginative play',
    supportive_messages: {
      encouragement: 'Your imagination is incredible! Look how you turned ordinary things into an amazing adventure!',
      validation: 'Feeling bored is your brain telling you it\'s ready for something fun and creative - and you found it!'
    }
  },
  
  // EXCITED mood activities
  {
    mood: 'excited',
    sub_mood: 'can\'t sit still,bouncy',
    title: 'Energy Channeling Bounce Course',
    description: 'Create an indoor bouncing and movement course to channel excited energy positively!',
    materials: ['Pillows', 'Tape for floor markers', 'Soft music', 'Timer', 'Water bottle'],
    steps: [
      'Use tape to mark a path around your room',
      'Place pillows at stations for different bounces',
      'Station 1: Bounce like a kangaroo',
      'Station 2: Bounce like a basketball',
      'Station 3: Gentle bouncing with deep breaths',
      'Complete the circuit 3 times, then rest and hydrate'
    ],
    categories: ['physical', 'energy management'],
    tags: ['can\'t sit still', 'bouncy', 'excited', 'movement', 'energy channeling', 'physical activity'],
    age_min: 5,
    age_max: 10,
    difficulty_level: 1,
    duration_minutes: 20,
    indoor: true,
    outdoor: false,
    material_alternatives: [
      {
        original: 'Pillows',
        alternatives: ['Cushions', 'Folded blankets', 'Marked spots on carpet'],
        difficulty: 'easy'
      }
    ],
    emotional_goal: 'Channel excited energy into structured, safe movement activities',
    supportive_messages: {
      encouragement: 'You\'re so good at using your energy in fun and healthy ways! Your body loves to move!',
      validation: 'Having lots of energy is wonderful - you\'re learning great ways to use it that make you feel good!'
    }
  }
];

// Function to populate database with comprehensive activities
export const populateComprehensiveActivities = async (): Promise<void> => {
  try {
    console.log('Starting comprehensive activity population...');
    
    for (const activity of COMPREHENSIVE_ACTIVITIES) {
      const { error } = await supabase
        .from('activities')
        .insert({
          mood: activity.mood,
          sub_mood: activity.sub_mood,
          title: activity.title,
          description: activity.description,
          materials: JSON.stringify(activity.materials),
          steps: JSON.stringify(activity.steps),
          categories: JSON.stringify(activity.categories),
          tags: JSON.stringify(activity.tags),
          age_min: activity.age_min,
          age_max: activity.age_max,
          difficulty_level: activity.difficulty_level,
          duration_minutes: activity.duration_minutes,
          indoor: activity.indoor,
          outdoor: activity.outdoor,
          material_alternatives: JSON.stringify(activity.material_alternatives),
          emotional_goal: activity.emotional_goal,
          supportive_messages: JSON.stringify(activity.supportive_messages)
        });
      
      if (error) {
        console.error('Error inserting activity:', activity.title, error);
      } else {
        console.log('Successfully inserted:', activity.title);
      }
    }
    
    console.log('Comprehensive activity population completed!');
  } catch (error) {
    console.error('Error in populateComprehensiveActivities:', error);
  }
};

// Function to analyze current activity variety
export const analyzeActivityVariety = async () => {
  try {
    const { data: activities, error } = await supabase
      .from('activities')
      .select('mood, sub_mood, title');
    
    if (error) throw error;
    
    const analysis = activities.reduce((acc: any, activity: any) => {
      const key = `${activity.mood}_${activity.sub_mood}`;
      if (!acc[key]) {
        acc[key] = [];
      }
      acc[key].push(activity.title);
      return acc;
    }, {});
    
    console.log('Current Activity Variety Analysis:');
    Object.entries(analysis).forEach(([key, titles]: [string, any]) => {
      console.log(`${key}: ${titles.length} activities - ${titles.join(', ')}`);
    });
    
    return analysis;
  } catch (error) {
    console.error('Error analyzing activity variety:', error);
    return {};
  }
};

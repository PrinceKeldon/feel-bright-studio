export interface MaterialAlternative {
  original: string;
  alternatives: string[];
  difficulty: 'easy' | 'medium' | 'hard';
}

export interface ActivityPrompt {
  id: string;
  title: string;
  description: string;
  materials: string[];
  materialAlternatives: MaterialAlternative[];
  steps: string[];
  emotionalGoal: string;
  image: string;
  ageRange: '5-7' | '8-10' | '5-10';
  difficulty: 'easy' | 'medium' | 'hard';
  estimatedTime: string;
  category: 'indoor' | 'outdoor' | 'creative' | 'physical' | 'mindful';
  tags: string[];
  supportiveMessages?: {
    encouragement: string;
    validation: string;
  };
}

// This file now serves as a backup/reference since we're using Supabase as the primary source
// The actual activity data is now stored in the Supabase database with much richer content

export const getActivitiesByMood = (mood: string): ActivityPrompt[] => {
  // This function is now handled by the useActivitiesByMood hook
  // which fetches from Supabase with comprehensive activity data
  return [];
};

export const getActivityById = (id: string): ActivityPrompt | undefined => {
  // This function can be implemented with Supabase queries if needed
  return undefined;
};

export const getActivitiesByAge = (ageRange: '5-7' | '8-10' | '5-10'): ActivityPrompt[] => {
  // This function is now handled by the useFilteredActivities hook
  return [];
};

export const getActivitiesByDifficulty = (difficulty: 'easy' | 'medium' | 'hard'): ActivityPrompt[] => {
  // This function is now handled by the useFilteredActivities hook
  return [];
};

export const getActivitiesByCategory = (category: 'indoor' | 'outdoor' | 'creative' | 'physical' | 'mindful'): ActivityPrompt[] => {
  // This function is now handled by the useFilteredActivities hook
  return [];
};

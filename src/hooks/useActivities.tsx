
import { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';

export interface MaterialAlternative {
  original: string;
  alternatives: string[];
}

export interface DatabaseActivity {
  id: string;
  title: string;
  description: string;
  mood: string;
  sub_mood?: string;
  age_min: number;
  age_max: number;
  difficulty_level: number;
  duration_minutes: number;
  materials: string[];
  steps: string[];
  categories: string[];
  tags: string[];
  indoor: boolean;
  outdoor: boolean;
  material_alternatives?: MaterialAlternative[];
  emotional_goal?: string;
  image?: string;
  supportive_messages?: {
    encouragement: string;
    validation: string;
  };
  created_at: string;
  updated_at: string;
}

// Transform database activity to match existing ActivityPrompt interface
export const transformDatabaseActivity = (dbActivity: DatabaseActivity) => {
  console.log('Transforming database activity:', dbActivity.title, 'with mood:', dbActivity.mood);
  
  const difficultyMap = { 1: 'easy', 2: 'medium', 3: 'hard' } as const;
  const ageRange = dbActivity.age_min === 5 && dbActivity.age_max === 7 ? '5-7' :
                   dbActivity.age_min === 8 && dbActivity.age_max === 10 ? '8-10' : '5-10';
  
  let category: 'indoor' | 'outdoor' | 'creative' | 'physical' | 'mindful' = 'indoor';
  if (dbActivity.outdoor && !dbActivity.indoor) category = 'outdoor';
  else if (dbActivity.categories.some(cat => cat.toLowerCase().includes('creative'))) category = 'creative';
  else if (dbActivity.categories.some(cat => cat.toLowerCase().includes('physical'))) category = 'physical';
  else if (dbActivity.categories.some(cat => cat.toLowerCase().includes('mindful'))) category = 'mindful';

  const transformedActivity = {
    id: dbActivity.id,
    title: dbActivity.title,
    description: dbActivity.description,
    materials: Array.isArray(dbActivity.materials) ? dbActivity.materials : [],
    materialAlternatives: (dbActivity.material_alternatives || []).map(alt => ({
      original: alt.original,
      alternatives: alt.alternatives,
      difficulty: 'easy' as const
    })),
    steps: Array.isArray(dbActivity.steps) ? dbActivity.steps : [],
    emotionalGoal: dbActivity.emotional_goal || 'Help manage emotions through engaging activity.',
    image: dbActivity.image || '/placeholder.svg',
    ageRange: ageRange as '5-7' | '8-10' | '5-10',
    difficulty: difficultyMap[dbActivity.difficulty_level as keyof typeof difficultyMap] || 'easy',
    estimatedTime: `${dbActivity.duration_minutes} minutes`,
    category: category,
    tags: Array.isArray(dbActivity.tags) ? dbActivity.tags : [],
    supportiveMessages: dbActivity.supportive_messages || {
      encouragement: "You're doing great! This activity will help you feel better.",
      validation: "It's okay to feel this way. You're taking good care of yourself."
    }
  };
  
  console.log('Transformed activity:', transformedActivity.title, 'for category:', transformedActivity.category);
  return transformedActivity;
};

export const useActivities = () => {
  return useQuery({
    queryKey: ['activities'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('activities')
        .select('*')
        .order('created_at', { ascending: true });

      if (error) {
        console.error('Error fetching activities:', error);
        throw error;
      }

      return data as DatabaseActivity[];
    }
  });
};

export const useActivitiesByMood = (mood: string) => {
  return useQuery({
    queryKey: ['activities', 'mood', mood],
    queryFn: async () => {
      console.log('Fetching activities for mood:', mood);
      
      const { data, error } = await supabase
        .from('activities')
        .select('*')
        .eq('mood', mood)
        .order('difficulty_level', { ascending: true });

      if (error) {
        console.error('Error fetching activities by mood:', error);
        throw error;
      }

      console.log('Raw database activities found:', data?.length || 0, 'for mood:', mood);
      console.log('Database activities:', data);

      if (!data || data.length === 0) {
        console.log('No activities found in database for mood:', mood);
        return [];
      }

      const transformedActivities = data.map(transformDatabaseActivity);
      console.log('Transformed activities:', transformedActivities.length, 'for mood:', mood);
      
      return transformedActivities;
    }
  });
};

export const useFilteredActivities = (filters: {
  mood?: string;
  ageRange?: '5-7' | '8-10' | '5-10';
  difficulty?: 'easy' | 'medium' | 'hard';
  category?: string;
  indoor?: boolean;
  outdoor?: boolean;
}) => {
  return useQuery({
    queryKey: ['activities', 'filtered', filters],
    queryFn: async () => {
      let query = supabase.from('activities').select('*');

      if (filters.mood) {
        query = query.eq('mood', filters.mood);
      }

      if (filters.ageRange) {
        if (filters.ageRange === '5-7') {
          query = query.lte('age_min', 7).gte('age_max', 5);
        } else if (filters.ageRange === '8-10') {
          query = query.lte('age_min', 10).gte('age_max', 8);
        }
      }

      if (filters.difficulty) {
        const difficultyLevel = filters.difficulty === 'easy' ? 1 : 
                               filters.difficulty === 'medium' ? 2 : 3;
        query = query.eq('difficulty_level', difficultyLevel);
      }

      if (filters.indoor !== undefined) {
        query = query.eq('indoor', filters.indoor);
      }

      if (filters.outdoor !== undefined) {
        query = query.eq('outdoor', filters.outdoor);
      }

      const { data, error } = await query.order('difficulty_level', { ascending: true });

      if (error) {
        console.error('Error fetching filtered activities:', error);
        throw error;
      }

      return (data as DatabaseActivity[]).map(transformDatabaseActivity);
    }
  });
};

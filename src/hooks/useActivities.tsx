import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/components/ui/use-toast';
import { getFallbackActivities } from '@/data/fallbackActivities';
import type { Json } from '@/integrations/supabase/types';

export interface MaterialAlternative {
  original: string;
  alternatives: string[];
  difficulty: 'easy' | 'medium' | 'hard';
}

// Extended database activity type to include the new fields
export interface DatabaseActivity {
  id: string;
  title: string;
  description: string;
  mood: string;
  age_min: number;
  age_max: number;
  difficulty_level: number;
  duration_minutes: number;
  materials: Json;
  steps: Json;
  categories: Json;
  tags: Json;
  indoor: boolean;
  outdoor: boolean;
  material_alternatives?: Json;
  emotional_goal?: string;
  image?: string;
  supportive_messages?: Json;
  created_at: string;
  updated_at: string;
  sub_mood?: string;
}

export interface Activity {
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
  supportiveMessages: {
    encouragement: string;
    validation: string;
  };
}

export const transformDatabaseActivity = (dbActivity: DatabaseActivity): Activity => {
  // Map age ranges
  const ageRange = dbActivity.age_min === 5 && dbActivity.age_max === 7 ? '5-7' :
                   dbActivity.age_min === 8 && dbActivity.age_max === 10 ? '8-10' : '5-10';
  
  // Map difficulty levels
  const difficultyMap: Record<number, 'easy' | 'medium' | 'hard'> = { 1: 'easy', 2: 'medium', 3: 'hard' };
  const difficulty = difficultyMap[dbActivity.difficulty_level] || 'easy';
  
  // Determine category based on database fields
  let category: 'indoor' | 'outdoor' | 'creative' | 'physical' | 'mindful' = 'indoor';
  if (dbActivity.outdoor && !dbActivity.indoor) category = 'outdoor';
  else if (Array.isArray(dbActivity.categories) && dbActivity.categories.some((cat: string) => cat.toLowerCase().includes('creative'))) category = 'creative';
  else if (Array.isArray(dbActivity.categories) && dbActivity.categories.some((cat: string) => cat.toLowerCase().includes('physical'))) category = 'physical';
  else if (Array.isArray(dbActivity.categories) && dbActivity.categories.some((cat: string) => cat.toLowerCase().includes('mindful'))) category = 'mindful';

  // Safely parse JSON fields with fallbacks
  const parseJsonField = <T = string>(field: Json): T[] => {
    if (Array.isArray(field)) return field as T[];
    if (typeof field === 'string') {
      try {
        const parsed = JSON.parse(field);
        return Array.isArray(parsed) ? (parsed as T[]) : [];
      } catch {
        return [];
      }
    }
    return [];
  };

  const materials = parseJsonField(dbActivity.materials);
  const steps = parseJsonField(dbActivity.steps);
  let tags = parseJsonField(dbActivity.tags);
  
  // Enhanced tag processing to include sub-mood information
  if (dbActivity.sub_mood) {
    // Split sub-mood string and add as individual tags
    const subMoodTags = dbActivity.sub_mood.split(',').map(sm => sm.trim().toLowerCase());
    tags = [...tags, ...subMoodTags];
  }
  
  // Add mood as tag for better matching
  tags.push(dbActivity.mood.toLowerCase());
  
  // Remove duplicates and clean tags
  tags = [...new Set(tags.filter(tag => tag && typeof tag === 'string'))];
  
  // Handle material alternatives with proper parsing and difficulty assignment
  let materialAlternatives: MaterialAlternative[] = [];
  if (dbActivity.material_alternatives) {
    try {
      const parsed = typeof dbActivity.material_alternatives === 'string' 
        ? JSON.parse(dbActivity.material_alternatives) 
        : dbActivity.material_alternatives;
      
      if (Array.isArray(parsed)) {
        materialAlternatives = parsed.map((alt: any) => ({
          original: typeof alt === 'object' && alt !== null ? (alt as any).original || '' : '',
          alternatives: (typeof alt === 'object' && alt !== null && Array.isArray((alt as any).alternatives)) ? (alt as any).alternatives : [],
          difficulty: (typeof alt === 'object' && alt !== null && (alt as any).difficulty) || difficulty
        }));
      }
    } catch (error) {
      console.error('Error parsing material_alternatives:', error);
      materialAlternatives = [];
    }
  }

  // Handle supportive messages with proper parsing
  let supportiveMessages = {
    encouragement: "You're doing great! This activity will help you feel better.",
    validation: "It's okay to feel this way. You're taking good care of yourself."
  };

  if (dbActivity.supportive_messages) {
    try {
      const parsed = typeof dbActivity.supportive_messages === 'string'
        ? JSON.parse(dbActivity.supportive_messages)
        : dbActivity.supportive_messages;
      
      if (parsed && typeof parsed === 'object') {
        supportiveMessages = {
          encouragement: parsed.encouragement || supportiveMessages.encouragement,
          validation: parsed.validation || supportiveMessages.validation
        };
      }
    } catch (error) {
      console.error('Error parsing supportive_messages:', error);
    }
  }

  const transformedActivity: Activity = {
    id: dbActivity.id,
    title: dbActivity.title,
    description: dbActivity.description,
    materials,
    materialAlternatives,
    steps,
    emotionalGoal: dbActivity.emotional_goal || 'Help manage emotions through engaging activity.',
    image: dbActivity.image || '/placeholder.svg',
    ageRange: ageRange as '5-7' | '8-10' | '5-10',
    difficulty,
    estimatedTime: `${dbActivity.duration_minutes} minutes`,
    category: category,
    tags,
    supportiveMessages
  };
  
  console.log('Transformed activity with enhanced sub-mood tags:', {
    title: transformedActivity.title,
    originalSubMood: dbActivity.sub_mood,
    enhancedTags: transformedActivity.tags,
    mood: dbActivity.mood
  });
  
  return transformedActivity;
};

export const useActivities = () => {
  const [activities, setActivities] = useState<DatabaseActivity[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  const fetchActivities = async () => {
    try {
      console.log('Fetching activities from database...');
      const { data, error } = await supabase
        .from('activities')
        .select('*')
        .order('created_at', { ascending: true });

      if (error) {
        console.error('Supabase error:', error);
        throw error;
      }

      console.log(`Fetched ${data?.length || 0} activities from database`);
      
      if (data && data.length > 0) {
        console.log('Activities loaded successfully');
        setActivities(data as DatabaseActivity[]);
        setError(null);
      } else {
        console.warn('No activities found in database');
        setActivities([]);
      }
    } catch (error: unknown) {
      console.error('Error fetching activities:', error);
      const errorMessage = error instanceof Error ? error.message : "Failed to load activities from the database";
      setError(errorMessage);
      toast({
        title: "Error loading activities",
        description: errorMessage,
        variant: "destructive",
      });
      setActivities([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchActivities();
  }, []);

  return {
    data: activities,
    isLoading: loading,
    error,
    refetch: fetchActivities,
  };
};

// Custom hook specifically for mood-based activity fetching via activity_emotions junction table
export const useActivitiesByMood = (mood: string, childAge?: number) => {
  const [data, setData] = useState<Activity[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  const fetchMoodActivities = async () => {
    if (!mood) {
      setData([]);
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    setError(null);
    try {
      console.log(`Fetching activities for emotion category: ${mood}, age: ${childAge}`);
      
      // Step 1: Get all emotion IDs for this mood category (primary moods are categories)
      let emotionsData: { id: string; name: string; category: string }[] = [];
      
       const { data: categoryData, error: categoryError } = await supabase
         .from('emotions')
         .select('id, name, category')
         .eq('category', mood.toLowerCase());

      if (categoryError) {
        console.error('Error fetching emotions by category:', categoryError);
      } else if (categoryData?.length) {
        emotionsData = categoryData;
      }

      // Fallback: try fetching by name if category search failed or returned nothing
      if (emotionsData.length === 0) {
       const { data: nameData, error: nameError } = await supabase
           .from('emotions')
           .select('id, name, category')
           .ilike('name', `%${mood}%`);
        
        if (nameError) {
          console.error('Error fetching emotions by name:', nameError);
        } else if (nameData?.length) {
          emotionsData = nameData;
        }
      }

      if (emotionsData.length === 0) {
        console.warn(`No emotions found for mood: ${mood}, using fallback activities`);
        const fallbackData = getFallbackActivities(mood);
        console.log(`Loaded ${fallbackData.length} fallback activities for ${mood}`);
        setData(fallbackData);
        setIsLoading(false);
        return;
      }

      const emotionIds = emotionsData.map((e) => e.id);
      console.log(`Found ${emotionIds.length} emotions for mood category: ${mood}`, emotionsData);

      // Step 2: Get activity IDs linked to any of these emotions
       const { data: activityEmotions, error: junctionError } = await supabase
         .from('activity_emotions')
         .select('activity_id')
         .in('emotion_id', emotionIds);

      if (junctionError) {
        console.error('Error fetching activity_emotions:', junctionError);
        throw junctionError;
      }

      if (!activityEmotions || activityEmotions.length === 0) {
        console.warn(`No activities linked to emotion: ${mood}, using fallback activities`);
        const fallbackData = getFallbackActivities(mood);
        console.log(`Loaded ${fallbackData.length} fallback activities for ${mood}`);
        setData(fallbackData);
        setIsLoading(false);
        return;
      }

      const activityIds = activityEmotions.map((ae: { activity_id: string }) => ae.activity_id);
      console.log(`Found ${activityIds.length} activity IDs for mood ${mood}`);

      // Step 3: Fetch the actual activities
       const { data: activities, error: activitiesError } = await supabase
         .from('activities')
         .select('*')
         .in('id', activityIds)
         .eq('status', 'active')
         .order('created_at', { ascending: false });

      if (activitiesError) {
        console.error('Error fetching activities:', activitiesError);
        throw activitiesError;
      }

      console.log(`Found ${activities?.length || 0} activities for mood ${mood}`);
      
       if (activities && activities.length > 0) {
         const transformedActivities = activities.map((activity) => transformDatabaseActivity(activity as DatabaseActivity));
         console.log('Activities loaded via emotion junction:', {
           count: transformedActivities.length,
           mood: mood,
           titles: transformedActivities.map((a: Activity) => a.title)
         });
         setData(transformedActivities);
       } else {
        console.warn(`No active activities found for mood: ${mood}, using fallback activities`);
        const fallbackData = getFallbackActivities(mood);
        console.log(`Loaded ${fallbackData.length} fallback activities for ${mood}`);
        setData(fallbackData);
      }
    } catch (error: unknown) {
      console.error('Error in useActivitiesByMood:', error);
      // Use fallback activities on any error
      const fallbackData = getFallbackActivities(mood);
      console.log(`Database error, loaded ${fallbackData.length} fallback activities for ${mood}`);
      setData(fallbackData);
      setError(null); // Clear error since we have fallback data
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (mood) {
      fetchMoodActivities();
    } else {
      setData([]);
      setIsLoading(false);
    }
  }, [mood, childAge]);

  return { 
    data, 
    isLoading, 
    error, 
    refetch: fetchMoodActivities 
  };
};

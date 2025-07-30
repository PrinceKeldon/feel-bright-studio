
import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/components/ui/use-toast';

export interface MaterialAlternative {
  original: string;
  alternatives: string[];
}

// Updated to match actual database schema with Json types
export interface DatabaseActivity {
  id: string;
  title: string;
  description: string;
  mood: string;
  age_min: number;
  age_max: number;
  difficulty_level: number;
  duration_minutes: number;
  materials: any; // Json type from database
  steps: any; // Json type from database
  categories: any; // Json type from database
  tags: any; // Json type from database
  indoor: boolean;
  outdoor: boolean;
  material_alternatives?: any; // Json type from database
  emotional_goal?: string;
  image?: string;
  supportive_messages?: any; // Json type from database
  created_at: string;
  updated_at: string;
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

const transformDatabaseActivity = (dbActivity: DatabaseActivity): Activity => {
  // Map age ranges
  const ageRange = dbActivity.age_min === 5 && dbActivity.age_max === 7 ? '5-7' :
                   dbActivity.age_min === 8 && dbActivity.age_max === 10 ? '8-10' : '5-10';
  
  // Map difficulty levels
  const difficultyMap = { 1: 'easy', 2: 'medium', 3: 'hard' };
  
  // Determine category based on database fields
  let category: 'indoor' | 'outdoor' | 'creative' | 'physical' | 'mindful' = 'indoor';
  if (dbActivity.outdoor && !dbActivity.indoor) category = 'outdoor';
  else if (Array.isArray(dbActivity.categories) && dbActivity.categories.some((cat: string) => cat.toLowerCase().includes('creative'))) category = 'creative';
  else if (Array.isArray(dbActivity.categories) && dbActivity.categories.some((cat: string) => cat.toLowerCase().includes('physical'))) category = 'physical';
  else if (Array.isArray(dbActivity.categories) && dbActivity.categories.some((cat: string) => cat.toLowerCase().includes('mindful'))) category = 'mindful';

  // Safely parse JSON fields with fallbacks - handle both JSON strings and arrays
  const parseJsonField = (field: any): any[] => {
    if (Array.isArray(field)) return field;
    if (typeof field === 'string') {
      try {
        const parsed = JSON.parse(field);
        return Array.isArray(parsed) ? parsed : [];
      } catch {
        return [];
      }
    }
    return [];
  };

  const materials = parseJsonField(dbActivity.materials);
  const steps = parseJsonField(dbActivity.steps);
  const tags = parseJsonField(dbActivity.tags);
  
  // Handle material alternatives with proper parsing
  let materialAlternatives: MaterialAlternative[] = [];
  if (dbActivity.material_alternatives) {
    const parsed = typeof dbActivity.material_alternatives === 'string' 
      ? JSON.parse(dbActivity.material_alternatives) 
      : dbActivity.material_alternatives;
    
    if (Array.isArray(parsed)) {
      materialAlternatives = parsed.map((alt: any) => ({
        original: alt.original || '',
        alternatives: Array.isArray(alt.alternatives) ? alt.alternatives : []
      }));
    }
  }

  // Handle supportive messages with proper parsing
  let supportiveMessages = {
    encouragement: "You're doing great! This activity will help you feel better.",
    validation: "It's okay to feel this way. You're taking good care of yourself."
  };

  if (dbActivity.supportive_messages) {
    const parsed = typeof dbActivity.supportive_messages === 'string'
      ? JSON.parse(dbActivity.supportive_messages)
      : dbActivity.supportive_messages;
    
    if (parsed && typeof parsed === 'object') {
      supportiveMessages = {
        encouragement: parsed.encouragement || supportiveMessages.encouragement,
        validation: parsed.validation || supportiveMessages.validation
      };
    }
  }

  const transformedActivity = {
    id: dbActivity.id,
    title: dbActivity.title,
    description: dbActivity.description,
    materials,
    materialAlternatives,
    steps,
    emotionalGoal: dbActivity.emotional_goal || 'Help manage emotions through engaging activity.',
    image: dbActivity.image || '/placeholder.svg',
    ageRange: ageRange as '5-7' | '8-10' | '5-10',
    difficulty: difficultyMap[dbActivity.difficulty_level as keyof typeof difficultyMap] || 'easy',
    estimatedTime: `${dbActivity.duration_minutes} minutes`,
    category: category,
    tags,
    supportiveMessages
  };
  
  console.log('Transformed activity:', transformedActivity.title, 'with comprehensive content:', {
    materialsCount: transformedActivity.materials.length,
    stepsCount: transformedActivity.steps.length,
    hasAlternatives: transformedActivity.materialAlternatives.length > 0,
    hasMessages: transformedActivity.supportiveMessages.encouragement.length > 50
  });
  
  return transformedActivity;
};

export const useActivities = () => {
  const [activities, setActivities] = useState<Activity[]>([]);
  const [loading, setLoading] = useState(true);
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
        const transformedActivities = data.map(transformDatabaseActivity);
        console.log('Transformed activities:', transformedActivities.length, 'activities ready');
        setActivities(transformedActivities);
      } else {
        console.warn('No activities found in database');
        setActivities([]);
      }
    } catch (error: any) {
      console.error('Error fetching activities:', error);
      toast({
        title: "Error loading activities",
        description: error.message || "Failed to load activities from the database",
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

  const getActivitiesByMoodFromDatabase = async (mood: string, childAge?: number): Promise<Activity[]> => {
    try {
      console.log(`Fetching activities for mood: ${mood}, age: ${childAge}`);
      
      let query = supabase
        .from('activities')
        .select('*')
        .eq('mood', mood.toLowerCase())
        .order('created_at', { ascending: true });

      // Add age filtering if provided
      if (childAge) {
        query = query
          .lte('age_min', childAge)
          .gte('age_max', childAge);
      }

      const { data, error } = await query;

      if (error) {
        console.error('Error fetching activities by mood:', error);
        return [];
      }

      console.log(`Found ${data?.length || 0} activities for mood ${mood}`);
      
      if (data && data.length > 0) {
        const transformedActivities = data.map(transformDatabaseActivity);
        console.log('Transformed mood activities:', transformedActivities.map(a => a.title));
        return transformedActivities;
      }
      
      return [];
    } catch (error) {
      console.error('Error in getActivitiesByMoodFromDatabase:', error);
      return [];
    }
  };

  return {
    activities,
    loading,
    getActivitiesByMood: getActivitiesByMoodFromDatabase,
    refetch: fetchActivities,
  };
};

// Custom hook specifically for mood-based activity fetching
export const useActivitiesByMood = (mood: string, childAge?: number) => {
  const [data, setData] = useState<Activity[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    const fetchMoodActivities = async () => {
      setIsLoading(true);
      try {
        console.log(`Fetching activities for mood: ${mood}, age: ${childAge}`);
        
        let query = supabase
          .from('activities')
          .select('*')
          .eq('mood', mood.toLowerCase())
          .order('created_at', { ascending: true });

        // Add age filtering if provided
        if (childAge) {
          query = query
            .lte('age_min', childAge)
            .gte('age_max', childAge);
        }

        const { data: activities, error } = await query;

        if (error) {
          console.error('Error fetching mood activities:', error);
          throw error;
        }

        console.log(`Found ${activities?.length || 0} activities for mood ${mood}`);
        
        if (activities && activities.length > 0) {
          const transformedActivities = activities.map(transformDatabaseActivity);
          console.log('Comprehensive activities loaded:', transformedActivities.length);
          setData(transformedActivities);
        } else {
          console.warn(`No activities found for mood: ${mood}`);
          setData([]);
        }
      } catch (error: any) {
        console.error('Error in useActivitiesByMood:', error);
        toast({
          title: "Error loading activities",
          description: `Failed to load activities for ${mood} mood`,
          variant: "destructive",
        });
        setData([]);
      } finally {
        setIsLoading(false);
      }
    };

    if (mood) {
      fetchMoodActivities();
    }
  }, [mood, childAge, toast]);

  return { data, isLoading };
};

import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/components/ui/use-toast';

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
  materials: any;
  steps: any;
  categories: any;
  tags: any;
  indoor: boolean;
  outdoor: boolean;
  material_alternatives?: any;
  emotional_goal?: string;
  image?: string;
  supportive_messages?: any;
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
          original: alt.original || '',
          alternatives: Array.isArray(alt.alternatives) ? alt.alternatives : [],
          difficulty: alt.difficulty || difficulty // Use activity difficulty as fallback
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
    } catch (error: any) {
      console.error('Error fetching activities:', error);
      setError(error.message || "Failed to load activities from the database");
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

  return {
    data: activities,
    isLoading: loading,
    error,
    refetch: fetchActivities,
  };
};

// Custom hook specifically for mood-based activity fetching with enhanced sub-mood support
export const useActivitiesByMood = (mood: string, childAge?: number) => {
  const [data, setData] = useState<Activity[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    const fetchMoodActivities = async () => {
      setIsLoading(true);
      setError(null);
      try {
        console.log(`Fetching comprehensive activities for mood: ${mood}, age: ${childAge}`);
        
        let query = supabase
          .from('activities')
          .select('*')
          .eq('mood', mood.toLowerCase())
          .order('created_at', { ascending: false }); // Get newer activities first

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
          const transformedActivities = activities.map((activity) => transformDatabaseActivity(activity as DatabaseActivity));
          console.log('Enhanced activities loaded with sub-mood intelligence:', {
            count: transformedActivities.length,
            mood: mood,
            activities: transformedActivities.map(a => ({
              title: a.title,
              tags: a.tags,
              subMoodTags: a.tags.filter(t => !['happy', 'sad', 'anxious', 'frustrated', 'bored', 'excited'].includes(t))
            }))
          });
          setData(transformedActivities);
        } else {
          console.warn(`No activities found for mood: ${mood}`);
          setData([]);
        }
      } catch (error: any) {
        console.error('Error in useActivitiesByMood:', error);
        setError(error.message || `Failed to load activities for ${mood} mood`);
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

  return { data, isLoading, error };
};

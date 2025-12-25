import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';

export interface Activity {
  id: string;
  title: string;
  description: string;
  estimated_time: string | null;
  difficulty: 'easy' | 'medium' | 'messy' | null;
  min_age: number | null;
  max_age: number | null;
  materials: string[] | null;
  material_alternatives: Record<string, string> | null;
  goal: string | null;
  status: string;
  created_at: string;
}

export interface ActivityWithEmotions extends Activity {
  emotions: { id: string; name: string; category: string }[];
}

export const useActivitiesFromDB = () => {
  return useQuery({
    queryKey: ['activities'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('activities' as never)
        .select('*')
        .eq('status', 'active')
        .order('created_at', { ascending: false });

      if (error) throw error;
      return data as unknown as Activity[];
    },
  });
};

export const useActivityById = (activityId: string | null) => {
  return useQuery({
    queryKey: ['activity', activityId],
    queryFn: async () => {
      if (!activityId) return null;
      
      const { data, error } = await supabase
        .from('activities' as never)
        .select('*')
        .eq('id', activityId)
        .maybeSingle();

      if (error) throw error;
      return data as unknown as Activity | null;
    },
    enabled: !!activityId,
  });
};

export const useActivitiesByEmotion = (emotionId: string | null) => {
  return useQuery({
    queryKey: ['activities', 'emotion', emotionId],
    queryFn: async () => {
      if (!emotionId) return [];

      // First get activity IDs linked to this emotion
      const { data: links, error: linksError } = await supabase
        .from('activity_emotions' as never)
        .select('activity_id')
        .eq('emotion_id', emotionId);

      if (linksError) throw linksError;
      
      if (!links || links.length === 0) return [];

      const activityIds = (links as { activity_id: string }[]).map(l => l.activity_id);

      // Then fetch the activities
      const { data, error } = await supabase
        .from('activities' as never)
        .select('*')
        .in('id', activityIds)
        .eq('status', 'active');

      if (error) throw error;
      return data as unknown as Activity[];
    },
    enabled: !!emotionId,
  });
};

export const useActivitiesByEmotionCategory = (category: string | null) => {
  return useQuery({
    queryKey: ['activities', 'category', category],
    queryFn: async () => {
      if (!category) return [];

      // First get emotion IDs in this category
      const { data: emotions, error: emotionsError } = await supabase
        .from('emotions' as never)
        .select('id')
        .eq('category', category);

      if (emotionsError) throw emotionsError;
      
      if (!emotions || emotions.length === 0) return [];

      const emotionIds = (emotions as { id: string }[]).map(e => e.id);

      // Get activity IDs linked to these emotions
      const { data: links, error: linksError } = await supabase
        .from('activity_emotions' as never)
        .select('activity_id')
        .in('emotion_id', emotionIds);

      if (linksError) throw linksError;
      
      if (!links || links.length === 0) return [];

      const activityIds = [...new Set((links as { activity_id: string }[]).map(l => l.activity_id))];

      // Fetch the activities
      const { data, error } = await supabase
        .from('activities' as never)
        .select('*')
        .in('id', activityIds)
        .eq('status', 'active');

      if (error) throw error;
      return data as unknown as Activity[];
    },
    enabled: !!category,
  });
};

export const useActivitiesFiltered = (filters: {
  emotionCategory?: string;
  minAge?: number;
  maxAge?: number;
  difficulty?: string;
}) => {
  return useQuery({
    queryKey: ['activities', 'filtered', filters],
    queryFn: async () => {
      let query = supabase
        .from('activities' as never)
        .select('*')
        .eq('status', 'active');

      // Age filtering
      if (filters.minAge !== undefined) {
        query = query.or(`min_age.is.null,min_age.lte.${filters.minAge}`);
      }
      if (filters.maxAge !== undefined) {
        query = query.or(`max_age.is.null,max_age.gte.${filters.maxAge}`);
      }
      if (filters.difficulty) {
        query = query.eq('difficulty', filters.difficulty);
      }

      const { data, error } = await query;
      if (error) throw error;

      let activities = data as unknown as Activity[];

      // If emotion category filter is set, filter by linked emotions
      if (filters.emotionCategory) {
        const { data: emotions } = await supabase
          .from('emotions' as never)
          .select('id')
          .eq('category', filters.emotionCategory);

        if (emotions && emotions.length > 0) {
          const emotionIds = (emotions as { id: string }[]).map(e => e.id);
          
          const { data: links } = await supabase
            .from('activity_emotions' as never)
            .select('activity_id')
            .in('emotion_id', emotionIds);

          if (links) {
            const linkedActivityIds = new Set((links as { activity_id: string }[]).map(l => l.activity_id));
            activities = activities.filter(a => linkedActivityIds.has(a.id));
          }
        }
      }

      return activities;
    },
  });
};

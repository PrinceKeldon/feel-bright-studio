import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';

export interface Emotion {
  id: string;
  name: string;
  category: string;
  color: string;
  icon: string | null;
  description: string | null;
  intensity_level: number;
  parent_emotion_id: string | null;
  created_at: string;
}

export const useEmotions = () => {
  return useQuery({
    queryKey: ['emotions'],
    queryFn: async () => {
      // Using 'as never' workaround since types aren't generated yet for new tables
      const { data, error } = await supabase
        .from('emotions' as never)
        .select('*')
        .order('category', { ascending: true })
        .order('intensity_level', { ascending: true });

      if (error) throw error;
      return data as unknown as Emotion[];
    },
  });
};

export const useEmotionsByCategory = (category: string) => {
  return useQuery({
    queryKey: ['emotions', category],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('emotions' as never)
        .select('*')
        .eq('category', category)
        .order('intensity_level', { ascending: true });

      if (error) throw error;
      return data as unknown as Emotion[];
    },
    enabled: !!category,
  });
};


import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from './useAuth';
import { useToast } from '@/components/ui/use-toast';
import { useSubscription } from './useSubscription';

export interface MoodLog {
  id: string;
  child_profile_id: string;
  mood: string;
  sub_mood?: string;
  intensity?: number;
  notes?: string;
  created_at: string;
}

export const useMoodLogs = (childProfileId?: string) => {
  const { user } = useAuth();
  const { toast } = useToast();
  const { incrementMoodLogUsage } = useSubscription();
  const [moodLogs, setMoodLogs] = useState<MoodLog[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchMoodLogs = async () => {
    if (!user) {
      setMoodLogs([]);
      setLoading(false);
      return;
    }

    try {
      let query = supabase
        .from('mood_logs')
        .select('*')
        .order('created_at', { ascending: false });

      if (childProfileId) {
        query = query.eq('child_profile_id', childProfileId);
      }

      const { data, error } = await query;

      if (error) throw error;
      setMoodLogs(data || []);
    } catch (error: any) {
      console.error('Error fetching mood logs:', error);
      toast({
        title: "Error fetching mood logs",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMoodLogs();
  }, [user, childProfileId]);

  const createMoodLog = async (moodData: Omit<MoodLog, 'id' | 'created_at'>) => {
    if (!user) return { error: 'User not authenticated' };

    try {
      const { data, error } = await supabase
        .from('mood_logs')
        .insert(moodData)
        .select()
        .single();

      if (error) throw error;

      // Track mood log usage
      await incrementMoodLogUsage();

      setMoodLogs(prev => [data, ...prev]);
      console.log('Mood log created:', data);

      toast({
        title: "Mood logged successfully!",
        description: "Your mood has been saved to help track your emotional journey.",
      });

      return { data, error: null };
    } catch (error: any) {
      console.error('Error creating mood log:', error);
      toast({
        title: "Error saving mood",
        description: error.message,
        variant: "destructive",
      });
      return { data: null, error };
    }
  };

  const updateMoodLog = async (id: string, updates: Partial<MoodLog>) => {
    try {
      const { data, error } = await supabase
        .from('mood_logs')
        .update(updates)
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;

      setMoodLogs(prev => prev.map(log => 
        log.id === id ? { ...log, ...data } : log
      ));

      toast({
        title: "Mood log updated",
        description: "Your mood entry has been updated successfully.",
      });

      return { data, error: null };
    } catch (error: any) {
      console.error('Error updating mood log:', error);
      toast({
        title: "Error updating mood log",
        description: error.message,
        variant: "destructive",
      });
      return { data: null, error };
    }
  };

  return {
    moodLogs,
    loading,
    createMoodLog,
    updateMoodLog,
    refetch: fetchMoodLogs,
  };
};


import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from './useAuth';
import { useToast } from '@/components/ui/use-toast';

export interface ActivityHistoryItem {
  id: string;
  child_profile_id: string;
  activity_id: string;
  activity_title: string;
  mood_context?: string;
  completed: boolean;
  duration_minutes?: number;
  rating?: number;
  notes?: string;
  created_at: string;
}

export const useActivityHistory = (childProfileId?: string) => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [history, setHistory] = useState<ActivityHistoryItem[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchHistory = async () => {
    if (!user) {
      setHistory([]);
      setLoading(false);
      return;
    }

    try {
      let query = supabase
        .from('activity_history')
        .select('*')
        .order('created_at', { ascending: false });

      if (childProfileId) {
        query = query.eq('child_profile_id', childProfileId);
      }

      const { data, error } = await query;

      if (error) throw error;
      setHistory(data || []);
    } catch (error: any) {
      console.error('Error fetching activity history:', error);
      toast({
        title: "Error fetching history",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, [user, childProfileId]);

  const createHistoryEntry = async (historyData: Omit<ActivityHistoryItem, 'id' | 'created_at'>) => {
    if (!user) return { error: 'User not authenticated' };

    try {
      const { data, error } = await supabase
        .from('activity_history')
        .insert(historyData)
        .select()
        .single();

      if (error) throw error;

      setHistory(prev => [data, ...prev]);
      console.log('Activity history created:', data);

      toast({
        title: "Activity completed!",
        description: "Great job! Your activity has been added to your journey.",
      });

      return { data, error: null };
    } catch (error: any) {
      console.error('Error creating activity history:', error);
      toast({
        title: "Error saving activity",
        description: error.message,
        variant: "destructive",
      });
      return { data: null, error };
    }
  };

  const updateHistoryEntry = async (id: string, updates: Partial<ActivityHistoryItem>) => {
    try {
      const { data, error } = await supabase
        .from('activity_history')
        .update(updates)
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;

      setHistory(prev => prev.map(item => 
        item.id === id ? { ...item, ...data } : item
      ));

      toast({
        title: "Activity updated",
        description: "Your activity entry has been updated successfully.",
      });

      return { data, error: null };
    } catch (error: any) {
      console.error('Error updating activity history:', error);
      toast({
        title: "Error updating activity",
        description: error.message,
        variant: "destructive",
      });
      return { data: null, error };
    }
  };

  const completeActivity = async (activityId: string, childProfileId: string, activityTitle: string, moodContext?: string, notes?: string, rating?: number, durationMinutes?: number) => {
    const historyData = {
      child_profile_id: childProfileId,
      activity_id: activityId,
      activity_title: activityTitle,
      mood_context: moodContext,
      completed: true,
      duration_minutes: durationMinutes,
      rating: rating,
      notes: notes
    };

    return await createHistoryEntry(historyData);
  };

  return {
    history,
    loading,
    createHistoryEntry,
    updateHistoryEntry,
    completeActivity,
    refetch: fetchHistory,
  };
};

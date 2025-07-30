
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

      return { data, error: null };
    } catch (error: any) {
      console.error('Error creating activity history:', error);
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

      return { data, error: null };
    } catch (error: any) {
      console.error('Error updating activity history:', error);
      return { data: null, error };
    }
  };

  return {
    history,
    loading,
    createHistoryEntry,
    updateHistoryEntry,
    refetch: fetchHistory,
  };
};

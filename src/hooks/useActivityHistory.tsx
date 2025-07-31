
import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from './useAuth';
import { useToast } from '@/components/ui/use-toast';
import { secureLog, handleSecureError } from '@/utils/secureLogger';
import { validateAndSanitizeText } from '@/utils/inputValidation';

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
      const secureError = handleSecureError(error, 'fetchActivityHistory');
      secureLog.error('Error fetching activity history:', secureError);
      toast({
        title: "Error fetching history",
        description: "Unable to load activity history at this time",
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
      // Validate and sanitize input
      const sanitizedData = {
        ...historyData,
        activity_title: validateAndSanitizeText(historyData.activity_title, 200),
        notes: historyData.notes ? validateAndSanitizeText(historyData.notes, 1000) : undefined,
        mood_context: historyData.mood_context ? validateAndSanitizeText(historyData.mood_context, 100) : undefined,
        rating: historyData.rating && (historyData.rating < 1 || historyData.rating > 5) ? undefined : historyData.rating,
        duration_minutes: historyData.duration_minutes && historyData.duration_minutes < 0 ? undefined : historyData.duration_minutes
      };

      const { data, error } = await supabase
        .from('activity_history')
        .insert(sanitizedData)
        .select()
        .single();

      if (error) throw error;

      setHistory(prev => [data, ...prev]);
      secureLog.log('Activity history entry created successfully');

      toast({
        title: "Activity completed!",
        description: "Great job! Your activity has been added to your journey.",
      });

      return { data, error: null };
    } catch (error: any) {
      const secureError = handleSecureError(error, 'createActivityHistory');
      secureLog.error('Error creating activity history:', secureError);
      toast({
        title: "Error saving activity",
        description: "Unable to save activity at this time",
        variant: "destructive",
      });
      return { data: null, error: secureError };
    }
  };

  const updateHistoryEntry = async (id: string, updates: Partial<ActivityHistoryItem>) => {
    try {
      // Validate and sanitize updates
      const sanitizedUpdates = { ...updates };
      if (sanitizedUpdates.activity_title) {
        sanitizedUpdates.activity_title = validateAndSanitizeText(sanitizedUpdates.activity_title, 200);
      }
      if (sanitizedUpdates.notes) {
        sanitizedUpdates.notes = validateAndSanitizeText(sanitizedUpdates.notes, 1000);
      }
      if (sanitizedUpdates.mood_context) {
        sanitizedUpdates.mood_context = validateAndSanitizeText(sanitizedUpdates.mood_context, 100);
      }

      const { data, error } = await supabase
        .from('activity_history')
        .update(sanitizedUpdates)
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
      const secureError = handleSecureError(error, 'updateActivityHistory');
      secureLog.error('Error updating activity history:', secureError);
      toast({
        title: "Error updating activity",
        description: "Unable to update activity at this time",
        variant: "destructive",
      });
      return { data: null, error: secureError };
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

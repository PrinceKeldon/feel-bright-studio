
import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from './useAuth';
import { useToast } from '@/components/ui/use-toast';
import { useSubscription } from './useSubscription';
import { secureLog, handleSecureError } from '@/utils/secureLogger';
import { moodLogSchema, validateAndSanitizeText } from '@/utils/inputValidation';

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
      const secureError = handleSecureError(error, 'fetchMoodLogs');
      secureLog.error('Error fetching mood logs:', secureError);
      toast({
        title: "Error fetching mood logs",
        description: "Unable to load mood logs at this time",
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
      // Validate input
      const validatedData = moodLogSchema.parse({
        ...moodData,
        notes: moodData.notes ? validateAndSanitizeText(moodData.notes, 1000) : undefined,
        mood: validateAndSanitizeText(moodData.mood, 50),
        sub_mood: moodData.sub_mood ? validateAndSanitizeText(moodData.sub_mood, 100) : undefined
      });

      // Ensure all required fields are present
      const insertData = {
        child_profile_id: validatedData.child_profile_id,
        mood: validatedData.mood,
        sub_mood: validatedData.sub_mood,
        intensity: validatedData.intensity,
        notes: validatedData.notes
      };

      const { data, error } = await supabase
        .from('mood_logs')
        .insert(insertData)
        .select()
        .single();

      if (error) throw error;

      // Track mood log usage
      await incrementMoodLogUsage();

      setMoodLogs(prev => [data, ...prev]);
      secureLog.log('Mood log created successfully');

      toast({
        title: "Mood logged successfully!",
        description: "Your mood has been saved to help track your emotional journey.",
      });

      return { data, error: null };
    } catch (error: any) {
      const secureError = handleSecureError(error, 'createMoodLog');
      secureLog.error('Error creating mood log:', secureError);
      
      // Show user-friendly error message
      const errorMessage = error.name === 'ZodError' 
        ? 'Please check your input and try again'
        : 'Unable to save mood log at this time';
      
      toast({
        title: "Error saving mood",
        description: errorMessage,
        variant: "destructive",
      });
      return { data: null, error: secureError };
    }
  };

  const updateMoodLog = async (id: string, updates: Partial<MoodLog>) => {
    try {
      // Validate and sanitize updates
      const sanitizedUpdates = { ...updates };
      if (sanitizedUpdates.notes) {
        sanitizedUpdates.notes = validateAndSanitizeText(sanitizedUpdates.notes, 1000);
      }
      if (sanitizedUpdates.mood) {
        sanitizedUpdates.mood = validateAndSanitizeText(sanitizedUpdates.mood, 50);
      }
      if (sanitizedUpdates.sub_mood) {
        sanitizedUpdates.sub_mood = validateAndSanitizeText(sanitizedUpdates.sub_mood, 100);
      }

      const { data, error } = await supabase
        .from('mood_logs')
        .update(sanitizedUpdates)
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
      const secureError = handleSecureError(error, 'updateMoodLog');
      secureLog.error('Error updating mood log:', secureError);
      toast({
        title: "Error updating mood log",
        description: "Unable to update mood log at this time",
        variant: "destructive",
      });
      return { data: null, error: secureError };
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


import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from './useAuth';
import { useToast } from '@/hooks/use-toast';

export interface CaregiverNote {
  id: string;
  activity_id: string;
  child_profile_id: string;
  caregiver_id: string;
  note_text: string;
  effectiveness_rating: number;
  created_at: string;
  updated_at: string;
}

export const useCaregiverNotes = (activityId?: string, childProfileId?: string) => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [notes, setNotes] = useState<CaregiverNote[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchNotes = async () => {
    if (!user) {
      setNotes([]);
      setLoading(false);
      return;
    }

    try {
      let query = supabase
        .from('caregiver_notes')
        .select('*')
        .eq('caregiver_id', user.id)
        .order('created_at', { ascending: false });

      if (activityId) {
        query = query.eq('activity_id', activityId);
      }

      if (childProfileId) {
        query = query.eq('child_profile_id', childProfileId);
      }

      const { data, error } = await query;

      if (error) throw error;
      setNotes((data as CaregiverNote[]) || []);
    } catch (error: any) {
      console.error('Error fetching caregiver notes:', error);
      toast({
        title: "Error loading notes",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, [user, activityId, childProfileId]);

  const createNote = async (noteData: {
    activity_id: string;
    child_profile_id: string;
    note_text: string;
    effectiveness_rating: number;
  }) => {
    if (!user) return { error: 'User not authenticated' };

    try {
      const { data, error } = await supabase
        .from('caregiver_notes')
        .insert({
          ...noteData,
          caregiver_id: user.id
        })
        .select()
        .single();

      if (error) throw error;

      const newNote = data as CaregiverNote;
      setNotes(prev => [newNote, ...prev]);
      toast({
        title: "Note saved",
        description: "Your observation has been saved successfully.",
      });

      return { data: newNote, error: null };
    } catch (error: any) {
      console.error('Error creating note:', error);
      toast({
        title: "Error saving note",
        description: error.message,
        variant: "destructive",
      });
      return { data: null, error };
    }
  };

  const updateNote = async (noteId: string, updates: {
    note_text: string;
    effectiveness_rating: number;
  }) => {
    try {
      const { data, error } = await supabase
        .from('caregiver_notes')
        .update(updates)
        .eq('id', noteId)
        .eq('caregiver_id', user?.id)
        .select()
        .single();

      if (error) throw error;

      const updatedNote = data as CaregiverNote;
      setNotes(prev => prev.map(note => 
        note.id === noteId ? { ...note, ...updatedNote } : note
      ));

      toast({
        title: "Note updated",
        description: "Your observation has been updated successfully.",
      });

      return { data: updatedNote, error: null };
    } catch (error: any) {
      console.error('Error updating note:', error);
      toast({
        title: "Error updating note",
        description: error.message,
        variant: "destructive",
      });
      return { data: null, error };
    }
  };

  const deleteNote = async (noteId: string): Promise<void> => {
    try {
      const { error } = await supabase
        .from('caregiver_notes')
        .delete()
        .eq('id', noteId)
        .eq('caregiver_id', user?.id);

      if (error) throw error;

      setNotes(prev => prev.filter(note => note.id !== noteId));
      toast({
        title: "Note deleted",
        description: "Your observation has been deleted.",
      });
    } catch (error: any) {
      console.error('Error deleting note:', error);
      toast({
        title: "Error deleting note",
        description: error.message,
        variant: "destructive",
      });
      throw error;
    }
  };

  return {
    notes,
    loading,
    createNote,
    updateNote,
    deleteNote,
    refetch: fetchNotes,
  };
};


import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from './useAuth';
import { useToast } from '@/hooks/use-toast';
import { secureLog, handleSecureError } from '@/utils/secureLogger';
import { caregiverNoteSchema, validateAndSanitizeText } from '@/utils/inputValidation';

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
      const secureError = handleSecureError(error, 'fetchCaregiverNotes');
      secureLog.error('Error fetching caregiver notes:', secureError);
      toast({
        title: "Error loading notes",
        description: "Unable to load notes at this time",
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
      // Validate input
      const validatedData = caregiverNoteSchema.parse({
        ...noteData,
        note_text: validateAndSanitizeText(noteData.note_text, 2000)
      });

      // Ensure all required fields are present
      const insertData = {
        activity_id: validatedData.activity_id,
        child_profile_id: validatedData.child_profile_id,
        note_text: validatedData.note_text,
        effectiveness_rating: validatedData.effectiveness_rating,
        caregiver_id: user.id
      };

      const { data, error } = await supabase
        .from('caregiver_notes')
        .insert(insertData)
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
      const secureError = handleSecureError(error, 'createCaregiverNote');
      secureLog.error('Error creating caregiver note:', secureError);
      
      const errorMessage = error.name === 'ZodError' 
        ? 'Please check your input and try again'
        : 'Unable to save note at this time';
      
      toast({
        title: "Error saving note",
        description: errorMessage,
        variant: "destructive",
      });
      return { data: null, error: secureError };
    }
  };

  const updateNote = async (noteId: string, updates: {
    note_text: string;
    effectiveness_rating: number;
  }) => {
    try {
      // Validate and sanitize updates
      const sanitizedUpdates = {
        note_text: validateAndSanitizeText(updates.note_text, 2000),
        effectiveness_rating: updates.effectiveness_rating
      };

      // Validate rating range
      if (sanitizedUpdates.effectiveness_rating < 1 || sanitizedUpdates.effectiveness_rating > 5) {
        throw new Error('Rating must be between 1 and 5');
      }

      const { data, error } = await supabase
        .from('caregiver_notes')
        .update(sanitizedUpdates)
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
      const secureError = handleSecureError(error, 'updateCaregiverNote');
      secureLog.error('Error updating caregiver note:', secureError);
      toast({
        title: "Error updating note",
        description: "Unable to update note at this time",
        variant: "destructive",
      });
      return { data: null, error: secureError };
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
      const secureError = handleSecureError(error, 'deleteCaregiverNote');
      secureLog.error('Error deleting caregiver note:', secureError);
      toast({
        title: "Error deleting note",
        description: "Unable to delete note at this time",
        variant: "destructive",
      });
      throw secureError;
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

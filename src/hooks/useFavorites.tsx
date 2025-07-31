
import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from './useAuth';
import { useToast } from '@/components/ui/use-toast';
import { secureLog, handleSecureError } from '@/utils/secureLogger';

export interface Favorite {
  id: string;
  child_profile_id: string;
  activity_id: string;
  created_at: string;
}

export const useFavorites = (childProfileId?: string) => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [favorites, setFavorites] = useState<Favorite[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchFavorites = async () => {
    if (!user) {
      setFavorites([]);
      setLoading(false);
      return;
    }

    try {
      let query = supabase
        .from('favorites')
        .select('*')
        .order('created_at', { ascending: false });

      if (childProfileId) {
        query = query.eq('child_profile_id', childProfileId);
      }

      const { data, error } = await query;

      if (error) throw error;
      setFavorites(data || []);
    } catch (error: any) {
      const secureError = handleSecureError(error, 'fetchFavorites');
      secureLog.error('Error fetching favorites:', secureError);
      toast({
        title: "Error fetching favorites",
        description: "Unable to load favorites at this time",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFavorites();
  }, [user, childProfileId]);

  const addToFavorites = async (childProfileId: string, activityId: string) => {
    if (!user) return { error: 'User not authenticated' };

    // Basic input validation
    if (!childProfileId || !activityId) {
      return { error: 'Missing required parameters' };
    }

    try {
      const { data, error } = await supabase
        .from('favorites')
        .insert({
          child_profile_id: childProfileId,
          activity_id: activityId
        })
        .select()
        .single();

      if (error) throw error;

      setFavorites(prev => [data, ...prev]);
      toast({
        title: "Added to favorites! ⭐",
        description: "This activity has been saved to favorites.",
      });

      return { data, error: null };
    } catch (error: any) {
      const secureError = handleSecureError(error, 'addToFavorites');
      secureLog.error('Error adding to favorites:', secureError);
      
      if (error.code === '23505') { // Unique constraint violation
        toast({
          title: "Already in favorites",
          description: "This activity is already in your favorites.",
          variant: "destructive",
        });
      } else {
        toast({
          title: "Error adding to favorites",
          description: "Unable to add to favorites at this time",
          variant: "destructive",
        });
      }
      return { data: null, error: secureError };
    }
  };

  const removeFromFavorites = async (childProfileId: string, activityId: string) => {
    // Basic input validation
    if (!childProfileId || !activityId) {
      return { error: 'Missing required parameters' };
    }

    try {
      const { error } = await supabase
        .from('favorites')
        .delete()
        .eq('child_profile_id', childProfileId)
        .eq('activity_id', activityId);

      if (error) throw error;

      setFavorites(prev => prev.filter(fav => 
        !(fav.child_profile_id === childProfileId && fav.activity_id === activityId)
      ));

      toast({
        title: "Removed from favorites",
        description: "This activity has been removed from favorites.",
      });

      return { error: null };
    } catch (error: any) {
      const secureError = handleSecureError(error, 'removeFromFavorites');
      secureLog.error('Error removing from favorites:', secureError);
      toast({
        title: "Error removing from favorites",
        description: "Unable to remove from favorites at this time",
        variant: "destructive",
      });
      return { error: secureError };
    }
  };

  const isFavorite = (childProfileId: string, activityId: string) => {
    return favorites.some(fav => 
      fav.child_profile_id === childProfileId && fav.activity_id === activityId
    );
  };

  const getFavoriteActivities = async (childProfileId: string) => {
    if (!childProfileId) {
      return { data: null, error: 'Missing child profile ID' };
    }

    try {
      const { data, error } = await supabase
        .from('favorites')
        .select(`
          *,
          activities (
            id,
            title,
            description,
            mood,
            difficulty_level,
            duration_minutes
          )
        `)
        .eq('child_profile_id', childProfileId);

      if (error) throw error;
      return { data, error: null };
    } catch (error: any) {
      const secureError = handleSecureError(error, 'getFavoriteActivities');
      secureLog.error('Error fetching favorite activities:', secureError);
      return { data: null, error: secureError };
    }
  };

  return {
    favorites,
    loading,
    addToFavorites,
    removeFromFavorites,
    isFavorite,
    getFavoriteActivities,
    refetch: fetchFavorites,
  };
};

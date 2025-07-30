
import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from './useAuth';
import { useToast } from '@/components/ui/use-toast';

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
      console.error('Error fetching favorites:', error);
      toast({
        title: "Error fetching favorites",
        description: error.message,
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
      console.error('Error adding to favorites:', error);
      if (error.code === '23505') { // Unique constraint violation
        toast({
          title: "Already in favorites",
          description: "This activity is already in your favorites.",
          variant: "destructive",
        });
      } else {
        toast({
          title: "Error adding to favorites",
          description: error.message,
          variant: "destructive",
        });
      }
      return { data: null, error };
    }
  };

  const removeFromFavorites = async (childProfileId: string, activityId: string) => {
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
      console.error('Error removing from favorites:', error);
      toast({
        title: "Error removing from favorites",
        description: error.message,
        variant: "destructive",
      });
      return { error };
    }
  };

  const isFavorite = (childProfileId: string, activityId: string) => {
    return favorites.some(fav => 
      fav.child_profile_id === childProfileId && fav.activity_id === activityId
    );
  };

  const getFavoriteActivities = async (childProfileId: string) => {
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
      console.error('Error fetching favorite activities:', error);
      return { data: null, error };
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

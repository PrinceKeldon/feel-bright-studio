import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from './useAuth';
import { useToast } from '@/components/ui/use-toast';

export interface ChildProfile {
  id: string;
  caregiver_id: string;
  name: string;
  age: number;
  avatar: string;
  favorite_activities: string[];
  created_at: string;
  updated_at: string;
}

export const useChildProfiles = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [profiles, setProfiles] = useState<ChildProfile[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchProfiles = async () => {
    if (!user) {
      setProfiles([]);
      setLoading(false);
      return;
    }

    try {
      const { data, error } = await supabase
        .from('child_profiles')
        .select('*')
        .order('created_at', { ascending: true });

      if (error) throw error;
      
      // Filter out profiles with invalid IDs to prevent Select.Item errors
      const validProfiles = (data || []).filter(profile => 
        profile.id && 
        typeof profile.id === 'string' && 
        profile.id.trim() !== ''
      );
      
      setProfiles(validProfiles);
    } catch (error: any) {
      toast({
        title: "Error fetching profiles",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfiles();
  }, [user]);

  const createProfile = async (profileData: Omit<ChildProfile, 'id' | 'caregiver_id' | 'created_at' | 'updated_at'>) => {
    if (!user) return { error: 'User not authenticated' };

    try {
      const { data, error } = await supabase
        .from('child_profiles')
        .insert({
          ...profileData,
          caregiver_id: user.id,
        })
        .select()
        .single();

      if (error) throw error;

      // Only add to profiles if it has a valid ID
      if (data && data.id && data.id.trim() !== '') {
        setProfiles(prev => [...prev, data]);
        toast({
          title: "Profile created",
          description: `${profileData.name}'s profile has been created successfully.`,
        });
      }

      return { data, error: null };
    } catch (error: any) {
      toast({
        title: "Error creating profile",
        description: error.message,
        variant: "destructive",
      });
      return { data: null, error };
    }
  };

  const updateProfile = async (id: string, updates: Partial<ChildProfile>) => {
    try {
      const { data, error } = await supabase
        .from('child_profiles')
        .update(updates)
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;

      // Only update if the returned data has a valid ID
      if (data && data.id && data.id.trim() !== '') {
        setProfiles(prev => prev.map(profile => 
          profile.id === id ? { ...profile, ...data } : profile
        ));

        toast({
          title: "Profile updated",
          description: "The profile has been updated successfully.",
        });
      }

      return { data, error: null };
    } catch (error: any) {
      toast({
        title: "Error updating profile",
        description: error.message,
        variant: "destructive",
      });
      return { data: null, error };
    }
  };

  const deleteProfile = async (id: string) => {
    try {
      const { error } = await supabase
        .from('child_profiles')
        .delete()
        .eq('id', id);

      if (error) throw error;

      setProfiles(prev => prev.filter(profile => profile.id !== id));
      toast({
        title: "Profile deleted",
        description: "The profile has been deleted successfully.",
      });

      return { error: null };
    } catch (error: any) {
      toast({
        title: "Error deleting profile",
        description: error.message,
        variant: "destructive",
      });
      return { error };
    }
  };

  return {
    profiles,
    loading,
    createProfile,
    updateProfile,
    deleteProfile,
    refetch: fetchProfiles,
  };
};

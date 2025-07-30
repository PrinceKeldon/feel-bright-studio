
import { useState, useEffect } from 'react';
import { useToast } from '@/components/ui/use-toast';

export interface LocalChildProfile {
  id: string;
  name: string;
  age: number;
  avatar: string;
  created_at: string;
  favorite_activities: string[];
}

const STORAGE_KEY = 'wonderwiz_local_child_profile';

export const useLocalChildProfile = () => {
  const [localProfile, setLocalProfile] = useState<LocalChildProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    const loadProfile = () => {
      try {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
          const parsed = JSON.parse(stored);
          // Ensure backward compatibility by adding missing fields
          const profile: LocalChildProfile = {
            id: parsed.id || `local_${Date.now()}`,
            name: parsed.name || '',
            age: parsed.age || 5,
            avatar: parsed.avatar || 'bear',
            created_at: parsed.created_at || new Date().toISOString(),
            favorite_activities: parsed.favorite_activities || []
          };
          setLocalProfile(profile);
        }
      } catch (error) {
        console.error('Error parsing local child profile:', error);
        localStorage.removeItem(STORAGE_KEY);
        toast({
          title: "Profile data error",
          description: "Local profile data was corrupted and has been reset.",
          variant: "destructive",
        });
      } finally {
        setLoading(false);
      }
    };

    loadProfile();
  }, [toast]);

  const createLocalProfile = (profile: Omit<LocalChildProfile, 'id' | 'created_at' | 'favorite_activities'>) => {
    const newProfile: LocalChildProfile = {
      id: `local_${Date.now()}`,
      created_at: new Date().toISOString(),
      favorite_activities: [],
      ...profile
    };
    
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newProfile));
      setLocalProfile(newProfile);
      toast({
        title: "Profile created! ✨",
        description: `${newProfile.name}'s local profile has been created.`,
      });
      return newProfile;
    } catch (error) {
      console.error('Error saving local profile:', error);
      toast({
        title: "Save error",
        description: "Failed to save profile locally.",
        variant: "destructive",
      });
      return null;
    }
  };

  const updateLocalProfile = (updates: Partial<LocalChildProfile>) => {
    if (!localProfile) return null;
    
    const updatedProfile = { ...localProfile, ...updates };
    
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedProfile));
      setLocalProfile(updatedProfile);
      toast({
        title: "Profile updated! 🎉",
        description: "Local profile has been updated successfully.",
      });
      return updatedProfile;
    } catch (error) {
      console.error('Error updating local profile:', error);
      toast({
        title: "Update error",
        description: "Failed to update profile locally.",
        variant: "destructive",
      });
      return null;
    }
  };

  const clearLocalProfile = () => {
    try {
      localStorage.removeItem(STORAGE_KEY);
      setLocalProfile(null);
      toast({
        title: "Profile cleared",
        description: "Local profile has been removed.",
      });
    } catch (error) {
      console.error('Error clearing local profile:', error);
      toast({
        title: "Clear error",
        description: "Failed to clear local profile.",
        variant: "destructive",
      });
    }
  };

  const addFavoriteActivity = (activityId: string) => {
    if (!localProfile) return null;
    
    const currentFavorites = localProfile.favorite_activities || [];
    if (currentFavorites.includes(activityId)) return localProfile;
    
    const updatedFavorites = [...currentFavorites, activityId];
    return updateLocalProfile({ favorite_activities: updatedFavorites });
  };

  const removeFavoriteActivity = (activityId: string) => {
    if (!localProfile) return null;
    
    const currentFavorites = localProfile.favorite_activities || [];
    const updatedFavorites = currentFavorites.filter(id => id !== activityId);
    return updateLocalProfile({ favorite_activities: updatedFavorites });
  };

  return {
    localProfile,
    loading,
    createLocalProfile,
    updateLocalProfile,
    clearLocalProfile,
    addFavoriteActivity,
    removeFavoriteActivity,
    hasLocalProfile: !!localProfile
  };
};

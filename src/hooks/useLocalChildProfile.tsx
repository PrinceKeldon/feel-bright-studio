
import { useState, useEffect } from 'react';

export interface LocalChildProfile {
  id: string;
  name: string;
  age: number;
  avatar: string;
}

const STORAGE_KEY = 'wonderwiz_local_child_profile';

export const useLocalChildProfile = () => {
  const [localProfile, setLocalProfile] = useState<LocalChildProfile | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        setLocalProfile(JSON.parse(stored));
      } catch (error) {
        console.error('Error parsing local child profile:', error);
        localStorage.removeItem(STORAGE_KEY);
      }
    }
  }, []);

  const createLocalProfile = (profile: Omit<LocalChildProfile, 'id'>) => {
    const newProfile: LocalChildProfile = {
      id: `local_${Date.now()}`,
      ...profile
    };
    
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newProfile));
    setLocalProfile(newProfile);
    return newProfile;
  };

  const updateLocalProfile = (updates: Partial<LocalChildProfile>) => {
    if (!localProfile) return null;
    
    const updatedProfile = { ...localProfile, ...updates };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedProfile));
    setLocalProfile(updatedProfile);
    return updatedProfile;
  };

  const clearLocalProfile = () => {
    localStorage.removeItem(STORAGE_KEY);
    setLocalProfile(null);
  };

  return {
    localProfile,
    createLocalProfile,
    updateLocalProfile,
    clearLocalProfile,
    hasLocalProfile: !!localProfile
  };
};

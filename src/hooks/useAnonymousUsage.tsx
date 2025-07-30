
import { useState, useEffect } from 'react';

interface AnonymousUsage {
  promptsUsed: number;
  activitiesGenerated: number;
  lastActivity: string;
  firstVisit: string;
}

export const useAnonymousUsage = () => {
  const [usage, setUsage] = useState<AnonymousUsage>(() => {
    const stored = localStorage.getItem('wonderwiz_anonymous_usage');
    if (stored) {
      return JSON.parse(stored);
    }
    return {
      promptsUsed: 0,
      activitiesGenerated: 0,
      lastActivity: new Date().toISOString(),
      firstVisit: new Date().toISOString(),
    };
  });

  useEffect(() => {
    localStorage.setItem('wonderwiz_anonymous_usage', JSON.stringify(usage));
  }, [usage]);

  const incrementPrompts = () => {
    setUsage(prev => ({
      ...prev,
      promptsUsed: prev.promptsUsed + 1,
      lastActivity: new Date().toISOString(),
    }));
  };

  const incrementActivities = () => {
    setUsage(prev => ({
      ...prev,
      activitiesGenerated: prev.activitiesGenerated + 1,
      lastActivity: new Date().toISOString(),
    }));
  };

  const resetUsage = () => {
    const newUsage = {
      promptsUsed: 0,
      activitiesGenerated: 0,
      lastActivity: new Date().toISOString(),
      firstVisit: new Date().toISOString(),
    };
    setUsage(newUsage);
    localStorage.setItem('wonderwiz_anonymous_usage', JSON.stringify(newUsage));
  };

  const shouldShowSignupPrompt = () => {
    return usage.promptsUsed >= 2 || usage.activitiesGenerated >= 2;
  };

  const getDaysUsing = () => {
    const firstVisit = new Date(usage.firstVisit);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - firstVisit.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  return {
    usage,
    incrementPrompts,
    incrementActivities,
    resetUsage,
    shouldShowSignupPrompt,
    getDaysUsing,
  };
};

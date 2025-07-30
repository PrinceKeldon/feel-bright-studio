
import { useState, useEffect, useMemo } from 'react';
import { Activity } from './useActivities';

interface ActivitySelectionOptions {
  mood: string;
  subMoods: string[];
  childAge?: number;
  avoidRecentIds?: string[];
}

export const useIntelligentActivitySelection = (
  activities: Activity[],
  options: ActivitySelectionOptions
) => {
  const [selectedActivity, setSelectedActivity] = useState<Activity | null>(null);
  const [recentActivityIds, setRecentActivityIds] = useState<string[]>([]);

  // Filter and score activities based on sub-mood relevance
  const scoredActivities = useMemo(() => {
    if (!activities.length) return [];

    return activities
      .filter(activity => {
        // Age filtering if provided
        if (options.childAge) {
          const age = parseInt(activity.ageRange.split('-')[0]);
          const maxAge = parseInt(activity.ageRange.split('-')[1]);
          if (options.childAge < age || options.childAge > maxAge) {
            return false;
          }
        }
        return true;
      })
      .map(activity => {
        let score = 1; // Base score

        // Sub-mood matching - check if activity's sub_mood matches any user sub-moods
        if (options.subMoods.length > 0 && activity.tags) {
          const activitySubMoods = activity.tags.join(' ').toLowerCase();
          const userSubMoodsText = options.subMoods.join(' ').toLowerCase();
          
          // Check for keyword matches between user sub-moods and activity content
          const subMoodKeywords = [
            { keywords: ['miss', 'lonely', 'alone'], boost: 3 },
            { keywords: ['disappointed', 'let down', 'upset'], boost: 3 },
            { keywords: ['hurt', 'sad', 'crying'], boost: 2.5 },
            { keywords: ['worried', 'nervous', 'anxious'], boost: 3 },
            { keywords: ['scared', 'frightened', 'afraid'], boost: 3 },
            { keywords: ['overwhelmed', 'too much', 'stressed'], boost: 2.5 },
            { keywords: ['stuck', 'can\'t do', 'difficult'], boost: 3 },
            { keywords: ['angry', 'mad', 'frustrated'], boost: 3 },
            { keywords: ['impatient', 'waiting', 'bored'], boost: 2.5 },
            { keywords: ['nothing to do', 'restless', 'boring'], boost: 2.5 },
            { keywords: ['excited', 'energetic', 'bouncy'], boost: 2 },
            { keywords: ['happy', 'joyful', 'celebrating'], boost: 2 },
            { keywords: ['proud', 'accomplished', 'achieved'], boost: 2 },
            { keywords: ['grateful', 'thankful', 'blessed'], boost: 2 }
          ];

          subMoodKeywords.forEach(({ keywords, boost }) => {
            if (keywords.some(keyword => 
              userSubMoodsText.includes(keyword) && 
              (activitySubMoods.includes(keyword) || 
               activity.title.toLowerCase().includes(keyword) ||
               activity.description.toLowerCase().includes(keyword) ||
               activity.emotionalGoal?.toLowerCase().includes(keyword))
            )) {
              score *= boost;
            }
          });
        }

        // Reduce score for recently shown activities
        if (recentActivityIds.includes(activity.id)) {
          score *= 0.3;
        }

        // Avoid activities that were specifically excluded
        if (options.avoidRecentIds?.includes(activity.id)) {
          score *= 0.1;
        }

        return { activity, score };
      })
      .sort((a, b) => b.score - a.score);
  }, [activities, options, recentActivityIds]);

  // Select activity using weighted random selection from top scoring activities
  const selectActivity = () => {
    if (!scoredActivities.length) return null;

    // Take top 50% of scored activities for variety while maintaining relevance
    const topActivities = scoredActivities.slice(0, Math.max(1, Math.ceil(scoredActivities.length * 0.5)));
    
    // Weighted random selection
    const totalScore = topActivities.reduce((sum, item) => sum + item.score, 0);
    let random = Math.random() * totalScore;
    
    for (const item of topActivities) {
      random -= item.score;
      if (random <= 0) {
        return item.activity;
      }
    }
    
    // Fallback to first activity
    return topActivities[0]?.activity || null;
  };

  // Initialize with first activity
  useEffect(() => {
    if (scoredActivities.length > 0 && !selectedActivity) {
      const activity = selectActivity();
      if (activity) {
        setSelectedActivity(activity);
        setRecentActivityIds(prev => [activity.id, ...prev.slice(0, 4)]); // Keep last 5
      }
    }
  }, [scoredActivities.length, selectedActivity]);

  const generateNewActivity = () => {
    const newActivity = selectActivity();
    if (newActivity && newActivity.id !== selectedActivity?.id) {
      setSelectedActivity(newActivity);
      setRecentActivityIds(prev => [newActivity.id, ...prev.slice(0, 4)]);
      return true;
    }
    return false;
  };

  const canGenerateNew = scoredActivities.length > 1;
  const availableCount = scoredActivities.length;

  return {
    selectedActivity,
    generateNewActivity,
    canGenerateNew,
    availableCount,
    activityScore: scoredActivities.find(item => item.activity.id === selectedActivity?.id)?.score || 0
  };
};

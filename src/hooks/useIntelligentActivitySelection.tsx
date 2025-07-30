
import { useState, useEffect, useMemo } from 'react';
import { Activity } from './useActivities';

interface SelectionOptions {
  mood: string;
  subMoods: string[];
  childAge?: number;
  previousActivityIds?: string[];
}

interface ActivityScore {
  activity: Activity;
  score: number;
  reasons: string[];
}

export const useIntelligentActivitySelection = (
  activities: Activity[],
  options: SelectionOptions
) => {
  const [selectedActivityId, setSelectedActivityId] = useState<string | null>(null);
  const [viewedActivityIds, setViewedActivityIds] = useState<Set<string>>(new Set());
  
  // Enhanced scoring algorithm that considers sub-moods more precisely
  const scoredActivities = useMemo(() => {
    if (!activities.length) return [];
    
    const scored: ActivityScore[] = activities.map(activity => {
      let score = 0;
      const reasons: string[] = [];
      
      // Base mood match (required)
      const activityMoodMatch = activity.tags.some(tag => 
        tag.toLowerCase().includes(options.mood.toLowerCase())
      );
      if (!activityMoodMatch) {
        return { activity, score: 0, reasons: ['No mood match'] };
      }
      score += 10;
      reasons.push('Mood match');
      
      // Enhanced sub-mood matching - check against activity's sub_mood field from database
      if (options.subMoods.length > 0) {
        // Get sub-mood from database (stored in database activity)
        const dbActivity = activities.find(a => a.id === activity.id);
        const activitySubMood = dbActivity ? String(dbActivity.tags.find(tag => 
          options.subMoods.some(subMood => 
            tag.toLowerCase().includes(subMood.toLowerCase()) ||
            subMood.toLowerCase().includes(tag.toLowerCase())
          )
        ) || '') : '';
        
        // Direct sub-mood match gets highest bonus
        const directSubMoodMatch = options.subMoods.some(subMood =>
          activity.tags.some(tag => 
            tag.toLowerCase().includes(subMood.toLowerCase()) ||
            subMood.toLowerCase().includes(tag.toLowerCase())
          )
        );
        
        if (directSubMoodMatch) {
          score += 50; // High bonus for direct sub-mood match
          reasons.push('Direct sub-mood match');
        }
        
        // Check for semantic sub-mood matches
        const semanticMatches = options.subMoods.filter(subMood => {
          return activity.tags.some(tag => {
            const tagLower = tag.toLowerCase();
            const subMoodLower = subMood.toLowerCase();
            
            // Semantic matching for related concepts
            const semanticPairs = [
              ['excited', 'energetic'], ['nervous', 'worried'], ['angry', 'mad'],
              ['lonely', 'missing'], ['proud', 'accomplished'], ['grateful', 'thankful'],
              ['bored', 'restless'], ['scared', 'frightened'], ['disappointed', 'let down']
            ];
            
            return semanticPairs.some(pair => 
              (pair.includes(tagLower) && pair.includes(subMoodLower))
            );
          });
        });
        
        if (semanticMatches.length > 0) {
          score += 25 * semanticMatches.length;
          reasons.push(`Semantic sub-mood matches: ${semanticMatches.join(', ')}`);
        }
      }
      
      // Age appropriateness
      if (options.childAge) {
        const ageMatch = activity.ageRange === '5-10' || 
                        (activity.ageRange === '5-7' && options.childAge <= 7) ||
                        (activity.ageRange === '8-10' && options.childAge >= 8);
        if (ageMatch) {
          score += 15;
          reasons.push('Age appropriate');
        } else {
          score -= 5;
          reasons.push('Age mismatch');
        }
      }
      
      // Variety bonus - penalize recently viewed activities
      if (viewedActivityIds.has(activity.id)) {
        score -= 30;
        reasons.push('Recently viewed');
      }
      
      // Difficulty variety
      if (activity.difficulty === 'easy') score += 5;
      if (activity.difficulty === 'medium') score += 3;
      if (activity.difficulty === 'hard') score += 1;
      
      // Category variety bonus
      if (activity.category === 'creative') score += 8;
      if (activity.category === 'physical') score += 6;
      if (activity.category === 'mindful') score += 10;
      if (activity.category === 'outdoor') score += 7;
      if (activity.category === 'indoor') score += 4;
      
      // Duration preference
      const duration = parseInt(activity.estimatedTime);
      if (duration >= 15 && duration <= 30) score += 5; // Sweet spot
      if (duration > 45) score -= 3; // Too long
      
      return { activity, score, reasons };
    });
    
    // Sort by score descending
    return scored
      .filter(item => item.score > 0)
      .sort((a, b) => b.score - a.score);
  }, [activities, options, viewedActivityIds]);
  
  // Get current selected activity
  const selectedActivity = useMemo(() => {
    if (!selectedActivityId && scoredActivities.length > 0) {
      // Select best scoring activity for initial load
      return scoredActivities[0].activity;
    }
    return scoredActivities.find(item => item.activity.id === selectedActivityId)?.activity || null;
  }, [selectedActivityId, scoredActivities]);
  
  // Generate new activity with weighted random selection from top candidates
  const generateNewActivity = () => {
    if (scoredActivities.length === 0) return false;
    
    // Get top 5 candidates or all if fewer than 5
    const candidates = scoredActivities.slice(0, Math.min(5, scoredActivities.length));
    
    // Filter out already viewed activities if possible
    const unviewedCandidates = candidates.filter(item => !viewedActivityIds.has(item.activity.id));
    const finalCandidates = unviewedCandidates.length > 0 ? unviewedCandidates : candidates;
    
    if (finalCandidates.length === 0) return false;
    
    // Weighted random selection based on scores
    const totalScore = finalCandidates.reduce((sum, item) => sum + Math.max(item.score, 1), 0);
    let random = Math.random() * totalScore;
    
    for (const candidate of finalCandidates) {
      random -= Math.max(candidate.score, 1);
      if (random <= 0) {
        const newActivityId = candidate.activity.id;
        setSelectedActivityId(newActivityId);
        setViewedActivityIds(prev => new Set([...prev, newActivityId]));
        
        console.log('Selected activity:', {
          title: candidate.activity.title,
          score: candidate.score,
          reasons: candidate.reasons,
          subMoods: options.subMoods,
          tags: candidate.activity.tags
        });
        
        return true;
      }
    }
    
    return false;
  };
  
  // Initialize with first activity
  useEffect(() => {
    if (!selectedActivityId && scoredActivities.length > 0) {
      const firstActivity = scoredActivities[0];
      setSelectedActivityId(firstActivity.activity.id);
      setViewedActivityIds(prev => new Set([...prev, firstActivity.activity.id]));
      
      console.log('Initial activity selected:', {
        title: firstActivity.activity.title,
        score: firstActivity.score,
        reasons: firstActivity.reasons
      });
    }
  }, [scoredActivities, selectedActivityId]);
  
  // Check if more activities are available
  const canGenerateNew = scoredActivities.length > 1;
  const availableCount = scoredActivities.length;
  
  // Get activity score for debugging
  const activityScore = selectedActivity 
    ? scoredActivities.find(item => item.activity.id === selectedActivity.id)?.score || 0
    : 0;
  
  return {
    selectedActivity,
    generateNewActivity,
    canGenerateNew,
    availableCount,
    activityScore,
    scoredActivities: scoredActivities.slice(0, 5) // For debugging
  };
};

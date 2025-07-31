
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

// Enhanced semantic mapping for better mood-to-tag matching
const SEMANTIC_MOOD_MAPPING = {
  // Anxious mood mappings
  'anxious': ['anxiety', 'nervous', 'worried', 'stress', 'calm', 'relax', 'breathing', 'mindful'],
  'worried': ['anxiety', 'nervous', 'anxious', 'stress', 'calm', 'worry'],
  'nervous': ['anxiety', 'anxious', 'worried', 'calm', 'confidence'],
  'overwhelmed': ['stress', 'calm', 'organize', 'simple', 'breathing'],
  
  // Sad mood mappings
  'sad': ['comfort', 'gentle', 'soothing', 'creative', 'express', 'art', 'music'],
  'lonely': ['connection', 'social', 'community', 'friend', 'together'],
  'disappointed': ['comfort', 'gentle', 'understanding', 'hope'],
  'missing someone': ['memory', 'connection', 'love', 'comfort', 'art'],
  
  // Happy mood mappings
  'happy': ['joy', 'fun', 'celebrate', 'energy', 'creative', 'play'],
  'excited': ['energy', 'adventure', 'fun', 'active', 'explore'],
  'proud': ['celebrate', 'achievement', 'confidence', 'share'],
  'grateful': ['thankful', 'appreciation', 'mindful', 'reflect'],
  
  // Frustrated mood mappings
  'frustrated': ['calm', 'patience', 'problem-solving', 'release', 'physical'],
  'stuck': ['problem-solving', 'creative', 'perspective', 'movement'],
  'impatient': ['calm', 'patience', 'mindful', 'breathing'],
  
  // Angry mood mappings
  'angry': ['calm', 'release', 'physical', 'breathing', 'expression'],
  'mad': ['calm', 'release', 'physical', 'expression'],
  'annoyed': ['calm', 'patience', 'perspective'],
  
  // Bored mood mappings
  'bored': ['creative', 'explore', 'adventure', 'learn', 'discover', 'fun'],
  'restless': ['movement', 'physical', 'adventure', 'energy'],
  'uninspired': ['creative', 'art', 'imagination', 'explore'],
  
  // Scared mood mappings
  'scared': ['comfort', 'safe', 'courage', 'calm', 'brave'],
  'afraid': ['comfort', 'safe', 'courage', 'calm'],
  'frightened': ['comfort', 'safe', 'calm', 'soothing']
};

// Enhanced sub-mood to concept mapping
const SUB_MOOD_CONCEPTS = {
  'about school': ['school', 'learning', 'confidence', 'preparation'],
  'about friends': ['friendship', 'social', 'communication', 'confidence'],
  'about family': ['family', 'communication', 'love', 'understanding'],
  'about the future': ['hope', 'planning', 'confidence', 'dreams'],
  'missing someone': ['memory', 'love', 'connection', 'comfort'],
  'feeling left out': ['belonging', 'friendship', 'confidence', 'social'],
  'things not going my way': ['patience', 'problem-solving', 'perspective', 'calm'],
  'when things are unfair': ['justice', 'fairness', 'expression', 'calm'],
  'wanting something': ['patience', 'gratitude', 'perspective', 'hope'],
  'need more energy': ['movement', 'physical', 'active', 'fun'],
  'need something new': ['creative', 'explore', 'adventure', 'discovery']
};

export const useIntelligentActivitySelection = (
  activities: Activity[],
  options: SelectionOptions
) => {
  const [selectedActivityId, setSelectedActivityId] = useState<string | null>(null);
  const [viewedActivityIds, setViewedActivityIds] = useState<Set<string>>(new Set());
  
  // Enhanced scoring algorithm with much more flexible matching
  const scoredActivities = useMemo(() => {
    if (!activities.length) return [];
    
    const scored: ActivityScore[] = activities.map(activity => {
      let score = 0;
      const reasons: string[] = [];
      
      // Convert all tags to lowercase for comparison
      const activityTags = activity.tags.map(tag => tag.toLowerCase());
      const mood = options.mood.toLowerCase();
      const subMoods = options.subMoods.map(sm => sm.toLowerCase());
      
      console.log('Scoring activity:', {
        title: activity.title,
        activityTags,
        mood,
        subMoods
      });
      
      // Base mood match - much more flexible
      let moodMatch = false;
      
      // 1. Direct mood match in tags
      if (activityTags.some(tag => tag.includes(mood) || mood.includes(tag))) {
        score += 15;
        moodMatch = true;
        reasons.push('Direct mood match');
      }
      
      // 2. Semantic mood match
      const semanticMoodTags = SEMANTIC_MOOD_MAPPING[mood] || [];
      const semanticMatches = semanticMoodTags.filter(semanticTag => 
        activityTags.some(tag => tag.includes(semanticTag.toLowerCase()) || semanticTag.toLowerCase().includes(tag))
      );
      
      if (semanticMatches.length > 0) {
        score += 10 + (semanticMatches.length * 3);
        moodMatch = true;
        reasons.push(`Semantic mood matches: ${semanticMatches.join(', ')}`);
      }
      
      // 3. Category-based mood matching (fallback)
      if (!moodMatch) {
        // If no direct/semantic match, give points for category alignment
        if ((mood === 'anxious' || mood === 'sad' || mood === 'scared') && activity.category === 'mindful') {
          score += 8;
          moodMatch = true;
          reasons.push('Category-based mood match (mindful for calming)');
        } else if ((mood === 'frustrated' || mood === 'angry') && activity.category === 'physical') {
          score += 8;
          moodMatch = true;
          reasons.push('Category-based mood match (physical for release)');
        } else if ((mood === 'bored' || mood === 'happy') && activity.category === 'creative') {
          score += 8;
          moodMatch = true;
          reasons.push('Category-based mood match (creative for engagement)');
        }
      }
      
      // If still no match, give minimal points to ensure some activities are shown
      if (!moodMatch) {
        score += 2;
        reasons.push('Fallback match');
      }
      
      // Enhanced sub-mood matching
      if (subMoods.length > 0) {
        subMoods.forEach(subMood => {
          // Direct sub-mood match in tags
          const directMatch = activityTags.some(tag => 
            tag.includes(subMood) || subMood.includes(tag)
          );
          
          if (directMatch) {
            score += 25;
            reasons.push(`Direct sub-mood match: ${subMood}`);
          } else {
            // Semantic sub-mood matching
            const conceptTags = SUB_MOOD_CONCEPTS[subMood] || [];
            const conceptMatches = conceptTags.filter(concept => 
              activityTags.some(tag => tag.includes(concept.toLowerCase()) || concept.toLowerCase().includes(tag))
            );
            
            if (conceptMatches.length > 0) {
              score += 15 * conceptMatches.length;
              reasons.push(`Concept matches for "${subMood}": ${conceptMatches.join(', ')}`);
            }
          }
        });
      }
      
      // Age appropriateness bonus
      if (options.childAge) {
        const ageMatch = activity.ageRange === '5-10' || 
                        (activity.ageRange === '5-7' && options.childAge <= 7) ||
                        (activity.ageRange === '8-10' && options.childAge >= 8);
        if (ageMatch) {
          score += 10;
          reasons.push('Age appropriate');
        }
      }
      
      // Variety bonus - penalize recently viewed activities
      if (viewedActivityIds.has(activity.id)) {
        score -= 20;
        reasons.push('Recently viewed penalty');
      }
      
      // Category and difficulty bonuses
      const categoryBonus = {
        'mindful': 8,
        'creative': 6,
        'physical': 5,
        'outdoor': 4,
        'indoor': 3
      };
      score += categoryBonus[activity.category] || 3;
      
      const difficultyBonus = { 'easy': 5, 'medium': 3, 'hard': 1 };
      score += difficultyBonus[activity.difficulty];
      
      // Duration preference (15-30 minutes is sweet spot)
      const duration = parseInt(activity.estimatedTime);
      if (duration >= 15 && duration <= 30) score += 5;
      if (duration > 45) score -= 3;
      
      console.log(`Activity "${activity.title}" scored ${score} points:`, reasons);
      
      return { activity, score, reasons };
    });
    
    // Sort by score descending and filter out very low scores
    const filtered = scored
      .filter(item => item.score >= 3) // Ensure some minimum relevance
      .sort((a, b) => b.score - a.score);
    
    console.log('Top scored activities:', filtered.slice(0, 3).map(item => ({
      title: item.activity.title,
      score: item.score,
      reasons: item.reasons
    })));
    
    return filtered;
  }, [activities, options, viewedActivityIds]);
  
  // Get current selected activity
  const selectedActivity = useMemo(() => {
    if (!selectedActivityId && scoredActivities.length > 0) {
      return scoredActivities[0].activity;
    }
    return scoredActivities.find(item => item.activity.id === selectedActivityId)?.activity || null;
  }, [selectedActivityId, scoredActivities]);
  
  // Generate new activity with weighted random selection
  const generateNewActivity = () => {
    if (scoredActivities.length === 0) return false;
    
    // Get top candidates (up to 5)
    const candidates = scoredActivities.slice(0, Math.min(5, scoredActivities.length));
    
    // Filter out viewed activities if possible
    const unviewedCandidates = candidates.filter(item => !viewedActivityIds.has(item.activity.id));
    const finalCandidates = unviewedCandidates.length > 0 ? unviewedCandidates : candidates;
    
    if (finalCandidates.length === 0) return false;
    
    // Weighted random selection
    const totalScore = finalCandidates.reduce((sum, item) => sum + Math.max(item.score, 1), 0);
    let random = Math.random() * totalScore;
    
    for (const candidate of finalCandidates) {
      random -= Math.max(candidate.score, 1);
      if (random <= 0) {
        const newActivityId = candidate.activity.id;
        setSelectedActivityId(newActivityId);
        setViewedActivityIds(prev => new Set([...prev, newActivityId]));
        
        console.log('Selected new activity:', {
          title: candidate.activity.title,
          score: candidate.score,
          reasons: candidate.reasons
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

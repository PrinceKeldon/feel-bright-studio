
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
  'need something new': ['creative', 'explore', 'adventure', 'discovery'],
  'i have too much energy': ['movement', 'physical', 'active', 'release', 'exercise'],
  'i can\'t stop worrying': ['calm', 'breathing', 'mindful', 'relax', 'anxiety'],
  'something made me cry': ['comfort', 'gentle', 'soothing', 'express', 'emotion'],
  'i need a challenge': ['problem-solving', 'creative', 'learn', 'skill', 'complex'],
  'i can\'t do something': ['patience', 'problem-solving', 'calm', 'perspective', 'help']
};

export const useIntelligentActivitySelection = (
  activities: Activity[],
  options: SelectionOptions
) => {
  const [selectedActivityIndex, setSelectedActivityIndex] = useState<number>(0);
  const [viewedActivityIds, setViewedActivityIds] = useState<Set<string>>(new Set());
  
  // Enhanced scoring algorithm with guaranteed activity delivery
  const scoredActivities = useMemo(() => {
    if (!activities.length) {
      console.log('No activities provided to scoring algorithm');
      return [];
    }
    
    console.log('Starting activity scoring with enhanced algorithm...', {
      totalActivities: activities.length,
      mood: options.mood,
      subMoods: options.subMoods,
      childAge: options.childAge
    });
    
    const scored: ActivityScore[] = activities.map(activity => {
      let score = 10; // Start with base score to ensure activities are always shown
      const reasons: string[] = ['Base score'];
      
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
      
      // Enhanced mood matching with guaranteed minimum score
      let moodMatch = false;
      
      // 1. Direct mood match in tags - highest priority
      const directMoodMatches = activityTags.filter(tag => 
        tag.includes(mood) || mood.includes(tag)
      );
      if (directMoodMatches.length > 0) {
        score += 25;
        moodMatch = true;
        reasons.push(`Direct mood matches: ${directMoodMatches.join(', ')}`);
      }
      
      // 2. Semantic mood match - second priority
      const semanticMoodTags = SEMANTIC_MOOD_MAPPING[mood] || [];
      const semanticMatches = semanticMoodTags.filter(semanticTag => 
        activityTags.some(tag => 
          tag.includes(semanticTag.toLowerCase()) || 
          semanticTag.toLowerCase().includes(tag)
        )
      );
      
      if (semanticMatches.length > 0) {
        score += 15 + (semanticMatches.length * 5);
        moodMatch = true;
        reasons.push(`Semantic mood matches: ${semanticMatches.join(', ')}`);
      }
      
      // 3. Category-based mood matching - fallback but still valuable
      if (!moodMatch || score < 20) {
        if (['anxious', 'sad', 'scared'].includes(mood) && activity.category === 'mindful') {
          score += 12;
          moodMatch = true;
          reasons.push('Category match: mindful for calming moods');
        } else if (['frustrated', 'angry'].includes(mood) && activity.category === 'physical') {
          score += 12;
          moodMatch = true;
          reasons.push('Category match: physical for release');
        } else if (['bored', 'happy', 'excited'].includes(mood) && 
                   ['creative', 'outdoor'].includes(activity.category)) {
          score += 12;
          moodMatch = true;
          reasons.push('Category match: engaging activities for positive moods');
        }
      }
      
      // Enhanced sub-mood matching with better scoring
      if (subMoods.length > 0) {
        subMoods.forEach(subMood => {
          // Direct sub-mood match in tags
          const directSubMoodMatches = activityTags.filter(tag => 
            tag.includes(subMood) || subMood.includes(tag)
          );
          
          if (directSubMoodMatches.length > 0) {
            score += 30;
            reasons.push(`Direct sub-mood match: ${subMood} -> ${directSubMoodMatches.join(', ')}`);
          } else {
            // Semantic sub-mood matching
            const conceptTags = SUB_MOOD_CONCEPTS[subMood] || [];
            const conceptMatches = conceptTags.filter(concept => 
              activityTags.some(tag => 
                tag.includes(concept.toLowerCase()) || 
                concept.toLowerCase().includes(tag)
              )
            );
            
            if (conceptMatches.length > 0) {
              score += 20 + (conceptMatches.length * 3);
              reasons.push(`Sub-mood concept matches for "${subMood}": ${conceptMatches.join(', ')}`);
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
          score += 8;
          reasons.push('Age appropriate');
        }
      }
      
      // Variety bonus - encourage trying new activities
      if (viewedActivityIds.has(activity.id)) {
        score -= 15; // Reduced penalty to ensure activities still show
        reasons.push('Recently viewed penalty (reduced)');
      }
      
      // Category and difficulty bonuses
      const categoryBonus = {
        'mindful': 6,
        'creative': 5,
        'physical': 4,
        'outdoor': 4,
        'indoor': 3
      };
      score += categoryBonus[activity.category] || 3;
      reasons.push(`Category bonus: ${activity.category}`);
      
      const difficultyBonus = { 'easy': 4, 'medium': 3, 'hard': 2 };
      score += difficultyBonus[activity.difficulty];
      reasons.push(`Difficulty bonus: ${activity.difficulty}`);
      
      // Duration preference (shorter activities preferred for better engagement)
      const duration = parseInt(activity.estimatedTime);
      if (duration >= 10 && duration <= 25) {
        score += 3;
        reasons.push('Optimal duration');
      }
      if (duration > 45) {
        score -= 2;
        reasons.push('Long duration penalty');
      }
      
      console.log(`Activity "${activity.title}" scored ${score} points:`, reasons);
      
      return { activity, score, reasons };
    });
    
    // Sort by score descending - removed minimum score filter to guarantee activities
    const sorted = scored.sort((a, b) => b.score - a.score);
    
    console.log('Activity scoring complete:', {
      totalActivities: sorted.length,
      topActivities: sorted.slice(0, 3).map(item => ({
        title: item.activity.title,
        score: item.score,
        topReasons: item.reasons.slice(0, 3)
      })),
      lowestScore: sorted[sorted.length - 1]?.score || 0,
      averageScore: sorted.reduce((sum, item) => sum + item.score, 0) / sorted.length
    });
    
    return sorted;
  }, [activities, options, viewedActivityIds]);
  
  // Simplified selected activity logic - always return the activity at the current index
  const selectedActivity = useMemo(() => {
    if (scoredActivities.length === 0) {
      console.log('No scored activities available, returning null');
      return null;
    }
    
    const activity = scoredActivities[selectedActivityIndex]?.activity || scoredActivities[0]?.activity;
    console.log('Selected activity:', {
      title: activity?.title,
      index: selectedActivityIndex,
      totalAvailable: scoredActivities.length
    });
    
    return activity;
  }, [scoredActivities, selectedActivityIndex]);
  
  // Generate new activity with improved selection logic
  const generateNewActivity = () => {
    if (scoredActivities.length === 0) {
      console.warn('No scored activities available for generation');
      return false;
    }
    
    // Get candidates, prioritizing unviewed activities
    const unviewedIndices = scoredActivities
      .map((item, index) => ({ item, index }))
      .filter(({ item }) => !viewedActivityIds.has(item.activity.id))
      .map(({ index }) => index);
    
    const availableIndices = unviewedIndices.length > 0 ? unviewedIndices : 
      scoredActivities.map((_, index) => index);
    
    if (availableIndices.length === 0) {
      console.warn('No available indices for selection');
      return false;
    }
    
    // Remove current index from available options if there are other choices
    const otherIndices = availableIndices.filter(index => index !== selectedActivityIndex);
    const finalIndices = otherIndices.length > 0 ? otherIndices : availableIndices;
    
    // Take top candidates for weighted selection (limit to 5)
    const topIndices = finalIndices.slice(0, Math.min(5, finalIndices.length));
    
    // Weighted random selection favoring higher scores
    const topCandidates = topIndices.map(index => scoredActivities[index]);
    const totalScore = topCandidates.reduce((sum, item) => sum + Math.max(item.score, 1), 0);
    let random = Math.random() * totalScore;
    
    for (let i = 0; i < topCandidates.length; i++) {
      const candidate = topCandidates[i];
      random -= Math.max(candidate.score, 1);
      if (random <= 0) {
        const newIndex = topIndices[i];
        setSelectedActivityIndex(newIndex);
        setViewedActivityIds(prev => new Set([...prev, candidate.activity.id]));
        
        console.log('Selected new activity:', {
          title: candidate.activity.title,
          index: newIndex,
          score: candidate.score,
          reasons: candidate.reasons.slice(0, 3),
          totalViewed: viewedActivityIds.size + 1
        });
        
        return true;
      }
    }
    
    // Fallback - just select the first candidate
    const fallbackIndex = topIndices[0];
    const fallbackCandidate = scoredActivities[fallbackIndex];
    setSelectedActivityIndex(fallbackIndex);
    setViewedActivityIds(prev => new Set([...prev, fallbackCandidate.activity.id]));
    
    console.log('Fallback activity selected:', {
      title: fallbackCandidate.activity.title,
      index: fallbackIndex,
      score: fallbackCandidate.score
    });
    
    return true;
  };
  
  // Initialize viewed activities when first activity is shown
  useEffect(() => {
    if (selectedActivity && !viewedActivityIds.has(selectedActivity.id)) {
      setViewedActivityIds(prev => new Set([...prev, selectedActivity.id]));
      console.log('Added initial activity to viewed list:', selectedActivity.title);
    }
  }, [selectedActivity, viewedActivityIds]);
  
  // Check if more activities are available
  const canGenerateNew = scoredActivities.length > 1;
  const availableCount = scoredActivities.length;
  
  // Get activity score for debugging
  const activityScore = selectedActivity 
    ? scoredActivities.find(item => item.activity.id === selectedActivity.id)?.score || 0
    : 0;
  
  console.log('Hook state summary:', {
    selectedActivity: selectedActivity?.title || 'null',
    selectedActivityIndex,
    totalScoredActivities: scoredActivities.length,
    canGenerateNew,
    activityScore,
    viewedCount: viewedActivityIds.size
  });
  
  return {
    selectedActivity,
    generateNewActivity,
    canGenerateNew,
    availableCount,
    activityScore,
    scoredActivities: scoredActivities.slice(0, 5) // For debugging
  };
};

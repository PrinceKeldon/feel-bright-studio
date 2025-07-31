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

interface SessionMemory {
  viewedActivityIds: Set<string>;
  categoryUsage: Record<string, number>;
  moodCrossings: number;
  lastViewedCategories: string[];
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

// Enhanced sub-mood to concept mapping with exclusivity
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

// Sub-mood exclusive activities that should only appear for specific sub-moods
const SUB_MOOD_EXCLUSIVE_TAGS = {
  'i need a challenge': ['challenge', 'difficult', 'complex', 'puzzle'],
  'i have too much energy': ['high-energy', 'intense', 'vigorous', 'active'],
  'i can\'t stop worrying': ['worry-specific', 'anxiety-relief', 'calm-mind'],
  'need something new': ['novelty', 'unique', 'experimental', 'discovery']
};

export const useIntelligentActivitySelection = (
  activities: Activity[],
  options: SelectionOptions
) => {
  const [selectedActivityIndex, setSelectedActivityIndex] = useState<number>(0);
  const [sessionMemory, setSessionMemory] = useState<SessionMemory>(() => ({
    viewedActivityIds: new Set(),
    categoryUsage: {},
    moodCrossings: 0,
    lastViewedCategories: []
  }));
  
  // Enhanced scoring algorithm with diversity focus
  const scoredActivities = useMemo(() => {
    if (!activities.length) {
      console.log('No activities provided to diversified scoring algorithm');
      return [];
    }
    
    console.log('Starting diversified activity scoring...', {
      totalActivities: activities.length,
      mood: options.mood,
      subMoods: options.subMoods,
      sessionMemory: {
        viewedCount: sessionMemory.viewedActivityIds.size,
        categoryUsage: sessionMemory.categoryUsage,
        lastCategories: sessionMemory.lastViewedCategories
      }
    });
    
    const scored: ActivityScore[] = activities.map(activity => {
      let score = 10; // Base score
      const reasons: string[] = ['Base score'];
      
      const activityTags = activity.tags.map(tag => tag.toLowerCase());
      const mood = options.mood.toLowerCase();
      const subMoods = options.subMoods.map(sm => sm.toLowerCase());
      
      // 1. Enhanced mood matching with diversity consideration
      let moodMatch = false;
      
      // Direct mood match - reduced slightly to allow for diversity
      const directMoodMatches = activityTags.filter(tag => 
        tag.includes(mood) || mood.includes(tag)
      );
      if (directMoodMatches.length > 0) {
        score += 20; // Reduced from 25
        moodMatch = true;
        reasons.push(`Direct mood matches: ${directMoodMatches.join(', ')}`);
      }
      
      // Semantic mood match
      const semanticMoodTags = SEMANTIC_MOOD_MAPPING[mood] || [];
      const semanticMatches = semanticMoodTags.filter(semanticTag => 
        activityTags.some(tag => 
          tag.includes(semanticTag.toLowerCase()) || 
          semanticTag.toLowerCase().includes(tag)
        )
      );
      
      if (semanticMatches.length > 0) {
        score += 12 + (semanticMatches.length * 3); // Reduced bonus
        moodMatch = true;
        reasons.push(`Semantic mood matches: ${semanticMatches.join(', ')}`);
      }
      
      // 2. Enhanced sub-mood matching with exclusivity
      if (subMoods.length > 0) {
        subMoods.forEach(subMood => {
          // Check for exclusive sub-mood activities first
          const exclusiveTags = SUB_MOOD_EXCLUSIVE_TAGS[subMood] || [];
          const exclusiveMatches = exclusiveTags.filter(tag => 
            activityTags.some(activityTag => activityTag.includes(tag.toLowerCase()))
          );
          
          if (exclusiveMatches.length > 0) {
            score += 40; // High bonus for exclusive matches
            reasons.push(`Exclusive sub-mood match for "${subMood}": ${exclusiveMatches.join(', ')}`);
          } else {
            // Regular sub-mood concept matching
            const conceptTags = SUB_MOOD_CONCEPTS[subMood] || [];
            const conceptMatches = conceptTags.filter(concept => 
              activityTags.some(tag => 
                tag.includes(concept.toLowerCase()) || 
                concept.toLowerCase().includes(tag)
              )
            );
            
            if (conceptMatches.length > 0) {
              score += 15 + (conceptMatches.length * 2); // Reduced bonus
              reasons.push(`Sub-mood concept matches for "${subMood}": ${conceptMatches.join(', ')}`);
            }
          }
        });
      }
      
      // 3. ENHANCED DIVERSITY BONUSES
      
      // Recently viewed penalty (increased)
      if (sessionMemory.viewedActivityIds.has(activity.id)) {
        score -= 30; // Increased from -15
        reasons.push('Recently viewed penalty (increased)');
      }
      
      // Category diversity bonus
      const categoryUsageCount = sessionMemory.categoryUsage[activity.category] || 0;
      if (categoryUsageCount === 0) {
        score += 15;
        reasons.push('New category bonus');
      } else if (categoryUsageCount >= 3) {
        score -= 10;
        reasons.push('Overused category penalty');
      }
      
      // Last viewed categories diversity
      if (!sessionMemory.lastViewedCategories.includes(activity.category)) {
        score += 8;
        reasons.push('Category variety bonus');
      }
      
      // 4. Randomization factor for tie-breaking
      const randomFactor = Math.random() * 5; // 0-5 points
      score += randomFactor;
      reasons.push(`Random tie-breaker: +${randomFactor.toFixed(1)}`);
      
      // 5. Age appropriateness
      if (options.childAge) {
        const ageMatch = activity.ageRange === '5-10' || 
                        (activity.ageRange === '5-7' && options.childAge <= 7) ||
                        (activity.ageRange === '8-10' && options.childAge >= 8);
        if (ageMatch) {
          score += 6;
          reasons.push('Age appropriate');
        }
      }
      
      // 6. Base category and difficulty bonuses (reduced)
      const categoryBonus = {
        'mindful': 4,
        'creative': 4,
        'physical': 3,
        'outdoor': 3,
        'indoor': 2
      };
      score += categoryBonus[activity.category] || 2;
      reasons.push(`Category bonus: ${activity.category}`);
      
      const difficultyBonus = { 'easy': 3, 'medium': 2, 'hard': 1 };
      score += difficultyBonus[activity.difficulty];
      reasons.push(`Difficulty bonus: ${activity.difficulty}`);
      
      // 7. Duration optimization
      const duration = parseInt(activity.estimatedTime);
      if (duration >= 10 && duration <= 25) {
        score += 2;
        reasons.push('Optimal duration');
      }
      if (duration > 45) {
        score -= 3;
        reasons.push('Long duration penalty');
      }
      
      console.log(`Diversified scoring - "${activity.title}" scored ${score} points:`, reasons);
      
      return { activity, score, reasons };
    });
    
    // Sort by score with some randomization for similar scores
    const sorted = scored.sort((a, b) => {
      const scoreDiff = b.score - a.score;
      // If scores are very close (within 3 points), add some randomization
      if (Math.abs(scoreDiff) < 3) {
        return Math.random() - 0.5;
      }
      return scoreDiff;
    });
    
    console.log('Diversified activity scoring complete:', {
      totalActivities: sorted.length,
      topActivities: sorted.slice(0, 5).map(item => ({
        title: item.activity.title,
        category: item.activity.category,
        score: item.score,
        topReasons: item.reasons.slice(0, 3)
      })),
      categoryDistribution: sorted.slice(0, 10).reduce((acc, item) => {
        acc[item.activity.category] = (acc[item.activity.category] || 0) + 1;
        return acc;
      }, {} as Record<string, number>)
    });
    
    return sorted;
  }, [activities, options, sessionMemory]);
  
  // Selected activity logic remains the same
  const selectedActivity = useMemo(() => {
    if (scoredActivities.length === 0) {
      console.log('No scored activities available, returning null');
      return null;
    }
    
    const activity = scoredActivities[selectedActivityIndex]?.activity || scoredActivities[0]?.activity;
    console.log('Selected activity with diversity:', {
      title: activity?.title,
      category: activity?.category,
      index: selectedActivityIndex,
      totalAvailable: scoredActivities.length
    });
    
    return activity;
  }, [scoredActivities, selectedActivityIndex]);
  
  // Enhanced activity generation with session memory updates
  const generateNewActivity = () => {
    if (scoredActivities.length === 0) {
      console.warn('No scored activities available for generation');
      return false;
    }
    
    // Get candidates that haven't been viewed in this session
    const unviewedIndices = scoredActivities
      .map((item, index) => ({ item, index }))
      .filter(({ item }) => !sessionMemory.viewedActivityIds.has(item.activity.id))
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
    
    // Enhanced selection with diversity preference
    const topIndices = finalIndices.slice(0, Math.min(8, finalIndices.length)); // Increased candidates
    const selectedIndex = topIndices[Math.floor(Math.random() * Math.min(3, topIndices.length))]; // Select from top 3
    
    const selectedCandidate = scoredActivities[selectedIndex];
    setSelectedActivityIndex(selectedIndex);
    
    // Update session memory
    setSessionMemory(prev => ({
      ...prev,
      viewedActivityIds: new Set([...prev.viewedActivityIds, selectedCandidate.activity.id]),
      categoryUsage: {
        ...prev.categoryUsage,
        [selectedCandidate.activity.category]: (prev.categoryUsage[selectedCandidate.activity.category] || 0) + 1
      },
      lastViewedCategories: [
        selectedCandidate.activity.category,
        ...prev.lastViewedCategories.slice(0, 4) // Keep last 5 categories
      ]
    }));
    
    console.log('Selected diversified activity:', {
      title: selectedCandidate.activity.title,
      category: selectedCandidate.activity.category,
      index: selectedIndex,
      score: selectedCandidate.score,
      sessionStats: {
        totalViewed: sessionMemory.viewedActivityIds.size + 1,
        categoryUsage: sessionMemory.categoryUsage
      }
    });
    
    return true;
  };
  
  // Initialize session memory when first activity is shown
  useEffect(() => {
    if (selectedActivity && !sessionMemory.viewedActivityIds.has(selectedActivity.id)) {
      setSessionMemory(prev => ({
        ...prev,
        viewedActivityIds: new Set([...prev.viewedActivityIds, selectedActivity.id]),
        categoryUsage: {
          ...prev.categoryUsage,
          [selectedActivity.category]: (prev.categoryUsage[selectedActivity.category] || 0) + 1
        },
        lastViewedCategories: [selectedActivity.category, ...prev.lastViewedCategories.slice(0, 4)]
      }));
      console.log('Added initial activity to session memory:', selectedActivity.title);
    }
  }, [selectedActivity, sessionMemory.viewedActivityIds]);
  
  // Check if more activities are available
  const canGenerateNew = scoredActivities.length > 1;
  const availableCount = scoredActivities.length;
  
  // Get activity score for debugging
  const activityScore = selectedActivity 
    ? scoredActivities.find(item => item.activity.id === selectedActivity.id)?.score || 0
    : 0;
  
  console.log('Diversified hook state summary:', {
    selectedActivity: selectedActivity?.title || 'null',
    selectedActivityCategory: selectedActivity?.category,
    selectedActivityIndex,
    totalScoredActivities: scoredActivities.length,
    canGenerateNew,
    activityScore,
    sessionMemory: {
      viewedCount: sessionMemory.viewedActivityIds.size,
      categoryUsage: sessionMemory.categoryUsage
    }
  });
  
  return {
    selectedActivity,
    generateNewActivity,
    canGenerateNew,
    availableCount,
    activityScore,
    scoredActivities: scoredActivities.slice(0, 5), // For debugging
    sessionStats: {
      viewedCount: sessionMemory.viewedActivityIds.size,
      categoryDistribution: sessionMemory.categoryUsage
    }
  };
};

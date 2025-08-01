
import { useState, useEffect, useMemo } from 'react';
import { Activity } from './useActivities';

interface SelectionOptions {
  mood: string;
  subMoods: string[];
  childAge?: number;
  previousActivityIds?: string[];
  forceDifferent?: boolean;
  weatherCondition?: 'sunny' | 'rainy' | 'windy' | 'cloudy';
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
  recentlyRejected: Set<string>;
  sessionStartTime: Date;
}

// Enhanced semantic mapping for better mood-to-tag matching
const SEMANTIC_MOOD_MAPPING = {
  'anxious': ['anxiety', 'nervous', 'worried', 'stress', 'calm', 'relax', 'breathing', 'mindful'],
  'worried': ['anxiety', 'nervous', 'anxious', 'stress', 'calm', 'worry'],
  'nervous': ['anxiety', 'anxious', 'worried', 'calm', 'confidence'],
  'overwhelmed': ['stress', 'calm', 'organize', 'simple', 'breathing'],
  'sad': ['comfort', 'gentle', 'soothing', 'creative', 'express', 'art', 'music'],
  'lonely': ['connection', 'social', 'community', 'friend', 'together'],
  'disappointed': ['comfort', 'gentle', 'understanding', 'hope'],
  'missing someone': ['memory', 'connection', 'love', 'comfort', 'art'],
  'happy': ['joy', 'fun', 'celebrate', 'energy', 'creative', 'play'],
  'excited': ['energy', 'adventure', 'fun', 'active', 'explore'],
  'proud': ['celebrate', 'achievement', 'confidence', 'share'],
  'grateful': ['thankful', 'appreciation', 'mindful', 'reflect'],
  'frustrated': ['calm', 'patience', 'problem-solving', 'release', 'physical'],
  'stuck': ['problem-solving', 'creative', 'perspective', 'movement'],
  'impatient': ['calm', 'patience', 'mindful', 'breathing'],
  'angry': ['calm', 'release', 'physical', 'breathing', 'expression'],
  'mad': ['calm', 'release', 'physical', 'expression'],
  'annoyed': ['calm', 'patience', 'perspective'],
  'bored': ['creative', 'explore', 'adventure', 'learn', 'discover', 'fun'],
  'restless': ['movement', 'physical', 'adventure', 'energy'],
  'uninspired': ['creative', 'art', 'imagination', 'explore'],
  'scared': ['comfort', 'safe', 'courage', 'calm', 'brave'],
  'afraid': ['comfort', 'safe', 'courage', 'calm'],
  'frightened': ['comfort', 'safe', 'calm', 'soothing']
};

// Weather-based activity preferences
const WEATHER_ACTIVITY_PREFERENCES = {
  'sunny': ['outdoor', 'physical', 'adventure', 'nature', 'exploration'],
  'rainy': ['indoor', 'creative', 'cozy', 'art', 'mindful'],
  'windy': ['outdoor', 'movement', 'flying', 'energy', 'dynamic'],
  'cloudy': ['gentle', 'contemplative', 'reading', 'quiet activities']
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
  'need something creative': ['art', 'creative', 'imagination', 'craft'],
  'i have too much energy': ['movement', 'physical', 'active', 'release', 'exercise'],
  'i can\'t stop worrying': ['calm', 'breathing', 'mindful', 'relax', 'anxiety'],
  'something made me cry': ['comfort', 'gentle', 'soothing', 'express', 'emotion'],
  'i need a challenge': ['problem-solving', 'creative', 'learn', 'skill', 'complex'],
  'i can\'t do something': ['patience', 'problem-solving', 'calm', 'perspective', 'help'],
  'restless': ['movement', 'adventure', 'exploration', 'physical'],
  'nothing to do': ['discovery', 'creative', 'explore', 'adventure'],
  'moody': ['understanding', 'expression', 'gentle', 'self-care']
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
    lastViewedCategories: [],
    recentlyRejected: new Set(),
    sessionStartTime: new Date()
  }));
  
  // Enhanced scoring algorithm with comprehensive diversity and weather considerations
  const scoredActivities = useMemo(() => {
    if (!activities.length) {
      console.log('No activities provided to enhanced scoring algorithm');
      return [];
    }
    
    console.log('Starting enhanced activity scoring with dynamic features...', {
      totalActivities: activities.length,
      mood: options.mood,
      subMoods: options.subMoods,
      forceDifferent: options.forceDifferent,
      weatherCondition: options.weatherCondition,
      sessionMemory: {
        viewedCount: sessionMemory.viewedActivityIds.size,
        rejectedCount: sessionMemory.recentlyRejected.size,
        categoryUsage: sessionMemory.categoryUsage
      }
    });
    
    const scored: ActivityScore[] = activities.map(activity => {
      let score = 15; // Increased base score
      const reasons: string[] = ['Enhanced base score'];
      
      const activityTags = activity.tags.map(tag => tag.toLowerCase());
      const mood = options.mood.toLowerCase();
      const subMoods = options.subMoods.map(sm => sm.toLowerCase());
      
      // 1. Mood matching with enhanced semantic understanding
      const directMoodMatches = activityTags.filter(tag => 
        tag.includes(mood) || mood.includes(tag)
      );
      if (directMoodMatches.length > 0) {
        score += 25;
        reasons.push(`Direct mood matches: ${directMoodMatches.join(', ')}`);
      }
      
      const semanticMoodTags = SEMANTIC_MOOD_MAPPING[mood] || [];
      const semanticMatches = semanticMoodTags.filter(semanticTag => 
        activityTags.some(tag => 
          tag.includes(semanticTag.toLowerCase()) || 
          semanticTag.toLowerCase().includes(tag)
        )
      );
      
      if (semanticMatches.length > 0) {
        score += 15 + (semanticMatches.length * 3);
        reasons.push(`Semantic mood matches: ${semanticMatches.join(', ')}`);
      }
      
      // 2. Enhanced sub-mood matching
      if (subMoods.length > 0) {
        subMoods.forEach(subMood => {
          const conceptTags = SUB_MOOD_CONCEPTS[subMood] || [];
          const conceptMatches = conceptTags.filter(concept => 
            activityTags.some(tag => 
              tag.includes(concept.toLowerCase()) || 
              concept.toLowerCase().includes(tag)
            )
          );
          
          if (conceptMatches.length > 0) {
            score += 18 + (conceptMatches.length * 4);
            reasons.push(`Sub-mood concept matches for "${subMood}": ${conceptMatches.join(', ')}`);
          }
        });
      }
      
      // 3. Weather-based activity preference
      if (options.weatherCondition) {
        const weatherPrefs = WEATHER_ACTIVITY_PREFERENCES[options.weatherCondition] || [];
        const weatherMatches = weatherPrefs.filter(pref => 
          activityTags.some(tag => tag.includes(pref.toLowerCase())) ||
          activity.category.toLowerCase().includes(pref) ||
          (options.weatherCondition === 'sunny' && activity.category === 'outdoor') ||
          (options.weatherCondition === 'rainy' && activity.category === 'indoor')
        );
        
        if (weatherMatches.length > 0) {
          score += 12;
          reasons.push(`Weather-appropriate for ${options.weatherCondition}: ${weatherMatches.join(', ')}`);
        }
      }
      
      // 4. FORCE DIFFERENT penalty/bonus system
      if (options.forceDifferent) {
        // Heavy penalty for recently viewed
        if (sessionMemory.viewedActivityIds.has(activity.id)) {
          score -= 40;
          reasons.push('Force different: recently viewed penalty');
        }
        
        // Penalty for recently rejected
        if (sessionMemory.recentlyRejected.has(activity.id)) {
          score -= 35;
          reasons.push('Force different: recently rejected penalty');
        }
        
        // Bonus for completely new categories
        if (!sessionMemory.categoryUsage[activity.category]) {
          score += 25;
          reasons.push('Force different: new category bonus');
        }
        
        // Bonus for outdoor activities if mostly indoor have been shown
        const indoorCount = sessionMemory.lastViewedCategories.filter(cat => cat === 'indoor').length;
        if (activity.category === 'outdoor' && indoorCount >= 2) {
          score += 20;
          reasons.push('Force different: outdoor variety bonus');
        }
      } else {
        // Normal diversity bonuses
        if (sessionMemory.viewedActivityIds.has(activity.id)) {
          score -= 25;
          reasons.push('Recently viewed penalty');
        }
        
        if (sessionMemory.recentlyRejected.has(activity.id)) {
          score -= 20;
          reasons.push('Recently rejected penalty');
        }
      }
      
      // 5. Category diversity management
      const categoryUsageCount = sessionMemory.categoryUsage[activity.category] || 0;
      if (categoryUsageCount === 0) {
        score += 15;
        reasons.push('New category exploration bonus');
      } else if (categoryUsageCount >= 3) {
        score -= 12;
        reasons.push('Overused category penalty');
      }
      
      // 6. Session time considerations
      const sessionDuration = new Date().getTime() - sessionMemory.sessionStartTime.getTime();
      const sessionMinutes = sessionDuration / (1000 * 60);
      
      if (sessionMinutes > 30) {
        // After 30 minutes, prefer higher energy activities
        if (activityTags.some(tag => ['physical', 'movement', 'active', 'energy'].includes(tag))) {
          score += 8;
          reasons.push('Long session: energy activity bonus');
        }
      }
      
      // 7. Age appropriateness with enhanced matching
      if (options.childAge) {
        const ageMatch = activity.ageRange === '5-10' || 
                        (activity.ageRange === '5-7' && options.childAge <= 7) ||
                        (activity.ageRange === '8-10' && options.childAge >= 8);
        if (ageMatch) {
          score += 8;
          reasons.push('Age appropriate match');
        }
        
        // Bonus for activities that stretch but don't overwhelm
        if (activity.ageRange === '8-10' && options.childAge === 7) {
          score += 4;
          reasons.push('Growth challenge bonus');
        }
      }
      
      // 8. Outdoor activity promotion
      if (activity.category === 'outdoor') {
        score += 6;
        reasons.push('Outdoor activity promotion bonus');
      }
      
      // 9. Enhanced randomization for tie-breaking and discovery
      const randomFactor = Math.random() * 8; // Increased randomization
      score += randomFactor;
      reasons.push(`Enhanced randomization: +${randomFactor.toFixed(1)}`);
      
      // 10. Duration optimization
      const duration = parseInt(activity.estimatedTime);
      if (duration >= 15 && duration <= 30) {
        score += 4;
        reasons.push('Optimal duration range');
      }
      if (duration > 60) {
        score -= 6;
        reasons.push('Long duration penalty');
      }
      
      console.log(`Enhanced scoring - "${activity.title}" (${activity.category}) scored ${score.toFixed(1)} points:`, reasons.slice(0, 5));
      
      return { activity, score, reasons };
    });
    
    // Enhanced sorting with smart randomization
    const sorted = scored.sort((a, b) => {
      const scoreDiff = b.score - a.score;
      // More randomization for closer scores when forcing different
      const randomThreshold = options.forceDifferent ? 8 : 4;
      if (Math.abs(scoreDiff) < randomThreshold) {
        return Math.random() - 0.5;
      }
      return scoreDiff;
    });
    
    console.log('Enhanced activity scoring complete:', {
      totalActivities: sorted.length,
      forceDifferent: options.forceDifferent,
      weatherCondition: options.weatherCondition,
      topActivities: sorted.slice(0, 8).map(item => ({
        title: item.activity.title,
        category: item.activity.category,
        score: item.score.toFixed(1),
        outdoor: item.activity.category === 'outdoor'
      })),
      categoryDistribution: sorted.slice(0, 12).reduce((acc, item) => {
        acc[item.activity.category] = (acc[item.activity.category] || 0) + 1;
        return acc;
      }, {} as Record<string, number>),
      outdoorCount: sorted.filter(item => item.activity.category === 'outdoor').length
    });
    
    return sorted;
  }, [activities, options, sessionMemory]);
  
  // Enhanced selected activity logic
  const selectedActivity = useMemo(() => {
    if (scoredActivities.length === 0) {
      console.log('No scored activities available');
      return null;
    }
    
    const activity = scoredActivities[selectedActivityIndex]?.activity || scoredActivities[0]?.activity;
    console.log('Selected enhanced activity:', {
      title: activity?.title,
      category: activity?.category,
      isOutdoor: activity?.category === 'outdoor',
      index: selectedActivityIndex,
      totalAvailable: scoredActivities.length
    });
    
    return activity;
  }, [scoredActivities, selectedActivityIndex]);
  
  // Enhanced activity generation with "something different" support
  const generateNewActivity = () => {
    if (scoredActivities.length === 0) {
      console.warn('No scored activities available for generation');
      return false;
    }
    
    // More aggressive filtering when forcing different
    let candidateIndices: number[];
    
    if (options.forceDifferent) {
      // Get truly different activities
      candidateIndices = scoredActivities
        .map((item, index) => ({ item, index }))
        .filter(({ item }) => 
          !sessionMemory.viewedActivityIds.has(item.activity.id) &&
          !sessionMemory.recentlyRejected.has(item.activity.id)
        )
        .map(({ index }) => index);
      
      // If no truly different activities, at least avoid recently viewed
      if (candidateIndices.length === 0) {
        candidateIndices = scoredActivities
          .map((item, index) => ({ item, index }))
          .filter(({ item }) => !sessionMemory.viewedActivityIds.has(item.activity.id))
          .map(({ index }) => index);
      }
    } else {
      // Normal filtering
      candidateIndices = scoredActivities
        .map((item, index) => ({ item, index }))
        .filter(({ item }) => !sessionMemory.viewedActivityIds.has(item.activity.id))
        .map(({ index }) => index);
    }
    
    // Fallback to all activities if needed
    if (candidateIndices.length === 0) {
      candidateIndices = scoredActivities.map((_, index) => index);
    }
    
    // Remove current index from options if there are alternatives
    const otherIndices = candidateIndices.filter(index => index !== selectedActivityIndex);
    const finalIndices = otherIndices.length > 0 ? otherIndices : candidateIndices;
    
    // Enhanced selection strategy
    const selectionPoolSize = options.forceDifferent ? 
      Math.min(12, finalIndices.length) : 
      Math.min(6, finalIndices.length);
    
    const topIndices = finalIndices.slice(0, selectionPoolSize);
    const selectedIndex = topIndices[Math.floor(Math.random() * Math.min(4, topIndices.length))];
    
    const selectedCandidate = scoredActivities[selectedIndex];
    setSelectedActivityIndex(selectedIndex);
    
    // Enhanced session memory updates
    setSessionMemory(prev => ({
      ...prev,
      viewedActivityIds: new Set([...prev.viewedActivityIds, selectedCandidate.activity.id]),
      categoryUsage: {
        ...prev.categoryUsage,
        [selectedCandidate.activity.category]: (prev.categoryUsage[selectedCandidate.activity.category] || 0) + 1
      },
      lastViewedCategories: [
        selectedCandidate.activity.category,
        ...prev.lastViewedCategories.slice(0, 6) // Keep more history
      ]
    }));
    
    console.log('Generated enhanced activity:', {
      title: selectedCandidate.activity.title,
      category: selectedCandidate.activity.category,
      isOutdoor: selectedCandidate.activity.category === 'outdoor',
      score: selectedCandidate.score.toFixed(1),
      forceDifferent: options.forceDifferent,
      weatherCondition: options.weatherCondition,
      selectionPoolSize
    });
    
    return true;
  };
  
  // New method to mark activity as rejected
  const rejectCurrentActivity = () => {
    if (selectedActivity) {
      setSessionMemory(prev => ({
        ...prev,
        recentlyRejected: new Set([...prev.recentlyRejected, selectedActivity.id])
      }));
      console.log('Marked activity as rejected:', selectedActivity.title);
    }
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
        lastViewedCategories: [selectedActivity.category, ...prev.lastViewedCategories.slice(0, 6)]
      }));
      console.log('Added initial enhanced activity to session memory:', selectedActivity.title);
    }
  }, [selectedActivity, sessionMemory.viewedActivityIds]);
  
  // Enhanced metrics
  const canGenerateNew = scoredActivities.length > 1;
  const availableCount = scoredActivities.length;
  const outdoorCount = scoredActivities.filter(item => item.activity.category === 'outdoor').length;
  const activityScore = selectedActivity 
    ? scoredActivities.find(item => item.activity.id === selectedActivity.id)?.score || 0
    : 0;
  
  console.log('Enhanced hook state summary:', {
    selectedActivity: selectedActivity?.title || 'null',
    selectedActivityCategory: selectedActivity?.category,
    isOutdoor: selectedActivity?.category === 'outdoor',
    selectedActivityIndex,
    totalScoredActivities: scoredActivities.length,
    outdoorActivitiesAvailable: outdoorCount,
    canGenerateNew,
    activityScore: activityScore.toFixed(1),
    forceDifferent: options.forceDifferent,
    weatherCondition: options.weatherCondition,
    sessionStats: {
      viewedCount: sessionMemory.viewedActivityIds.size,
      rejectedCount: sessionMemory.recentlyRejected.size,
      categoryDistribution: sessionMemory.categoryUsage
    }
  });
  
  return {
    selectedActivity,
    generateNewActivity,
    rejectCurrentActivity,
    canGenerateNew,
    availableCount,
    outdoorCount,
    activityScore: parseFloat(activityScore.toFixed(1)),
    scoredActivities: scoredActivities.slice(0, 8), // More for debugging
    sessionStats: {
      viewedCount: sessionMemory.viewedActivityIds.size,
      rejectedCount: sessionMemory.recentlyRejected.size,
      categoryDistribution: sessionMemory.categoryUsage,
      outdoorShown: sessionMemory.lastViewedCategories.filter(cat => cat === 'outdoor').length
    }
  };
};

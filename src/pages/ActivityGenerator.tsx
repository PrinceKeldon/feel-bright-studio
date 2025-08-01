
import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Loader2, ArrowLeft, BookOpen, Clock, Users, Heart, RefreshCw } from 'lucide-react';
import { useActivitiesByMood } from '@/hooks/useActivities';
import { useIntelligentActivitySelection } from '@/hooks/useIntelligentActivitySelection';
import { useLocalChildProfile } from '@/hooks/useLocalChildProfile';
import { useMoodLogs } from '@/hooks/useMoodLogs';
import { useActivityHistory } from '@/hooks/useActivityHistory';
import { useFavorites } from '@/hooks/useFavorites';
import { useToast } from '@/components/ui/use-toast';
import { ActivityVarietyControls } from '@/components/ActivityVarietyControls';
import ComprehensiveActivityCard from '@/components/ComprehensiveActivityCard';

export default function ActivityGenerator() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  
  // Get mood data from localStorage (set by MoodSelector)
  const moodData = JSON.parse(localStorage.getItem('moodData') || '{}');
  const { primaryMood: mood, subMoods = [] } = moodData;
  
  const { localProfile } = useLocalChildProfile();
  const { createMoodLog } = useMoodLogs();
  const { createHistoryEntry } = useActivityHistory();
  const { addToFavorites, removeFromFavorites, favorites } = useFavorites();
  
  // Enhanced state for dynamic features
  const [forceDifferent, setForceDifferent] = useState(false);
  const [weatherCondition, setWeatherCondition] = useState<'sunny' | 'rainy' | 'windy' | 'cloudy' | null>(null);
  const [isGeneratingNew, setIsGeneratingNew] = useState(false);
  
  const { data: activities, isLoading: activitiesLoading, error: activitiesError } = useActivitiesByMood(
    mood, 
    localProfile?.age
  );

  const {
    selectedActivity,
    generateNewActivity,
    rejectCurrentActivity,
    canGenerateNew,
    availableCount,
    outdoorCount,
    activityScore,
    sessionStats
  } = useIntelligentActivitySelection(activities, {
    mood,
    subMoods,
    childAge: localProfile?.age,
    forceDifferent,
    weatherCondition
  });

  const handleRequestDifferent = (shouldForceDifferent: boolean, weather?: string) => {
    setForceDifferent(shouldForceDifferent);
    if (weather) {
      setWeatherCondition(weather as 'sunny' | 'rainy' | 'windy' | 'cloudy');
    }
    
    setIsGeneratingNew(true);
    
    // Reject current activity if forcing different
    if (shouldForceDifferent && selectedActivity) {
      rejectCurrentActivity();
    }
    
    setTimeout(() => {
      const success = generateNewActivity();
      if (success && shouldForceDifferent) {
        toast({
          title: "Here's something different! ✨",
          description: "Found a fresh activity just for you",
        });
      }
      setIsGeneratingNew(false);
      setForceDifferent(false); // Reset after use
    }, 500);
  };

  const handleWeatherChange = (weather: 'sunny' | 'rainy' | 'windy' | 'cloudy' | null) => {
    setWeatherCondition(weather);
    if (weather) {
      setTimeout(() => {
        generateNewActivity();
        toast({
          title: `Perfect for a ${weather} day! 🌤️`,
          description: "Found activities that match your day",
        });
      }, 300);
    }
  };

  const handleTryAnother = () => {
    setIsGeneratingNew(true);
    setTimeout(() => {
      generateNewActivity();
      setIsGeneratingNew(false);
    }, 500);
  };

  useEffect(() => {
    if (!mood) {
      navigate('/mood-selector');
      return;
    }

    if (mood && localProfile && activities.length > 0) {
      createMoodLog({
        mood,
        sub_mood: subMoods.join(', '),
        child_profile_id: localProfile.id,
        intensity: 5,
        notes: `Generated activity suggestions for ${mood} mood`
      });
    }
  }, [mood, localProfile, activities.length, createMoodLog, navigate, subMoods]);

  if (!mood) {
    return null;
  }

  if (activitiesLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 flex items-center justify-center p-4">
        <Card className="p-8 text-center">
          <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4 text-purple-600" />
          <p className="text-lg font-medium text-purple-700">Finding the perfect activity for you...</p>
          <p className="text-sm text-purple-600 mt-2">This might take a moment</p>
        </Card>
      </div>
    );
  }

  if (activitiesError || !selectedActivity) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 flex items-center justify-center p-4">
        <Card className="p-8 text-center max-w-md">
          <div className="text-6xl mb-4">😔</div>
          <h2 className="text-xl font-bold text-gray-800 mb-2">Oops! No activities found</h2>
          <p className="text-gray-600 mb-6">
            We couldn't find activities for your mood right now. Let's try something else!
          </p>
          <Button onClick={() => navigate('/mood-selector')} className="w-full">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Choose Different Mood
          </Button>
        </Card>
      </div>
    );
  }

  const isFavorited = favorites.some(fav => fav.activity_id === selectedActivity.id);

  const handleFavorite = async () => {
    if (!localProfile) return;

    try {
      if (isFavorited) {
        await removeFromFavorites(localProfile.id, selectedActivity.id);
        toast({
          title: "Removed from favorites",
          description: "Activity removed from your favorites",
        });
      } else {
        await addToFavorites(localProfile.id, selectedActivity.id);
        toast({
          title: "Added to favorites! ⭐",
          description: "Activity saved to your favorites",
        });
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update favorites",
        variant: "destructive",
      });
    }
  };

  const handleComplete = async () => {
    if (!localProfile) return;
    
    try {
      await createHistoryEntry({
        activity_id: selectedActivity.id,
        activity_title: selectedActivity.title,
        child_profile_id: localProfile.id,
        mood_context: `${mood}${subMoods.length ? ` (${subMoods.join(', ')})` : ''}`,
        completed: true,
        duration_minutes: parseInt(selectedActivity.estimatedTime) || 20,
        rating: 5
      });
      
      toast({
        title: "Great job! 🎉",
        description: "Activity marked as complete",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to save activity completion",
        variant: "destructive",
      });
    }
  };

  const handleShuffle = () => {
    handleTryAnother();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
      <div className="container mx-auto px-4 py-8">
        {/* Enhanced Header */}
        <div className="flex items-center justify-between mb-6">
          <Button
            onClick={() => navigate('/mood-selector')}
            variant="outline"
            className="border-purple-300 hover:bg-purple-50"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Mood
          </Button>
          
          <div className="text-center">
            <h1 className="text-2xl font-bold text-purple-800 font-display">
              Perfect Activity for You! ✨
            </h1>
            <div className="flex items-center justify-center gap-2 mt-2">
              <Badge className="bg-purple-100 text-purple-800 border-purple-300">
                {mood} mood
              </Badge>
              {subMoods.length > 0 && (
                <Badge variant="secondary" className="text-sm">
                  {subMoods.length} specific feeling{subMoods.length > 1 ? 's' : ''}
                </Badge>
              )}
            </div>
          </div>

          <div className="flex gap-2">
            <Button
              onClick={handleTryAnother}
              disabled={!canGenerateNew || isGeneratingNew}
              variant="outline"
              className="border-purple-300 hover:bg-purple-50"
            >
              {isGeneratingNew ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <RefreshCw className="w-4 h-4" />
              )}
            </Button>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main Activity Card */}
          <div className="lg:col-span-2">
            <ComprehensiveActivityCard
              activity={selectedActivity}
              onFavorite={handleFavorite}
              onShuffle={handleShuffle}
              onComplete={handleComplete}
              isFavorite={isFavorited}
              isCompleted={false}
              canShuffle={canGenerateNew && !isGeneratingNew}
              childProfileId={localProfile?.id}
            />
          </div>

          {/* Enhanced Sidebar */}
          <div className="space-y-6">
            {/* Activity Variety Controls */}
            <ActivityVarietyControls
              onRequestDifferent={handleRequestDifferent}
              onWeatherChange={handleWeatherChange}
              sessionStats={sessionStats}
              outdoorCount={outdoorCount}
              currentWeather={weatherCondition}
              disabled={isGeneratingNew || !canGenerateNew}
            />

            {/* Activity Insights */}
            <Card className="p-4 bg-gradient-to-br from-blue-50 to-purple-50 border-blue-200">
              <h3 className="font-semibold text-blue-800 mb-3 flex items-center">
                <BookOpen className="w-4 h-4 mr-2" />
                Activity Insights
              </h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-blue-700">Match Score:</span>
                  <Badge className="bg-blue-100 text-blue-800">
                    {activityScore.toFixed(1)}/100
                  </Badge>
                </div>
                
                <div className="flex justify-between items-center">
                  <span className="text-sm text-blue-700 flex items-center">
                    <Clock className="w-3 h-3 mr-1" />
                    Duration:
                  </span>
                  <span className="text-sm font-medium text-blue-800">
                    {selectedActivity.estimatedTime}
                  </span>
                </div>
                
                <div className="flex justify-between items-center">
                  <span className="text-sm text-blue-700 flex items-center">
                    <Users className="w-3 h-3 mr-1" />
                    Age Range:
                  </span>
                  <span className="text-sm font-medium text-blue-800">
                    {selectedActivity.ageRange.replace('-', ' to ')} years
                  </span>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-sm text-blue-700 flex items-center">
                    <Heart className="w-3 h-3 mr-1" />
                    Category:
                  </span>
                  <Badge variant="outline" className="text-xs">
                    {selectedActivity.category}
                  </Badge>
                </div>

                {availableCount > 0 && (
                  <div className="pt-2 border-t border-blue-200">
                    <p className="text-xs text-blue-600">
                      {availableCount} total activities available for this mood
                      {outdoorCount > 0 && (
                        <span className="block mt-1">
                          Including {outdoorCount} outdoor activities! 🌳
                        </span>
                      )}
                    </p>
                  </div>
                )}
              </div>
            </Card>

            {/* Weather-based suggestions */}
            {weatherCondition && (
              <Card className="p-4 bg-gradient-to-br from-green-50 to-blue-50 border-green-200">
                <h3 className="font-semibold text-green-800 mb-2">
                  {weatherCondition === 'sunny' && '☀️ Sunny Day Activities'}
                  {weatherCondition === 'rainy' && '🌧️ Cozy Indoor Activities'}
                  {weatherCondition === 'windy' && '💨 Windy Day Fun'}
                  {weatherCondition === 'cloudy' && '☁️ Cloudy Day Ideas'}
                </h3>
                <p className="text-sm text-green-700">
                  Activities matched to your day's weather for the best experience!
                </p>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

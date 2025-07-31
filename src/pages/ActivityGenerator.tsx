import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowLeft, AlertCircle, RefreshCw } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";
import FloatingElements from "@/components/FloatingElements";
import Navigation from "@/components/Navigation";
import MascotWizard from "@/components/MascotWizard";
import BreadcrumbNav from "@/components/ui/breadcrumb-nav";
import ComprehensiveActivityCard from "@/components/ComprehensiveActivityCard";
import { useActivitiesByMood } from "@/hooks/useActivities";
import { useIntelligentActivitySelection } from "@/hooks/useIntelligentActivitySelection";
import { useFavorites } from "@/hooks/useFavorites";
import { useActivityHistory } from "@/hooks/useActivityHistory";
import { useMoodLogs } from "@/hooks/useMoodLogs";
import { useChildProfiles } from "@/hooks/useChildProfiles";
import { useAuth } from "@/hooks/useAuth";

const ActivityGenerator = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { user } = useAuth();
  const { profiles } = useChildProfiles();
  
  // Get mood data from localStorage (set by MoodSelector)
  const [moodData, setMoodData] = useState<any>(null);
  const [userRole] = useState<'child' | 'caregiver' | null>(user ? 'caregiver' : 'child');
  const [isAuthenticated] = useState(!!user);
  const [isCompleted, setIsCompleted] = useState(false);
  const [activityRating, setActivityRating] = useState<number>(0);
  const [notes, setNotes] = useState("");
  const [retryCount, setRetryCount] = useState(0);
  
  // Load mood data from localStorage on component mount
  useEffect(() => {
    const storedMoodData = localStorage.getItem('moodData');
    if (storedMoodData) {
      try {
        const parsedMoodData = JSON.parse(storedMoodData);
        console.log('Loaded mood data:', parsedMoodData);
        setMoodData(parsedMoodData);
      } catch (error) {
        console.error('Error parsing mood data:', error);
        navigate("/mood-selector");
      }
    } else {
      console.log('No mood data found, redirecting to mood selector');
      navigate("/mood-selector");
    }
  }, [navigate]);

  // Use the primary mood from moodData
  const mood = moodData?.primaryMood || 'happy';
  const subMoods = moodData?.subMoods || [];
  
  // Use the first child profile as default, or null if no profiles
  const defaultChildProfile = profiles.length > 0 ? profiles[0] : null;
  const childProfileId = moodData?.childProfileId || defaultChildProfile?.id || "";
  const childAge = defaultChildProfile?.age;
  
  const { data: activities = [], isLoading, error, refetch } = useActivitiesByMood(mood, childAge);
  
  // Use intelligent activity selection with enhanced logging
  const {
    selectedActivity: currentActivity,
    generateNewActivity,
    canGenerateNew,
    availableCount,
    activityScore,
    scoredActivities
  } = useIntelligentActivitySelection(activities, {
    mood,
    subMoods,
    childAge,
  });
  
  const { addToFavorites, removeFromFavorites, isFavorite } = useFavorites(childProfileId);
  const { completeActivity } = useActivityHistory(childProfileId);
  const { createMoodLog } = useMoodLogs(childProfileId);

  // Enhanced logging for debugging
  useEffect(() => {
    if (activities.length > 0) {
      console.log('Activity generation debug:', {
        mood,
        subMoods,
        totalActivities: activities.length,
        availableAfterScoring: availableCount,
        selectedActivity: currentActivity?.title,
        activityScore,
        topActivities: scoredActivities.slice(0, 3).map(a => ({
          title: a.activity.title,
          score: a.score,
          tags: a.activity.tags
        }))
      });
    }
  }, [activities, mood, subMoods, availableCount, currentActivity, activityScore, scoredActivities]);

  // Log mood when component mounts (if user is authenticated and has child profiles)
  useEffect(() => {
    if (user && defaultChildProfile && moodData && !moodData.isAnonymous) {
      const subMoodText = subMoods.length > 0 ? subMoods.join(', ') : undefined;
      createMoodLog({
        child_profile_id: defaultChildProfile.id,
        mood: mood,
        sub_mood: subMoodText,
        intensity: 3, // Default intensity
        notes: `Started looking for ${mood} activities${subMoods.length > 0 ? ` (feeling ${subMoods.join(', ')})` : ''}`
      });
    }
  }, [user, defaultChildProfile, moodData, mood, subMoods]);

  const handleGenerateNewActivity = () => {
    const success = generateNewActivity();
    if (success) {
      setIsCompleted(false);
      setActivityRating(0);
      setNotes("");
      console.log('Generated new activity:', {
        activity: currentActivity?.title,
        subMoods: subMoods,
        score: activityScore,
        availableCount: availableCount
      });
    } else {
      toast({
        title: "No more activities available",
        description: `You've seen all ${availableCount} activities for this mood combination. Try refreshing or choosing a different mood!`,
      });
    }
  };

  const handleRetry = async () => {
    setRetryCount(prev => prev + 1);
    await refetch();
    toast({
      title: "Refreshing activities...",
      description: "Looking for new activities that match your mood.",
    });
  };

  const handleFavorite = async () => {
    if (!currentActivity) return;
    
    if (!user || !defaultChildProfile) {
      toast({
        title: "Sign in required",
        description: "Please sign in to save favorite activities.",
        variant: "destructive",
      });
      return;
    }

    try {
      if (isFavorite(defaultChildProfile.id, currentActivity.id)) {
        await removeFromFavorites(defaultChildProfile.id, currentActivity.id);
      } else {
        await addToFavorites(defaultChildProfile.id, currentActivity.id);
      }
    } catch (error) {
      console.error('Error toggling favorite:', error);
    }
  };

  const handleCompleteActivity = async () => {
    if (!currentActivity || !user || !defaultChildProfile) {
      if (!user) {
        toast({
          title: "Sign in to track progress",
          description: "Create an account to save your completed activities!",
        });
      }
      setIsCompleted(true);
      return;
    }

    try {
      const subMoodText = subMoods.length > 0 ? ` - ${subMoods.join(', ')}` : '';
      await completeActivity(
        currentActivity.id,
        defaultChildProfile.id,
        currentActivity.title,
        `${mood}${subMoodText}`,
        notes,
        activityRating,
        parseInt(currentActivity.estimatedTime)
      );
      
      setIsCompleted(true);
      toast({
        title: "Amazing work! 🎉",
        description: "You completed an activity and it's been added to your journey!",
      });
    } catch (error) {
      console.error('Error completing activity:', error);
      setIsCompleted(true); // Still mark as completed locally
    }
  };

  const breadcrumbItems = [
    { label: "How are you feeling?", path: "/mood-selector" },
    { label: `${mood} Activity`, path: "/activity" }
  ];

  const moodEmojis = {
    sad: '😢',
    anxious: '😰',
    excited: '🤩',
    bored: '😐',
    happy: '😊',
    frustrated: '😤',
    angry: '😠',
    scared: '😨'
  };

  // Show loading while mood data is being loaded or activities are being fetched
  if (!moodData || isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-baby-blue via-lavender-soft to-mint-soft relative overflow-hidden flex items-center justify-center">
        <FloatingElements />
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-sky-blue mx-auto mb-4"></div>
          <p className="font-poppins text-gray-600">
            {!moodData ? "Loading your mood selection..." : "Finding the perfect activity for you..."}
          </p>
        </div>
      </div>
    );
  }

  // Enhanced error handling with better messaging
  if (error || (!currentActivity && !isLoading)) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-baby-blue via-lavender-soft to-mint-soft relative overflow-hidden">
        <FloatingElements />
        <Navigation userRole={userRole} isAuthenticated={isAuthenticated} />
        
        <main className="relative z-10 px-6 py-8">
          <div className="max-w-3xl mx-auto">
            <BreadcrumbNav items={breadcrumbItems} />
            
            <div className="bg-white/80 backdrop-blur-sm border-0 shadow-lg p-8 rounded-lg text-center">
              <AlertCircle className="w-16 h-16 text-amber-500 mx-auto mb-4" />
              
              <h2 className="text-2xl font-baloo font-bold text-gray-800 mb-4">
                {error ? "Having trouble loading activities" : `Let's find activities for when you're feeling ${mood}`}
              </h2>
              
              <div className="space-y-4 mb-6">
                <p className="font-poppins text-gray-600">
                  {error 
                    ? "We're having some technical difficulties right now." 
                    : `We're working on finding the perfect activities for your ${mood} mood${subMoods.length > 0 ? ` when you're ${subMoods.join(' and ')}` : ''}.`
                  }
                </p>
                
                {activities.length > 0 && (
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <p className="text-sm font-poppins text-blue-800">
                      Debug info: Found {activities.length} activities for "{mood}" mood, 
                      but having trouble matching them to your specific feelings.
                    </p>
                  </div>
                )}
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  onClick={handleRetry} 
                  className="bg-sky-blue hover:bg-sky-blue/90 text-white font-baloo"
                  disabled={isLoading}
                >
                  <RefreshCw className={`w-4 h-4 mr-2 ${isLoading ? 'animate-spin' : ''}`} />
                  Try Again
                </Button>
                
                <Button 
                  onClick={() => navigate("/mood-selector")} 
                  variant="outline"
                  className="font-baloo"
                >
                  Choose Different Mood
                </Button>
                
                {retryCount > 1 && (
                  <Button 
                    onClick={() => {
                      // Reset mood data to trigger a fresh start
                      localStorage.removeItem('moodData');
                      navigate("/mood-selector");
                    }}
                    variant="outline"
                    className="font-baloo text-purple-600 border-purple-600 hover:bg-purple-50"
                  >
                    Start Over
                  </Button>
                )}
              </div>
              
              {process.env.NODE_ENV === 'development' && (
                <div className="mt-6 p-4 bg-gray-50 rounded-lg text-left">
                  <h4 className="font-semibold text-sm text-gray-800 mb-2">Developer Debug Info:</h4>
                  <pre className="text-xs text-gray-600 overflow-auto">
                    {JSON.stringify({
                      mood,
                      subMoods,
                      activitiesFound: activities.length,
                      error: error,
                      retryCount
                    }, null, 2)}
                  </pre>
                </div>
              )}
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-baby-blue via-lavender-soft to-mint-soft relative overflow-hidden">
      <FloatingElements />
      
      <Navigation userRole={userRole} isAuthenticated={isAuthenticated} />

      <main className="relative z-10 px-6 py-8">
        <div className="max-w-4xl mx-auto">
          <BreadcrumbNav items={breadcrumbItems} />
          
          {/* Enhanced Header with Sub-mood Context and Activity Variety Info */}
          <div className="text-center mb-8">
            <div className="flex items-center justify-center gap-3 mb-4">
              <span className="text-4xl">{moodEmojis[mood as keyof typeof moodEmojis] || '😊'}</span>
              <h1 className="text-3xl font-baloo font-bold text-gray-800 capitalize">
                Perfect for when you're feeling {mood}
              </h1>
            </div>
            {subMoods.length > 0 && (
              <div className="mb-4">
                <p className="font-poppins text-gray-600 text-lg mb-2">
                  Especially when you're {subMoods.join(' and ')}
                </p>
                {currentActivity && activityScore > 0 && (
                  <div className="inline-flex items-center gap-2 bg-white/60 backdrop-blur-sm rounded-full px-4 py-2">
                    <span className="text-sm font-poppins text-gray-700">
                      ✨ Matched to your feelings (Score: {activityScore})
                    </span>
                  </div>
                )}
              </div>
            )}
            {availableCount > 1 && (
              <div className="bg-white/40 backdrop-blur-sm rounded-lg p-3 mb-4 inline-block">
                <p className="font-poppins text-sm text-gray-600">
                  🎯 {availableCount} activities available for this mood combination
                  <br />
                  <span className="text-xs">This one was intelligently selected based on your specific feelings</span>
                </p>
              </div>
            )}
          </div>

          {/* Activity Card */}
          <div className="mb-8">
            <ComprehensiveActivityCard
              activity={currentActivity}
              onFavorite={handleFavorite}
              onShuffle={handleGenerateNewActivity}
              onComplete={handleCompleteActivity}
              isFavorite={user && defaultChildProfile ? isFavorite(defaultChildProfile.id, currentActivity.id) : false}
              isCompleted={isCompleted}
              canShuffle={canGenerateNew}
              childProfileId={defaultChildProfile?.id}
            />
          </div>

          {/* Enhanced debug information for development */}
          {process.env.NODE_ENV === 'development' && scoredActivities.length > 0 && (
            <div className="mb-8 bg-white/60 backdrop-blur-sm rounded-lg p-4">
              <h3 className="font-baloo font-semibold text-lg mb-3">
                🔧 Activity Selection Debug (Dev Mode)
              </h3>
              <div className="text-sm font-poppins space-y-2">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-semibold mb-2">Selection Summary:</h4>
                    <ul className="space-y-1 text-xs">
                      <li>Mood: <strong>{mood}</strong></li>
                      <li>Sub-moods: <strong>{subMoods.join(', ') || 'None'}</strong></li>
                      <li>Activities found: <strong>{activities.length}</strong></li>
                      <li>Activities scored: <strong>{scoredActivities.length}</strong></li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Top Scoring Activities:</h4>
                    {scoredActivities.slice(0, 3).map((item, index) => (
                      <div key={item.activity.id} className="text-xs mb-1">
                        <span className={index === 0 ? 'font-bold text-green-700' : 'text-gray-600'}>
                          {index + 1}. {item.activity.title} (Score: {item.score})
                        </span>
                        <div className="text-xs text-gray-500 ml-4">
                          Tags: {item.activity.tags.slice(0, 4).join(', ')}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Post-completion options */}
          {isCompleted && (
            <div className="text-center mb-8">
              <div className="flex gap-4 justify-center">
                <Button
                  onClick={handleGenerateNewActivity}
                  className="bg-sky-blue hover:bg-sky-blue/90 text-white font-baloo"
                  disabled={!canGenerateNew}
                >
                  {canGenerateNew ? 'Try Another Activity' : 'All Activities Tried'}
                </Button>
                <Button
                  onClick={() => {
                    localStorage.removeItem('moodData');
                    navigate("/mood-selector");
                  }}
                  variant="outline"
                  className="font-baloo"
                >
                  Check My Mood Again
                </Button>
              </div>
            </div>
          )}

          {/* Mascot */}
          <div className="text-center">
            <MascotWizard />
          </div>
        </div>
      </main>
    </div>
  );
};

export default ActivityGenerator;

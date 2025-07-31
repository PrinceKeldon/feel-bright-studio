import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowLeft, AlertCircle, RefreshCw, Database } from "lucide-react";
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
import { supabase } from "@/integrations/supabase/client";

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
  const [seedingStatus, setSeedingStatus] = useState<'checking' | 'needed' | 'seeding' | 'complete' | 'error'>('checking');
  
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

  // Check if database seeding is needed - simplified version since edge function handles the logic
  useEffect(() => {
    const checkActivitiesCount = async () => {
      try {
        setSeedingStatus('checking');
        const { data: activities, error } = await supabase
          .from('activities')
          .select('id', { count: 'exact' });
        
        if (error) throw error;
        
        const currentCount = activities?.length || 0;
        console.log(`Current activity count: ${currentCount}`);
        
        if (currentCount < 20) {
          setSeedingStatus('needed');
        } else {
          setSeedingStatus('complete');
        }
      } catch (error) {
        console.error('Error checking activity count:', error);
        setSeedingStatus('error');
      }
    };
    
    checkActivitiesCount();
  }, []);

  const mood = moodData?.primaryMood || 'happy';
  const subMoods = moodData?.subMoods || [];
  
  const defaultChildProfile = profiles.length > 0 ? profiles[0] : null;
  const childProfileId = moodData?.childProfileId || defaultChildProfile?.id || "";
  const childAge = defaultChildProfile?.age;
  
  const { data: activities = [], isLoading, error, refetch } = useActivitiesByMood(mood, childAge);
  
  // Use intelligent activity selection with enhanced diversity
  const {
    selectedActivity: currentActivity,
    generateNewActivity,
    canGenerateNew,
    availableCount,
    activityScore,
    scoredActivities,
    sessionStats
  } = useIntelligentActivitySelection(activities, {
    mood,
    subMoods,
    childAge,
  });
  
  const { addToFavorites, removeFromFavorites, isFavorite } = useFavorites(childProfileId);
  const { completeActivity } = useActivityHistory(childProfileId);
  const { createMoodLog } = useMoodLogs(childProfileId);

  // Enhanced logging for debugging with diversity info
  useEffect(() => {
    if (activities.length > 0) {
      console.log('Diversified activity generation debug:', {
        mood,
        subMoods,
        totalActivities: activities.length,
        availableAfterScoring: availableCount,
        selectedActivity: currentActivity?.title,
        selectedCategory: currentActivity?.category,
        activityScore,
        sessionStats,
        topActivities: scoredActivities.slice(0, 3).map(a => ({
          title: a.activity.title,
          category: a.activity.category,
          score: a.score,
          tags: a.activity.tags.slice(0, 4)
        }))
      });
    }
  }, [activities, mood, subMoods, availableCount, currentActivity, activityScore, scoredActivities, sessionStats]);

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
      console.log('Generated diversified activity:', {
        activity: currentActivity?.title,
        category: currentActivity?.category,
        subMoods: subMoods,
        score: activityScore,
        sessionStats
      });
    } else {
      toast({
        title: "Explored all options!",
        description: `You've discovered all ${availableCount} activities for this mood. Great job exploring!`,
      });
    }
  };

  const handleRetry = async () => {
    setRetryCount(prev => prev + 1);
    await refetch();
    toast({
      title: "Refreshing activities...",
      description: "Looking for new diversified activities that match your mood.",
    });
  };

  const handleSeedDatabase = async () => {
    try {
      setSeedingStatus('seeding');
      
      // Call the edge function to seed activities
      const { data, error } = await supabase.functions.invoke('seed-activities');
      
      if (error) {
        throw error;
      }
      
      setSeedingStatus('complete');
      
      const result = data || { success: 0, errors: 0 };
      
      if (result.success > 0) {
        toast({
          title: "Database Enhanced Successfully!",
          description: `Added ${result.success} diverse activities. Refreshing to show new options!`,
        });
        // Refresh activities after seeding
        await refetch();
      } else {
        toast({
          title: "Database Already Enhanced",
          description: result.message || "Your database already contains sufficient activities.",
        });
      }
      
    } catch (error: any) {
      setSeedingStatus('error');
      console.error('Seeding error:', error);
      toast({
        title: "Seeding failed",
        description: error.message || "There was an error adding new activities. Please try again later.",
        variant: "destructive",
      });
    }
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
            {!moodData ? "Loading your mood selection..." : "Finding diverse activities for you..."}
          </p>
          {seedingStatus === 'seeding' && (
            <p className="font-poppins text-sm text-blue-600 mt-2">
              Adding new activities to enhance variety...
            </p>
          )}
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
                    : `We're working on finding diverse activities for your ${mood} mood${subMoods.length > 0 ? ` when you're ${subMoods.join(' and ')}` : ''}.`
                  }
                </p>
                
                {(seedingStatus === 'needed' || seedingStatus === 'seeding') && (
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <p className="text-sm font-poppins text-blue-800 mb-3">
                      We can add more diverse activities to give you better variety!
                    </p>
                    <Button 
                      onClick={handleSeedDatabase}
                      className="bg-blue-600 hover:bg-blue-700 text-white font-baloo text-sm"
                      disabled={seedingStatus === 'seeding'}
                    >
                      <Database className="w-4 h-4 mr-2" />
                      {seedingStatus === 'seeding' ? 'Adding Activities...' : 'Add More Activities'}
                    </Button>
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
              </div>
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
          
          {/* Enhanced Header with Diversity Information */}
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
                      ✨ Smart-matched activity (Score: {activityScore})
                    </span>
                  </div>
                )}
              </div>
            )}
            
            {/* Enhanced availability and diversity info */}
            {availableCount > 1 && (
              <div className="bg-white/40 backdrop-blur-sm rounded-lg p-3 mb-4 inline-block">
                <p className="font-poppins text-sm text-gray-600">
                  🎯 {availableCount} diverse activities available 
                  {sessionStats?.viewedCount > 0 && (
                    <>
                      <br />
                      <span className="text-xs">
                        You've explored {sessionStats.viewedCount} so far • 
                        Categories tried: {Object.keys(sessionStats?.categoryDistribution || {}).join(', ')}
                      </span>
                    </>
                  )}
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

          {/* Enhanced debug information showing diversity metrics */}
          {process.env.NODE_ENV === 'development' && scoredActivities.length > 0 && (
            <div className="mb-8 bg-white/60 backdrop-blur-sm rounded-lg p-4">
              <h3 className="font-baloo font-semibold text-lg mb-3">
                🔧 Diversified Activity Selection (Dev Mode)
              </h3>
              <div className="text-sm font-poppins space-y-2">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <h4 className="font-semibold mb-2">Selection Info:</h4>
                    <ul className="space-y-1 text-xs">
                      <li>Mood: <strong>{mood}</strong></li>
                      <li>Sub-moods: <strong>{subMoods.join(', ') || 'None'}</strong></li>
                      <li>Total found: <strong>{activities.length}</strong></li>
                      <li>Viewed this session: <strong>{sessionStats?.viewedCount || 0}</strong></li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Category Diversity:</h4>
                    {Object.entries(sessionStats?.categoryDistribution || {}).map(([cat, count]) => (
                      <div key={cat} className="text-xs">
                        {cat}: {count} activity{count !== 1 ? 'ies' : ''}
                      </div>
                    ))}
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Top Candidates:</h4>
                    {scoredActivities.slice(0, 3).map((item, index) => (
                      <div key={item.activity.id} className="text-xs mb-1">
                        <span className={index === 0 ? 'font-bold text-green-700' : 'text-gray-600'}>
                          {index + 1}. {item.activity.title.slice(0, 20)}...
                        </span>
                        <div className="text-xs text-gray-500">
                          {item.activity.category} • Score: {item.score}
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
                  {canGenerateNew ? 'Try Another Activity' : 'All Activities Explored!'}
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

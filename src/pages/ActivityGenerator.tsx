
import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";
import FloatingElements from "@/components/FloatingElements";
import Navigation from "@/components/Navigation";
import MascotWizard from "@/components/MascotWizard";
import BreadcrumbNav from "@/components/ui/breadcrumb-nav";
import ComprehensiveActivityCard from "@/components/ComprehensiveActivityCard";
import { useActivitiesByMood } from "@/hooks/useActivities";
import { useFavorites } from "@/hooks/useFavorites";
import { useActivityHistory } from "@/hooks/useActivityHistory";
import { useMoodLogs } from "@/hooks/useMoodLogs";
import { useChildProfiles } from "@/hooks/useChildProfiles";
import { useAuth } from "@/hooks/useAuth";

interface ActivityPrompt {
  id: string;
  title: string;
  description: string;
  materials: string[];
  materialAlternatives: any[];
  steps: string[];
  emotionalGoal: string;
  image: string;
  ageRange: '5-7' | '8-10' | '5-10';
  difficulty: 'easy' | 'medium' | 'hard';
  estimatedTime: string;
  category: 'indoor' | 'outdoor' | 'creative' | 'physical' | 'mindful';
  tags: string[];
  supportiveMessages?: {
    encouragement: string;
    validation: string;
  };
}

const ActivityGenerator = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { user } = useAuth();
  const { profiles } = useChildProfiles();
  
  // Get mood data from localStorage (set by MoodSelector)
  const [moodData, setMoodData] = useState<any>(null);
  const [currentActivity, setCurrentActivity] = useState<ActivityPrompt | null>(null);
  const [userRole] = useState<'child' | 'caregiver' | null>(user ? 'caregiver' : 'child');
  const [isAuthenticated] = useState(!!user);
  const [isCompleted, setIsCompleted] = useState(false);
  const [activityRating, setActivityRating] = useState<number>(0);
  const [notes, setNotes] = useState("");
  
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
  
  const { data: activities = [], isLoading } = useActivitiesByMood(mood);
  const { addToFavorites, removeFromFavorites, isFavorite } = useFavorites(childProfileId);
  const { completeActivity } = useActivityHistory(childProfileId);
  const { createMoodLog } = useMoodLogs(childProfileId);

  useEffect(() => {
    if (activities.length > 0 && !currentActivity) {
      const randomActivity = activities[Math.floor(Math.random() * activities.length)];
      setCurrentActivity(randomActivity);
      console.log('Selected activity:', randomActivity.title, 'for mood:', mood);
    }
  }, [activities, currentActivity, mood]);

  // Log mood when component mounts (if user is authenticated and has child profiles)
  useEffect(() => {
    if (user && defaultChildProfile && moodData && !moodData.isAnonymous) {
      const subMoodText = subMoods.length > 0 ? subMoods.join(', ') : undefined;
      createMoodLog({
        child_profile_id: defaultChildProfile.id,
        mood: mood,
        sub_mood: subMoodText,
        intensity: 3, // Default intensity
        notes: `Started looking for ${mood} activities`
      });
    }
  }, [user, defaultChildProfile, moodData, mood, subMoods]);

  const generateNewActivity = () => {
    if (activities.length > 1) {
      const otherActivities = activities.filter(activity => activity.id !== currentActivity?.id);
      const randomActivity = otherActivities[Math.floor(Math.random() * otherActivities.length)];
      setCurrentActivity(randomActivity);
      setIsCompleted(false);
      setActivityRating(0);
      setNotes("");
      console.log('Generated new activity:', randomActivity.title);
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
            {!moodData ? "Loading your mood selection..." : "Finding the perfect activity for you..."}
          </p>
        </div>
      </div>
    );
  }

  if (!currentActivity) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-baby-blue via-lavender-soft to-mint-soft relative overflow-hidden">
        <FloatingElements />
        <Navigation userRole={userRole} isAuthenticated={isAuthenticated} />
        
        <main className="relative z-10 px-6 py-8">
          <div className="max-w-3xl mx-auto text-center">
            <div className="bg-white/80 backdrop-blur-sm border-0 shadow-lg p-8 rounded-lg">
              <h2 className="text-2xl font-baloo font-bold text-gray-800 mb-4">
                No activities found for "{mood}" mood
              </h2>
              <p className="font-poppins text-gray-600 mb-6">
                Let's try a different mood or check back later!
              </p>
              <Button onClick={() => navigate("/mood-selector")} className="bg-sky-blue hover:bg-sky-blue/90">
                Choose Different Mood
              </Button>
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
          
          {/* Header */}
          <div className="text-center mb-8">
            <div className="flex items-center justify-center gap-3 mb-4">
              <span className="text-4xl">{moodEmojis[mood as keyof typeof moodEmojis] || '😊'}</span>
              <h1 className="text-3xl font-baloo font-bold text-gray-800 capitalize">
                Perfect for when you're feeling {mood}
              </h1>
            </div>
            {subMoods.length > 0 && (
              <p className="font-poppins text-gray-600 text-lg">
                Especially when you're {subMoods.join(' and ')}
              </p>
            )}
          </div>

          {/* Comprehensive Activity Card */}
          <div className="mb-8">
            <ComprehensiveActivityCard
              activity={currentActivity}
              onFavorite={handleFavorite}
              onShuffle={generateNewActivity}
              onComplete={handleCompleteActivity}
              isFavorite={user && defaultChildProfile ? isFavorite(defaultChildProfile.id, currentActivity.id) : false}
              isCompleted={isCompleted}
              canShuffle={activities.length > 1}
            />
          </div>

          {/* Post-completion options */}
          {isCompleted && (
            <div className="text-center mb-8">
              <div className="flex gap-4 justify-center">
                <Button
                  onClick={generateNewActivity}
                  className="bg-sky-blue hover:bg-sky-blue/90 text-white font-baloo"
                  disabled={activities.length <= 1}
                >
                  Try Another Activity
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


import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Heart, Shuffle, CheckCircle, Star, Clock, Users } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";
import FloatingElements from "@/components/FloatingElements";
import Navigation from "@/components/Navigation";
import MascotWizard from "@/components/MascotWizard";
import BreadcrumbNav from "@/components/ui/breadcrumb-nav";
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
}

const ActivityGenerator = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { toast } = useToast();
  const { user } = useAuth();
  const { profiles } = useChildProfiles();
  
  const mood = location.state?.mood || 'happy';
  const selectedAge = location.state?.selectedAge;
  const subMood = location.state?.subMood;
  
  const [currentActivity, setCurrentActivity] = useState<ActivityPrompt | null>(null);
  const [userRole] = useState<'child' | 'caregiver' | null>(user ? 'caregiver' : 'child');
  const [isAuthenticated] = useState(!!user);
  const [showAlternatives, setShowAlternatives] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  const [activityRating, setActivityRating] = useState<number>(0);
  const [notes, setNotes] = useState("");
  
  // Use the first child profile as default, or null if no profiles
  const defaultChildProfile = profiles.length > 0 ? profiles[0] : null;
  const childProfileId = defaultChildProfile?.id || "";
  
  const { data: activities = [], isLoading } = useActivitiesByMood(mood);
  const { addToFavorites, removeFromFavorites, isFavorite } = useFavorites(childProfileId);
  const { completeActivity } = useActivityHistory(childProfileId);
  const { createMoodLog } = useMoodLogs(childProfileId);

  useEffect(() => {
    if (activities.length > 0 && !currentActivity) {
      const randomActivity = activities[Math.floor(Math.random() * activities.length)];
      setCurrentActivity(randomActivity);
    }
  }, [activities, currentActivity]);

  // Log mood when component mounts (if user is authenticated and has child profiles)
  useEffect(() => {
    if (user && defaultChildProfile && mood) {
      createMoodLog({
        child_profile_id: defaultChildProfile.id,
        mood: mood,
        sub_mood: subMood,
        intensity: 3, // Default intensity
        notes: `Started looking for ${mood} activities`
      });
    }
  }, [user, defaultChildProfile, mood, subMood]);

  const generateNewActivity = () => {
    if (activities.length > 1) {
      const otherActivities = activities.filter(activity => activity.id !== currentActivity?.id);
      const randomActivity = otherActivities[Math.floor(Math.random() * otherActivities.length)];
      setCurrentActivity(randomActivity);
      setIsCompleted(false);
      setActivityRating(0);
      setNotes("");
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
      await completeActivity(
        currentActivity.id,
        defaultChildProfile.id,
        currentActivity.title,
        `${mood}${subMood ? ` - ${subMood}` : ''}`,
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

  const difficultyColors = {
    easy: 'bg-green-100 text-green-800',
    medium: 'bg-yellow-100 text-yellow-800',
    hard: 'bg-red-100 text-red-800'
  };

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

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-baby-blue via-lavender-soft to-mint-soft relative overflow-hidden flex items-center justify-center">
        <FloatingElements />
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-sky-blue mx-auto mb-4"></div>
          <p className="font-poppins text-gray-600">Finding the perfect activity for you...</p>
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
            <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg p-8">
              <h2 className="text-2xl font-baloo font-bold text-gray-800 mb-4">
                No activities found for "{mood}" mood
              </h2>
              <p className="font-poppins text-gray-600 mb-6">
                Let's try a different mood or check back later!
              </p>
              <Button onClick={() => navigate("/mood-selector")} className="bg-sky-blue hover:bg-sky-blue/90">
                Choose Different Mood
              </Button>
            </Card>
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
              <span className="text-4xl">{moodEmojis[mood as keyof typeof moodEmojis]}</span>
              <h1 className="text-3xl font-baloo font-bold text-gray-800 capitalize">
                Perfect for when you're feeling {mood}
              </h1>
            </div>
            {subMood && (
              <p className="font-poppins text-gray-600 text-lg">
                Especially when you're {subMood}
              </p>
            )}
          </div>

          {/* Activity Card */}
          <Card className="bg-white/90 backdrop-blur-sm border-0 shadow-xl mb-8 overflow-hidden">
            {/* Activity Header */}
            <div className="bg-gradient-to-r from-sky-blue to-lavender-soft p-6 text-white relative">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <h2 className="text-2xl font-baloo font-bold mb-2">{currentActivity.title}</h2>
                  <p className="font-poppins text-white/90 mb-4">{currentActivity.description}</p>
                  
                  <div className="flex flex-wrap gap-2">
                    <Badge className={`${difficultyColors[currentActivity.difficulty]} border-0`}>
                      {currentActivity.difficulty}
                    </Badge>
                    <Badge className="bg-white/20 text-white border-white/30">
                      <Clock className="w-3 h-3 mr-1" />
                      {currentActivity.estimatedTime}
                    </Badge>
                    <Badge className="bg-white/20 text-white border-white/30">
                      <Users className="w-3 h-3 mr-1" />
                      Ages {currentActivity.ageRange}
                    </Badge>
                  </div>
                </div>
                
                <div className="flex gap-2">
                  <Button
                    onClick={handleFavorite}
                    variant="ghost"
                    className={`text-white hover:bg-white/20 ${
                      user && defaultChildProfile && isFavorite(defaultChildProfile.id, currentActivity.id) ? 'text-red-300' : ''
                    }`}
                    disabled={!user || !defaultChildProfile}
                  >
                    <Heart 
                      className={`w-4 h-4 ${
                        user && defaultChildProfile && isFavorite(defaultChildProfile.id, currentActivity.id) ? 'fill-current' : ''
                      }`} 
                    />
                  </Button>
                  
                  <Button
                    onClick={generateNewActivity}
                    variant="ghost"
                    className="text-white hover:bg-white/20"
                    disabled={activities.length <= 1}
                  >
                    <Shuffle className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Activity Content */}
            <div className="p-6">
              {/* Materials */}
              <div className="mb-6">
                <h3 className="font-baloo font-semibold text-lg mb-3 text-gray-800">What you'll need:</h3>
                <div className="flex flex-wrap gap-2">
                  {currentActivity.materials.map((material, index) => (
                    <Badge key={index} variant="outline" className="bg-sage-green/10 text-sage-green border-sage-green/30">
                      {material}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Steps */}
              <div className="mb-6">
                <h3 className="font-baloo font-semibold text-lg mb-4 text-gray-800">Let's do this together!</h3>
                <div className="space-y-3">
                  {currentActivity.steps.map((step, index) => (
                    <div key={index} className="flex gap-3">
                      <div className="w-6 h-6 bg-sky-blue text-white rounded-full flex items-center justify-center text-sm font-poppins font-semibold flex-shrink-0 mt-0.5">
                        {index + 1}
                      </div>
                      <p className="font-poppins text-gray-700 flex-1">{step}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Emotional Goal */}
              <div className="bg-gradient-to-r from-mint-soft to-sage-green/20 p-4 rounded-lg mb-6">
                <h4 className="font-baloo font-semibold text-gray-800 mb-2">Why this helps:</h4>
                <p className="font-poppins text-gray-700">{currentActivity.emotionalGoal}</p>
              </div>

              {/* Completion Section */}
              {!isCompleted ? (
                <div className="border-t pt-6">
                  <div className="text-center">
                    <Button
                      onClick={handleCompleteActivity}
                      size="lg"
                      className="bg-gradient-to-r from-sage-green to-mint-soft hover:from-sage-green/90 hover:to-mint-soft/90 text-white font-baloo text-xl px-8 py-4 rounded-full"
                    >
                      <CheckCircle className="w-5 h-5 mr-2" />
                      I Did It! Mark as Complete
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="border-t pt-6 text-center">
                  <div className="bg-gradient-to-r from-sage-green/20 to-mint-soft/20 p-6 rounded-lg mb-6">
                    <CheckCircle className="w-12 h-12 text-sage-green mx-auto mb-3" />
                    <h3 className="font-baloo font-bold text-xl text-gray-800 mb-2">Awesome work! 🎉</h3>
                    <p className="font-poppins text-gray-600">You completed this activity! How are you feeling now?</p>
                  </div>
                  
                  <div className="flex gap-4 justify-center">
                    <Button
                      onClick={generateNewActivity}
                      className="bg-sky-blue hover:bg-sky-blue/90 text-white font-baloo"
                    >
                      Try Another Activity
                    </Button>
                    <Button
                      onClick={() => navigate("/mood-selector")}
                      variant="outline"
                      className="font-baloo"
                    >
                      Check My Mood Again
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </Card>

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

import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Heart, Clock, Users, Share2, Lightbulb, ChevronDown, ChevronUp } from "lucide-react";
import { toast } from "sonner";
import MascotWizard from "@/components/MascotWizard";
import { useActivitiesByMood } from "@/hooks/useActivities";
import { useFavorites } from "@/hooks/useFavorites";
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
  const { user } = useAuth();
  
  const searchParams = new URLSearchParams(location.search);
  const mood = searchParams.get('mood') || 'happy';
  const selectedAge = searchParams.get('age') as '5-7' | '8-10' | '5-10' || undefined;
  
  const [currentActivity, setCurrentActivity] = useState<ActivityPrompt | null>(null);
  const [showAllSteps, setShowAllSteps] = useState(false);
  const [showAlternatives, setShowAlternatives] = useState(false);
  
  const { data: activities = [], isLoading } = useActivitiesByMood(mood);
  const { favorites, addToFavorites, removeFromFavorites, isFavorite } = useFavorites();

  useEffect(() => {
    if (activities.length > 0 && !currentActivity) {
      // Filter activities by age if specified
      const filteredActivities = selectedAge 
        ? activities.filter(activity => 
            activity.ageRange === selectedAge || activity.ageRange === '5-10'
          )
        : activities;
      
      if (filteredActivities.length > 0) {
        const randomIndex = Math.floor(Math.random() * filteredActivities.length);
        setCurrentActivity(filteredActivities[randomIndex]);
      }
    }
  }, [activities, selectedAge, currentActivity]);

  const generateNewActivity = () => {
    if (activities.length === 0) return;
    
    const filteredActivities = selectedAge 
      ? activities.filter(activity => 
          activity.ageRange === selectedAge || activity.ageRange === '5-10'
        )
      : activities;
    
    if (filteredActivities.length === 0) return;
    
    const randomIndex = Math.floor(Math.random() * filteredActivities.length);
    setCurrentActivity(filteredActivities[randomIndex]);
    setShowAllSteps(false);
    setShowAlternatives(false);
  };

  const handleFavorite = async () => {
    if (!currentActivity || !user) {
      toast.error("Please log in to save favorites");
      return;
    }

    // For now, we'll use a default child profile ID. In a full implementation,
    // this would come from the selected child profile in the app
    const defaultChildProfileId = "default"; 

    try {
      if (isFavorite(defaultChildProfileId, currentActivity.id)) {
        await removeFromFavorites(defaultChildProfileId, currentActivity.id);
        toast.success("Removed from favorites!");
      } else {
        await addToFavorites(defaultChildProfileId, currentActivity.id);
        toast.success("Added to favorites!");
      }
    } catch (error) {
      toast.error("Something went wrong. Please try again.");
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'bg-sage-green text-white';
      case 'medium': return 'bg-sunshine-yellow text-gray-800';
      case 'hard': return 'bg-coral-warm text-white';
      default: return 'bg-gray-200 text-gray-800';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'creative': return '🎨';
      case 'physical': return '🏃';
      case 'mindful': return '🧘';
      case 'outdoor': return '🌳';
      case 'indoor': return '🏠';
      default: return '⭐';
    }
  };

  const getMoodColor = (mood: string) => {
    switch (mood) {
      case 'sad': return 'from-blue-400 to-blue-600';
      case 'angry': return 'from-red-400 to-red-600';
      case 'scared': return 'from-purple-400 to-purple-600';
      case 'excited': return 'from-yellow-400 to-yellow-600';
      case 'happy': return 'from-green-400 to-green-600';
      case 'bored': return 'from-gray-400 to-gray-600';
      default: return 'from-sky-blue to-purple-400';
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-lavender-soft via-mint-soft to-baby-blue flex items-center justify-center">
        <div className="text-center">
          <MascotWizard />
          <p className="font-poppins text-gray-600 mt-4">Finding the perfect activity for you...</p>
        </div>
      </div>
    );
  }

  if (!currentActivity) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-lavender-soft via-mint-soft to-baby-blue flex items-center justify-center">
        <Card className="bg-white/90 backdrop-blur-sm border-0 shadow-2xl p-8 text-center max-w-md">
          <h2 className="font-baloo font-bold text-2xl text-gray-800 mb-4">
            No activities found
          </h2>
          <p className="font-poppins text-gray-600 mb-6">
            We couldn't find any activities for this mood right now. Let's try something else!
          </p>
          <Button
            onClick={() => navigate('/mood-selector')}
            className="bg-sky-blue hover:bg-sky-blue/90 text-white font-baloo"
          >
            Choose Different Mood
          </Button>
        </Card>
      </div>
    );
  }

  return (
    <div className={`min-h-screen bg-gradient-to-br ${getMoodColor(mood)} p-4 md:p-8`}>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <Button
            onClick={() => navigate(-1)}
            variant="ghost"
            className="text-white hover:bg-white/20 font-poppins"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          
          <MascotWizard />
          
          <div className="flex gap-2">
            <Button
              onClick={handleFavorite}
              variant="ghost"
              className={`text-white hover:bg-white/20 ${
                user && isFavorite("default", currentActivity.id) ? 'text-red-300' : ''
              }`}
              disabled={!user}
            >
              <Heart 
                className={`w-4 h-4 ${
                  user && isFavorite("default", currentActivity.id) ? 'fill-current' : ''
                }`} 
              />
            </Button>
            <Button
              onClick={() => {
                if (navigator.share) {
                  navigator.share({
                    title: currentActivity.title,
                    text: currentActivity.description,
                    url: window.location.href,
                  });
                } else {
                  navigator.clipboard.writeText(window.location.href);
                  toast.success("Link copied to clipboard!");
                }
              }}
              variant="ghost"
              className="text-white hover:bg-white/20"
            >
              <Share2 className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Activity Card */}
        <Card className="bg-white/95 backdrop-blur-sm border-0 shadow-2xl overflow-hidden">
          <div className="p-8">
            {/* Header */}
            <div className="flex justify-between items-start mb-6">
              <div className="flex-1">
                <h1 className="font-baloo font-bold text-3xl text-gray-800 mb-3">
                  {currentActivity.title}
                </h1>
                <p className="font-poppins text-gray-600 text-lg mb-4">
                  {currentActivity.description}
                </p>
              </div>
              <div className="text-4xl ml-4">
                {getCategoryIcon(currentActivity.category)}
              </div>
            </div>

            {/* Badges */}
            <div className="flex flex-wrap gap-3 mb-8">
              <Badge className={getDifficultyColor(currentActivity.difficulty)}>
                {currentActivity.difficulty}
              </Badge>
              <Badge variant="outline" className="bg-baby-blue/20">
                <Clock className="w-3 h-3 mr-1" />
                {currentActivity.estimatedTime}
              </Badge>
              <Badge variant="outline" className="bg-lavender-soft/20">
                <Users className="w-3 h-3 mr-1" />
                Ages {currentActivity.ageRange}
              </Badge>
            </div>

            {/* Materials */}
            <div className="mb-8">
              <h3 className="font-baloo font-semibold text-xl text-gray-800 mb-4">
                What you'll need:
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {currentActivity.materials.map((material, index) => (
                  <div key={index} className="flex items-center gap-3 p-3 bg-mint-soft/30 rounded-lg">
                    <div className="w-2 h-2 bg-sky-blue rounded-full flex-shrink-0" />
                    <span className="font-poppins text-gray-700">{material}</span>
                  </div>
                ))}
              </div>

              {currentActivity.materialAlternatives.length > 0 && (
                <div className="mt-4">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowAlternatives(!showAlternatives)}
                    className="font-poppins text-sky-blue hover:text-sky-blue/80"
                  >
                    <Lightbulb className="w-4 h-4 mr-1" />
                    Material alternatives
                    {showAlternatives ? <ChevronUp className="w-4 h-4 ml-1" /> : <ChevronDown className="w-4 h-4 ml-1" />}
                  </Button>
                </div>
              )}
            </div>

            {/* Steps */}
            <div className="mb-8">
              <h3 className="font-baloo font-semibold text-xl text-gray-800 mb-4">
                Let's get started:
              </h3>
              <div className="space-y-4">
                {currentActivity.steps.slice(0, showAllSteps ? currentActivity.steps.length : 3).map((step, index) => (
                  <div key={index} className="flex gap-4 p-4 bg-gray-50 rounded-lg">
                    <span className="flex-shrink-0 w-8 h-8 bg-sky-blue text-white rounded-full flex items-center justify-center font-baloo font-semibold">
                      {index + 1}
                    </span>
                    <p className="font-poppins text-gray-700 leading-relaxed">{step}</p>
                  </div>
                ))}
              </div>
              
              {currentActivity.steps.length > 3 && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowAllSteps(!showAllSteps)}
                  className="font-poppins text-sky-blue hover:text-sky-blue/80 mt-4"
                >
                  {showAllSteps ? 'Show less' : `Show ${currentActivity.steps.length - 3} more steps`}
                  {showAllSteps ? <ChevronUp className="w-4 h-4 ml-1" /> : <ChevronDown className="w-4 h-4 ml-1" />}
                </Button>
              )}
            </div>

            {/* Emotional Goal */}
            <div className="bg-coral-warm/10 border border-coral-warm/20 rounded-lg p-6 mb-8">
              <h3 className="font-baloo font-semibold text-gray-800 mb-2">
                Why this helps:
              </h3>
              <p className="font-poppins text-gray-700 leading-relaxed">
                {currentActivity.emotionalGoal}
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                onClick={generateNewActivity}
                className="flex-1 bg-sky-blue hover:bg-sky-blue/90 text-white font-baloo text-lg py-6"
              >
                Try Another Activity
              </Button>
              <Button 
                onClick={() => navigate('/mood-selector')}
                variant="outline"
                className="flex-1 border-sky-blue text-sky-blue hover:bg-sky-blue/10 font-baloo text-lg py-6"
              >
                Change Mood
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default ActivityGenerator;

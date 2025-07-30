import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowLeft, RefreshCw, Printer, Heart, Sparkles, ChevronDown, ChevronUp, Star, LogIn, Users } from "lucide-react";
import FloatingElements from "@/components/FloatingElements";
import { ActivityPrompt, getActivitiesByMood } from "@/data/activityDatabase";
import { useActivityHistory } from "@/hooks/useActivityHistory";
import { useFavorites } from "@/hooks/useFavorites";
import { useAuth } from "@/hooks/useAuth";

const ActivityGenerator = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { createHistoryEntry, updateHistoryEntry } = useActivityHistory();
  const { addToFavorites, removeFromFavorites, isFavorite } = useFavorites();
  const [moodData, setMoodData] = useState<any>(null);
  const [activity, setActivity] = useState<ActivityPrompt | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [showMaterialAlternatives, setShowMaterialAlternatives] = useState(false);
  const [currentHistoryId, setCurrentHistoryId] = useState<string | null>(null);
  const [isCompleted, setIsCompleted] = useState(false);
  const [rating, setRating] = useState<number>(0);

  useEffect(() => {
    const storedMoodData = localStorage.getItem('moodData');
    if (storedMoodData) {
      const data = JSON.parse(storedMoodData);
      setMoodData(data);
      generateActivity(data.primaryMood);
    } else {
      navigate("/mood-selector");
    }
  }, [navigate]);

  const generateActivity = async (primaryMood: string) => {
    setIsGenerating(true);
    
    // Simulate AI processing time
    setTimeout(async () => {
      const activities = getActivitiesByMood(primaryMood);
      const randomActivity = activities[Math.floor(Math.random() * activities.length)];
      setActivity(randomActivity);
      setIsGenerating(false);
      setIsCompleted(false);
      setRating(0);
      setCurrentHistoryId(null);

      // Create history entry only if user is authenticated and has a child profile
      if (user && moodData?.childProfileId && !moodData?.isAnonymous && randomActivity) {
        const { data } = await createHistoryEntry({
          child_profile_id: moodData.childProfileId,
          activity_id: randomActivity.id,
          activity_title: randomActivity.title,
          mood_context: `${moodData.primaryMood}${moodData.subMoods?.length > 0 ? ` (${moodData.subMoods.join(', ')})` : ''}`,
          completed: false
        });

        if (data) {
          setCurrentHistoryId(data.id);
        }
      }
    }, 1500);
  };

  const handleRegenerate = () => {
    if (moodData) {
      generateActivity(moodData.primaryMood);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleToggleFavorite = async () => {
    if (!user || !moodData?.childProfileId || !activity || moodData?.isAnonymous) return;

    const childId = moodData.childProfileId;
    const activityId = activity.id;

    if (isFavorite(childId, activityId)) {
      await removeFromFavorites(childId, activityId);
    } else {
      await addToFavorites(childId, activityId);
    }
  };

  const handleMarkCompleted = async () => {
    if (!currentHistoryId) return;
    
    setIsCompleted(true);
    await updateHistoryEntry(currentHistoryId, {
      completed: true,
      rating: rating > 0 ? rating : undefined
    });
  };

  const handleRating = async (newRating: number) => {
    setRating(newRating);
    if (currentHistoryId) {
      await updateHistoryEntry(currentHistoryId, {
        rating: newRating
      });
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'bg-sage-green';
      case 'medium': return 'bg-sunshine-yellow';
      case 'hard': return 'bg-coral-warm';
      default: return 'bg-gray-400';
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

  if (isGenerating) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-baby-blue via-lavender-soft to-mint-soft relative overflow-hidden flex items-center justify-center">
        <FloatingElements />
        <div className="text-center">
          <div className="w-20 h-20 mx-auto bg-sky-blue rounded-full flex items-center justify-center mb-6 animate-gentle-bounce">
            <Sparkles className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-2xl font-baloo font-bold text-gray-800 mb-2">
            Creating your magical activity...
          </h2>
          <p className="font-poppins text-gray-600">
            Just a moment while I find the perfect activity for you!
          </p>
        </div>
      </div>
    );
  }

  if (!activity) return null;

  const isAnonymous = !user || moodData?.isAnonymous;
  const canSaveFavorites = user && moodData?.childProfileId && !isAnonymous;

  return (
    <div className="min-h-screen bg-gradient-to-br from-baby-blue via-lavender-soft to-mint-soft relative overflow-hidden">
      <FloatingElements />
      
      {/* Header */}
      <header className="relative z-10 p-6 flex justify-between items-center">
        <Button 
          variant="ghost" 
          onClick={() => navigate("/mood-selector")}
          className="font-poppins hover:bg-white/50"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back
        </Button>
        <h1 className="text-xl font-baloo font-bold text-gray-800">Your Special Activity</h1>
        <div className="flex gap-2">
          <Button variant="outline" onClick={handleRegenerate} className="bg-white/80">
            <RefreshCw className="w-4 h-4 mr-1" />
            New Activity
          </Button>
          <Button variant="outline" onClick={handlePrint} className="bg-white/80">
            <Printer className="w-4 h-4 mr-1" />
            Print
          </Button>
        </div>
      </header>

      <main className="relative z-10 px-6 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Anonymous User Upgrade Prompt */}
          {isAnonymous && (
            <Card className="bg-gradient-to-r from-sage-green/10 to-sky-blue/10 border-sage-green/30 p-6 mb-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-sage-green/20 rounded-full flex items-center justify-center">
                    <Users className="w-6 h-6 text-sage-green" />
                  </div>
                  <div>
                    <h3 className="font-baloo font-semibold text-lg mb-1">Want to save your favorites?</h3>
                    <p className="font-poppins text-sm text-gray-600">
                      Create a free caregiver account to track mood patterns and save favorite activities!
                    </p>
                  </div>
                </div>
                <Button onClick={() => navigate('/auth')} className="bg-sage-green hover:bg-sage-green/90 text-white font-baloo">
                  <LogIn className="w-4 h-4 mr-2" />
                  Sign Up Free
                </Button>
              </div>
            </Card>
          )}

          <Card className="bg-white/90 backdrop-blur-sm border-0 shadow-2xl overflow-hidden animate-fade-in-up">
            {/* Activity Header */}
            <div className="bg-gradient-to-r from-sky-blue to-purple-400 p-8 text-white text-center">
              <div className="w-24 h-24 mx-auto mb-6 bg-white/20 rounded-full flex items-center justify-center">
                <div className="text-4xl">{getCategoryIcon(activity.category)}</div>
              </div>
              <h2 className="text-3xl font-baloo font-bold mb-2">{activity.title}</h2>
              <p className="text-lg font-poppins opacity-90 mb-4">{activity.description}</p>
              
              {/* Activity Badges and Actions */}
              <div className="flex justify-center gap-3 flex-wrap mb-4">
                <div className={`px-3 py-1 rounded-full text-sm font-poppins font-medium ${getDifficultyColor(activity.difficulty)}`}>
                  {activity.difficulty} level
                </div>
                <div className="px-3 py-1 rounded-full text-sm font-poppins font-medium bg-white/20">
                  {activity.estimatedTime}
                </div>
                <div className="px-3 py-1 rounded-full text-sm font-poppins font-medium bg-white/20">
                  Ages {activity.ageRange}
                </div>
              </div>

              {/* Favorite and Complete Actions */}
              {canSaveFavorites && (
                <div className="flex justify-center gap-4">
                  <Button
                    onClick={handleToggleFavorite}
                    variant="ghost"
                    className="text-white hover:bg-white/20"
                  >
                    <Heart className={`w-5 h-5 mr-2 ${isFavorite(moodData.childProfileId, activity.id) ? 'fill-current' : ''}`} />
                    {isFavorite(moodData.childProfileId, activity.id) ? 'Favorited' : 'Add to Favorites'}
                  </Button>
                  
                  {!isCompleted && (
                    <Button
                      onClick={handleMarkCompleted}
                      variant="ghost"
                      className="text-white hover:bg-white/20"
                    >
                      <Star className="w-5 h-5 mr-2" />
                      Mark as Complete
                    </Button>
                  )}
                </div>
              )}
            </div>

            <div className="p-8">
              {/* Completion Status and Rating */}
              {canSaveFavorites && isCompleted && (
                <Card className="bg-green-50 border-green-200 p-6 mb-8">
                  <div className="text-center">
                    <h3 className="font-baloo font-semibold text-lg mb-4 text-green-800">
                      🎉 Great job completing this activity!
                    </h3>
                    <p className="font-poppins text-green-700 mb-4">How was it? Rate your experience:</p>
                    <div className="flex justify-center gap-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Button
                          key={star}
                          variant="ghost"
                          size="sm"
                          onClick={() => handleRating(star)}
                          className="p-1"
                        >
                          <Star className={`w-6 h-6 ${rating >= star ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`} />
                        </Button>
                      ))}
                    </div>
                  </div>
                </Card>
              )}

              {/* Emotional Goal */}
              <Card className="bg-sunshine-yellow/10 border-sunshine-yellow/30 p-6 mb-8">
                <div className="flex items-start gap-4">
                  <Heart className="w-6 h-6 text-coral-warm flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-baloo font-semibold text-lg mb-2">Why this will help:</h3>
                    <p className="font-poppins text-gray-700">{activity.emotionalGoal}</p>
                  </div>
                </div>
              </Card>

              <div className="grid md:grid-cols-2 gap-8">
                {/* Materials */}
                <div>
                  <h3 className="font-baloo font-semibold text-xl mb-4 text-gray-800">
                    What you'll need:
                  </h3>
                  <ul className="space-y-3 mb-4">
                    {activity.materials.map((material, index) => (
                      <li key={index} className="flex items-center gap-3 font-poppins text-gray-700">
                        <div className="w-2 h-2 bg-sky-blue rounded-full flex-shrink-0"></div>
                        {material}
                      </li>
                    ))}
                  </ul>

                  {/* Material Alternatives */}
                  {activity.materialAlternatives && activity.materialAlternatives.length > 0 && (
                    <div>
                      <Button
                        variant="ghost"
                        onClick={() => setShowMaterialAlternatives(!showMaterialAlternatives)}
                        className="font-poppins text-sky-blue hover:text-sky-blue/80 p-0"
                      >
                        💡 Don't have some materials? See alternatives
                        {showMaterialAlternatives ? <ChevronUp className="w-4 h-4 ml-1" /> : <ChevronDown className="w-4 h-4 ml-1" />}
                      </Button>
                      
                      {showMaterialAlternatives && (
                        <div className="mt-4 space-y-3">
                          {activity.materialAlternatives.map((alt, index) => (
                            <div key={index} className="bg-gray-50 rounded-lg p-3">
                              <p className="font-poppins text-sm font-medium text-gray-800 mb-2">
                                Instead of <span className="font-semibold text-sky-blue">{alt.original}</span>:
                              </p>
                              <div className="flex flex-wrap gap-2">
                                {alt.alternatives.map((alternative, altIndex) => (
                                  <span key={altIndex} className="px-2 py-1 bg-white rounded text-xs font-poppins text-gray-700 border">
                                    {alternative}
                                  </span>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* Steps */}
                <div>
                  <h3 className="font-baloo font-semibold text-xl mb-4 text-gray-800">
                    Let's do it step by step:
                  </h3>
                  <ol className="space-y-4">
                    {activity.steps.map((step, index) => (
                      <li key={index} className="flex gap-4">
                        <span className="flex-shrink-0 w-8 h-8 bg-sky-blue text-white rounded-full flex items-center justify-center font-baloo font-semibold text-sm">
                          {index + 1}
                        </span>
                        <p className="font-poppins text-gray-700 leading-relaxed">{step}</p>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>

              {/* Tags */}
              {activity.tags && activity.tags.length > 0 && (
                <div className="mt-8">
                  <h3 className="font-baloo font-semibold text-lg mb-3 text-gray-800">This activity is great for:</h3>
                  <div className="flex flex-wrap gap-2">
                    {activity.tags.map((tag, index) => (
                      <span key={index} className="px-3 py-1 bg-lavender-soft/30 text-gray-700 rounded-full text-sm font-poppins">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Call to Action */}
              <div className="mt-12 text-center">
                <div className="bg-gradient-to-r from-lavender-soft to-mint-soft p-6 rounded-2xl">
                  <p className="font-baloo text-lg text-gray-800 mb-4">
                    Remember: Take your time, have fun, and ask a grown-up if you need help! 
                  </p>
                  <p className="font-poppins text-sm text-gray-600">
                    You're doing great by taking care of your feelings! 💝
                  </p>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default ActivityGenerator;

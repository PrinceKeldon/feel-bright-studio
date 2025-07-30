import { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { ArrowLeft, ArrowRight, Users } from "lucide-react";
import FloatingElements from "@/components/FloatingElements";
import { useMoodLogs } from "@/hooks/useMoodLogs";
import { useChildProfiles } from "@/hooks/useChildProfiles";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useAuth } from "@/hooks/useAuth";

const MoodSelector = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { user } = useAuth();
  const { profiles } = useChildProfiles();
  const { createMoodLog } = useMoodLogs();
  
  // Get pre-selected child from URL parameters
  const preSelectedChildId = searchParams.get('childId');
  const preSelectedChildName = searchParams.get('childName');
  
  const [selectedChildId, setSelectedChildId] = useState(preSelectedChildId || "");
  const [selectedPrimaryMood, setSelectedPrimaryMood] = useState("");
  const [selectedSubMoods, setSelectedSubMoods] = useState<string[]>([]);
  
  // Determine initial step based on user authentication, profile availability, and pre-selection
  const getInitialStep = () => {
    if (!user) return 1; // Anonymous users go straight to mood selection
    if (preSelectedChildId) return 1; // Pre-selected child, skip to mood selection
    if (profiles.length === 0) return 1; // No profiles available, skip to mood selection
    return 0; // Authenticated users with profiles start with child selection
  };
  
  const [step, setStep] = useState(getInitialStep());

  // Update step when pre-selected child is available
  useEffect(() => {
    if (preSelectedChildId && user) {
      setStep(1);
    }
  }, [preSelectedChildId, user]);

  // Filter out profiles with empty IDs to prevent Select.Item error
  const validProfiles = profiles.filter(profile => profile.id && profile.id.trim() !== '');

  // Find the pre-selected child profile for display
  const preSelectedProfile = preSelectedChildId ? 
    validProfiles.find(profile => profile.id === preSelectedChildId) : null;

  const avatarOptions = [
    { id: "bear", label: "Bear", icon: "🐻" },
    { id: "cat", label: "Cat", icon: "🐱" },
    { id: "dog", label: "Dog", icon: "🐶" },
    { id: "rabbit", label: "Rabbit", icon: "🐰" },
    { id: "fox", label: "Fox", icon: "🦊" },
    { id: "owl", label: "Owl", icon: "🦉" },
    { id: "lion", label: "Lion", icon: "🦁" },
    { id: "panda", label: "Panda", icon: "🐼" },
  ];

  const getAvatarIcon = (avatarId: string) => {
    const avatar = avatarOptions.find(a => a.id === avatarId);
    return avatar ? avatar.icon : "🧸";
  };

  const primaryMoods = [
    { 
      id: "sad", 
      label: "Sad", 
      icon: <span className="text-4xl">😢</span>, 
      color: "bg-blue-200 hover:bg-blue-300",
      description: "Feeling down or upset"
    },
    { 
      id: "anxious", 
      label: "Worried", 
      icon: <span className="text-4xl">😟</span>, 
      color: "bg-purple-200 hover:bg-purple-300",
      description: "Feeling nervous or scared"
    },
    { 
      id: "excited", 
      label: "Excited", 
      icon: <span className="text-4xl">🤩</span>, 
      color: "bg-yellow-200 hover:bg-yellow-300",
      description: "Feeling energetic and happy"
    },
    { 
      id: "bored", 
      label: "Bored", 
      icon: <span className="text-4xl">😑</span>, 
      color: "bg-gray-200 hover:bg-gray-300",
      description: "Nothing seems fun right now"
    },
    { 
      id: "happy", 
      label: "Happy", 
      icon: <span className="text-4xl">😊</span>, 
      color: "bg-green-200 hover:bg-green-300",
      description: "Feeling good and cheerful"
    },
    { 
      id: "frustrated", 
      label: "Frustrated", 
      icon: <span className="text-4xl">😤</span>, 
      color: "bg-red-200 hover:bg-red-300",
      description: "Feeling angry or annoyed"
    }
  ];

  const subMoodsMap: Record<string, string[]> = {
    sad: ["I miss someone", "Something made me cry", "I feel lonely", "I'm disappointed"],
    anxious: ["I'm nervous about school", "I'm scared of something", "I can't stop worrying", "I feel overwhelmed"],
    excited: ["I have too much energy", "I can't sit still", "I want to celebrate", "I'm looking forward to something"],
    bored: ["I don't know what to do", "Everything seems boring", "I want something new", "I need a challenge"],
    happy: ["I want to share my joy", "I accomplished something", "I feel grateful", "I'm in a great mood"],
    frustrated: ["Something isn't fair", "I can't do something", "Someone upset me", "Things aren't going my way"]
  };

  const handleChildSelect = () => {
    if (selectedChildId) {
      setStep(1);
    }
  };

  const handlePrimaryMoodSelect = (moodId: string) => {
    setSelectedPrimaryMood(moodId);
    setSelectedSubMoods([]);
    setStep(2);
  };

  const handleSubMoodToggle = (subMood: string) => {
    setSelectedSubMoods(prev => 
      prev.includes(subMood) 
        ? prev.filter(m => m !== subMood)
        : [...prev, subMood]
    );
  };

  const handleNext = async () => {
    console.log('Proceeding with mood:', selectedPrimaryMood, 'sub-moods:', selectedSubMoods);
    
    // Only save mood log to database if authenticated and has a child profile selected
    if (user && selectedChildId) {
      const moodData = {
        child_profile_id: selectedChildId,
        mood: selectedPrimaryMood,
        sub_mood: selectedSubMoods.join(', ') || undefined,
      };

      try {
        await createMoodLog(moodData);
        console.log('Mood log created successfully');
      } catch (error) {
        console.error('Error creating mood log:', error);
      }
    }

    // Store mood data for ActivityGenerator (works for both anonymous and authenticated users)
    const moodDataForActivity = {
      primaryMood: selectedPrimaryMood,
      subMoods: selectedSubMoods,
      childProfileId: selectedChildId || undefined,
      isAnonymous: !user || !selectedChildId
    };
    
    console.log('Storing mood data:', moodDataForActivity);
    localStorage.setItem('moodData', JSON.stringify(moodDataForActivity));
    
    // Navigate to activity generator
    navigate("/activity");
  };

  const handleBack = () => {
    if (step === 2) {
      setStep(1);
    } else if (step === 1 && user && validProfiles.length > 0 && !preSelectedChildId) {
      setStep(0);
    } else {
      navigate(preSelectedChildId ? "/dashboard" : "/");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-baby-blue via-lavender-soft to-mint-soft relative overflow-hidden">
      <FloatingElements />
      
      {/* Header */}
      <header className="relative z-10 p-6 flex justify-between items-center">
        <Button 
          variant="ghost" 
          onClick={handleBack}
          className="font-poppins hover:bg-white/50"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back
        </Button>
        <div className="flex items-center gap-3">
          {preSelectedProfile && (
            <div className="flex items-center gap-2 bg-white/50 rounded-full px-3 py-1">
              <Avatar className="w-6 h-6">
                <AvatarFallback className="text-sm bg-sky-blue/20">
                  {getAvatarIcon(preSelectedProfile.avatar)}
                </AvatarFallback>
              </Avatar>
              <span className="text-sm font-baloo font-semibold text-gray-700">
                {preSelectedProfile.name}
              </span>
            </div>
          )}
          <h1 className="text-xl font-baloo font-bold text-gray-800">Tell me how you feel</h1>
        </div>
        <div className="w-16" /> {/* Spacer */}
      </header>

      <main className="relative z-10 px-6 py-8">
        {step === 0 ? (
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-baloo font-bold text-gray-800 mb-4">
                Who's feeling these emotions today?
              </h2>
              <p className="text-lg font-poppins text-gray-600">
                Choose the child profile to track their mood
              </p>
            </div>

            <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg p-8">
              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">Select Child</label>
                  {validProfiles.length > 0 ? (
                    <Select value={selectedChildId} onValueChange={setSelectedChildId}>
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="Choose a child profile..." />
                      </SelectTrigger>
                      <SelectContent>
                        {validProfiles.map((profile) => (
                          <SelectItem key={profile.id} value={profile.id}>
                            {profile.name} ({profile.age} years old)
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  ) : (
                    <div className="p-4 text-center text-gray-500 bg-gray-50 rounded-lg">
                      No child profiles found. 
                      <Button 
                        variant="link" 
                        onClick={() => setStep(1)}
                        className="text-sky-blue hover:text-sky-blue/80 p-0 ml-2"
                      >
                        Continue without profile
                      </Button>
                    </div>
                  )}
                </div>

                <div className="flex gap-3">
                  <Button 
                    onClick={handleChildSelect}
                    disabled={!selectedChildId}
                    size="lg"
                    className="flex-1 bg-sky-blue hover:bg-sky-blue/90 text-white font-baloo text-xl px-8 py-4 rounded-full"
                  >
                    Continue with Profile
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                  
                  <Button 
                    onClick={() => setStep(1)}
                    variant="outline"
                    size="lg"
                    className="flex-1 bg-white/80 font-baloo text-xl px-8 py-4 rounded-full"
                  >
                    Skip for Now
                  </Button>
                </div>
              </div>
            </Card>

            <Card className="bg-sunshine-yellow/10 border-sunshine-yellow/30 p-6 mt-6">
              <div className="flex items-start gap-4">
                <Users className="w-6 h-6 text-sunshine-yellow flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-baloo font-semibold text-lg mb-2">Why create child profiles?</h3>
                  <p className="font-poppins text-gray-700 text-sm">
                    Track mood patterns, save favorite activities, and get personalized insights over time. 
                    Your child can still use the app without a profile!
                  </p>
                </div>
              </div>
            </Card>
          </div>
        ) : step === 1 ? (
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              {preSelectedProfile ? (
                <div>
                  <div className="flex justify-center items-center gap-4 mb-4">
                    <Avatar className="w-16 h-16">
                      <AvatarFallback className="text-2xl bg-sky-blue/20">
                        {getAvatarIcon(preSelectedProfile.avatar)}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <h2 className="text-3xl md:text-4xl font-baloo font-bold text-gray-800">
                        How is {preSelectedProfile.name} feeling today?
                      </h2>
                      <p className="text-lg font-poppins text-gray-600">
                        Pick the one that feels most like you right now
                      </p>
                    </div>
                  </div>
                </div>
              ) : (
                <div>
                  <h2 className="text-3xl md:text-4xl font-baloo font-bold text-gray-800 mb-4">
                    What's your main feeling right now?
                  </h2>
                  <p className="text-lg font-poppins text-gray-600">
                    Pick the one that feels most like you today
                  </p>
                  {!user && (
                    <p className="text-sm font-poppins text-gray-500 mt-2">
                      ✨ No account needed - just pick your mood and get started!
                    </p>
                  )}
                </div>
              )}
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {primaryMoods.map((mood) => (
                <Card 
                  key={mood.id}
                  className={`p-8 cursor-pointer border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 ${mood.color}`}
                  onClick={() => handlePrimaryMoodSelect(mood.id)}
                >
                  <div className="text-center space-y-4">
                    <div className="mx-auto w-16 h-16 flex items-center justify-center text-gray-700">
                      {mood.icon}
                    </div>
                    <h3 className="font-baloo font-semibold text-xl text-gray-800">
                      {mood.label}
                    </h3>
                    <p className="font-poppins text-sm text-gray-600">
                      {mood.description}
                    </p>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        ) : (
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-baloo font-bold text-gray-800 mb-4">
                {preSelectedProfile ? (
                  <>Tell me more about {preSelectedProfile.name} feeling {selectedPrimaryMood}</>
                ) : (
                  <>Tell me more about feeling {selectedPrimaryMood}</>
                )}
              </h2>
              <p className="text-lg font-poppins text-gray-600">
                You can pick more than one! Or skip if none feel right.
              </p>
            </div>

            <div className="space-y-4 mb-8">
              {subMoodsMap[selectedPrimaryMood]?.map((subMood) => (
                <Card 
                  key={subMood}
                  className={`p-6 cursor-pointer border-2 transition-all duration-300 hover:shadow-lg ${
                    selectedSubMoods.includes(subMood) 
                      ? 'border-sky-blue bg-sky-blue/10' 
                      : 'border-gray-200 bg-white/80 hover:border-gray-300'
                  }`}
                  onClick={() => handleSubMoodToggle(subMood)}
                >
                  <p className="font-poppins text-center text-gray-700">
                    {subMood}
                  </p>
                </Card>
              ))}
            </div>

            <div className="text-center">
              <Button 
                onClick={handleNext}
                size="lg"
                className="bg-sky-blue hover:bg-sky-blue/90 text-white font-baloo text-xl px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
              >
                Get My Activity!
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default MoodSelector;

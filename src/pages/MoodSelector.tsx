import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowLeft, ArrowRight, Frown, Smile, Meh, Zap, Heart, Cloud } from "lucide-react";
import FloatingElements from "@/components/FloatingElements";
import { useMoodLogs } from "@/hooks/useMoodLogs";
import { useChildProfiles } from "@/hooks/useChildProfiles";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useAuth } from "@/hooks/useAuth";

const MoodSelector = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { profiles } = useChildProfiles();
  const { createMoodLog } = useMoodLogs();
  const [selectedChildId, setSelectedChildId] = useState("");
  const [selectedPrimaryMood, setSelectedPrimaryMood] = useState("");
  const [selectedSubMoods, setSelectedSubMoods] = useState<string[]>([]);
  const [step, setStep] = useState(user ? 1 : 0); // Start with child selection if authenticated

  // Filter out profiles with empty IDs to prevent Select.Item error
  const validProfiles = profiles.filter(profile => profile.id && profile.id.trim() !== '');

  const primaryMoods = [
    { 
      id: "sad", 
      label: "Sad", 
      icon: <Frown className="w-8 h-8" />, 
      color: "bg-blue-200 hover:bg-blue-300",
      description: "Feeling down or upset"
    },
    { 
      id: "anxious", 
      label: "Worried", 
      icon: <Cloud className="w-8 h-8" />, 
      color: "bg-purple-200 hover:bg-purple-300",
      description: "Feeling nervous or scared"
    },
    { 
      id: "excited", 
      label: "Excited", 
      icon: <Zap className="w-8 h-8" />, 
      color: "bg-yellow-200 hover:bg-yellow-300",
      description: "Feeling energetic and happy"
    },
    { 
      id: "bored", 
      label: "Bored", 
      icon: <Meh className="w-8 h-8" />, 
      color: "bg-gray-200 hover:bg-gray-300",
      description: "Nothing seems fun right now"
    },
    { 
      id: "happy", 
      label: "Happy", 
      icon: <Smile className="w-8 h-8" />, 
      color: "bg-green-200 hover:bg-green-300",
      description: "Feeling good and cheerful"
    },
    { 
      id: "frustrated", 
      label: "Frustrated", 
      icon: <Heart className="w-8 h-8" />, 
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
    // Save mood log to database if authenticated
    if (user && selectedChildId) {
      const moodData = {
        child_profile_id: selectedChildId,
        mood: selectedPrimaryMood,
        sub_mood: selectedSubMoods.join(', ') || undefined,
      };

      await createMoodLog(moodData);
    }

    // Store mood data and navigate to activity generator
    const moodDataForActivity = {
      primaryMood: selectedPrimaryMood,
      subMoods: selectedSubMoods,
      childProfileId: selectedChildId || undefined
    };
    
    localStorage.setItem('moodData', JSON.stringify(moodDataForActivity));
    navigate("/activity");
  };

  const handleBack = () => {
    if (step === 2) {
      setStep(1);
    } else if (step === 1 && user) {
      setStep(0);
    } else {
      navigate("/");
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
        <h1 className="text-xl font-baloo font-bold text-gray-800">Tell me how you feel</h1>
        <div className="w-16" /> {/* Spacer */}
      </header>

      <main className="relative z-10 px-6 py-8">
        {step === 0 ? (
          // Child selection step (only for authenticated users)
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
                      No child profiles found. Please create a child profile first.
                    </div>
                  )}
                </div>

                <Button 
                  onClick={handleChildSelect}
                  disabled={!selectedChildId || validProfiles.length === 0}
                  size="lg"
                  className="w-full bg-sky-blue hover:bg-sky-blue/90 text-white font-baloo text-xl px-8 py-4 rounded-full"
                >
                  Continue
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </div>
            </Card>
          </div>
        ) : step === 1 ? (
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-baloo font-bold text-gray-800 mb-4">
                What's your main feeling right now?
              </h2>
              <p className="text-lg font-poppins text-gray-600">
                Pick the one that feels most like you today
              </p>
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
                Tell me more about feeling {selectedPrimaryMood}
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


import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Clock, Users, Lightbulb, ChevronDown, ChevronUp, Image } from "lucide-react";
import { ActivityPrompt } from "@/data/activityDatabase";

interface ActivityCardProps {
  activity: ActivityPrompt;
  onSelect: (activity: ActivityPrompt) => void;
  selectedAge?: '5-7' | '8-10' | '5-10';
}

const ActivityCard = ({ activity, onSelect, selectedAge }: ActivityCardProps) => {
  const [showAlternatives, setShowAlternatives] = useState(false);
  const [showAllSteps, setShowAllSteps] = useState(false);

  // Kid-friendly placeholder images
  const placeholderImages = {
    creative: 'https://images.unsplash.com/photo-1465146344425-f00d5f5c8f07', // Orange flowers
    physical: 'https://images.unsplash.com/photo-1441057206919-63d19fac2369', // Penguins on rock  
    mindful: 'https://images.unsplash.com/photo-1523712999610-f77fbcfc3843', // Forest with sunbeams
    indoor: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e', // White robot
    outdoor: 'https://images.unsplash.com/photo-1501286353178-1ec881214838', // Monkey with banana
    default: 'https://images.unsplash.com/photo-1582562124811-c09040d0a901' // Orange tabby cat
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'bg-sage-green text-white shadow-lg';
      case 'medium': return 'bg-sunshine-yellow text-gray-800 shadow-lg';
      case 'hard': return 'bg-coral-warm text-white shadow-lg';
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

  const getActivityImage = (category: string) => {
    return placeholderImages[category as keyof typeof placeholderImages] || placeholderImages.default;
  };

  const isAgeAppropriate = () => {
    if (!selectedAge) return true;
    return activity.ageRange === selectedAge || activity.ageRange === '5-10';
  };

  const getAgeAdvice = () => {
    if (!selectedAge) return '';
    if (selectedAge === '5-7' && activity.ageRange === '8-10') {
      return 'This activity might be challenging - ask a grown-up for help!';
    }
    if (selectedAge === '8-10' && activity.ageRange === '5-7') {
      return 'This activity might be easy for you - try adding your own creative twist!';
    }
    return '';
  };

  return (
    <Card className={`bg-white/95 backdrop-blur-sm border-0 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-3 overflow-hidden ${
      !isAgeAppropriate() ? 'opacity-75' : ''
    }`}>
      {/* Activity Image Header */}
      <div className="relative h-48 overflow-hidden">
        <img 
          src={getActivityImage(activity.category)} 
          alt={activity.title}
          className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
        
        {/* Category icon overlay */}
        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm rounded-full p-3 shadow-lg">
          <span className="text-2xl">{getCategoryIcon(activity.category)}</span>
        </div>
        
        {/* Difficulty badge */}
        <div className="absolute top-4 right-4">
          <Badge className={getDifficultyColor(activity.difficulty)}>
            {activity.difficulty}
          </Badge>
        </div>
      </div>

      <div className="p-6">
        {/* Header */}
        <div className="mb-4">
          <h3 className="font-fredoka text-2xl text-gray-800 mb-2 leading-tight">
            {activity.title}
          </h3>
          <p className="font-poppins text-gray-600 text-sm mb-3 leading-relaxed">
            {activity.description}
          </p>
        </div>

        {/* Enhanced Badges */}
        <div className="flex flex-wrap gap-2 mb-4">
          <Badge variant="outline" className="bg-baby-blue/30 border-sky-blue/50 text-sky-blue font-poppins">
            <Clock className="w-3 h-3 mr-1" />
            {activity.estimatedTime}
          </Badge>
          <Badge variant="outline" className="bg-lavender-soft/30 border-lavender-soft/50 text-purple-700 font-poppins">
            <Users className="w-3 h-3 mr-1" />
            Ages {activity.ageRange}
          </Badge>
        </div>

        {/* Age Advice with enhanced styling */}
        {getAgeAdvice() && (
          <div className="bg-gradient-to-r from-sunshine-yellow/20 to-coral-warm/20 border border-sunshine-yellow/40 rounded-xl p-3 mb-4 shadow-inner">
            <p className="font-poppins text-sm text-gray-700 font-medium">
              💡 {getAgeAdvice()}
            </p>
          </div>
        )}

        {/* Materials Preview with enhanced styling */}
        <div className="mb-4">
          <h4 className="font-fredoka text-lg text-gray-800 mb-3 flex items-center gap-2">
            ✨ What you'll need:
          </h4>
          <div className="flex flex-wrap gap-2">
            {activity.materials.slice(0, 3).map((material, index) => (
              <Badge key={index} variant="secondary" className="bg-mint-soft/40 text-sage-green border border-sage-green/30 font-poppins font-medium">
                {material}
              </Badge>
            ))}
            {activity.materials.length > 3 && (
              <Badge variant="secondary" className="bg-gray-100 text-gray-600 border border-gray-300 font-poppins">
                +{activity.materials.length - 3} more
              </Badge>
            )}
          </div>
        </div>

        {/* Material Alternatives Toggle with enhanced styling */}
        {activity.materialAlternatives.length > 0 && (
          <div className="mb-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowAlternatives(!showAlternatives)}
              className="font-poppins text-sky-blue hover:text-sky-blue/80 hover:bg-sky-blue/10 rounded-full"
            >
              <Lightbulb className="w-4 h-4 mr-2" />
              Material alternatives
              {showAlternatives ? <ChevronUp className="w-4 h-4 ml-1" /> : <ChevronDown className="w-4 h-4 ml-1" />}
            </Button>
            
            {showAlternatives && (
              <div className="mt-3 space-y-2">
                {activity.materialAlternatives.map((alt, index) => (
                  <div key={index} className="bg-gradient-to-r from-baby-blue/20 to-mint-soft/20 rounded-xl p-3 border border-sky-blue/20">
                    <p className="font-poppins text-sm font-semibold text-gray-800">
                      Instead of <span className="text-sky-blue">{alt.original}</span>:
                    </p>
                    <div className="flex flex-wrap gap-1 mt-2">
                      {alt.alternatives.map((alternative, altIndex) => (
                        <Badge key={altIndex} variant="outline" className="text-xs bg-white/80 font-poppins">
                          {alternative}
                        </Badge>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Steps Preview with enhanced styling */}
        <div className="mb-4">
          <h4 className="font-fredoka text-lg text-gray-800 mb-3 flex items-center gap-2">
            🚀 Let's do this:
          </h4>
          <div className="space-y-3">
            {activity.steps.slice(0, showAllSteps ? activity.steps.length : 2).map((step, index) => (
              <div key={index} className="flex gap-3">
                <span className="flex-shrink-0 w-7 h-7 bg-gradient-to-br from-sky-blue to-lavender-soft text-white rounded-full flex items-center justify-center font-fredoka text-sm font-bold shadow-lg">
                  {index + 1}
                </span>
                <p className="font-poppins text-sm text-gray-700 leading-relaxed">{step}</p>
              </div>
            ))}
          </div>
          
          {activity.steps.length > 2 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowAllSteps(!showAllSteps)}
              className="font-poppins text-sky-blue hover:text-sky-blue/80 hover:bg-sky-blue/10 rounded-full mt-3"
            >
              {showAllSteps ? 'Show less' : `Show ${activity.steps.length - 2} more steps`}
              {showAllSteps ? <ChevronUp className="w-4 h-4 ml-1" /> : <ChevronDown className="w-4 h-4 ml-1" />}
            </Button>
          )}
        </div>

        {/* Emotional Goal with enhanced styling */}
        <div className="bg-gradient-to-r from-coral-warm/15 via-sunshine-yellow/15 to-sage-green/15 border border-coral-warm/30 rounded-xl p-4 mb-6 shadow-inner">
          <h4 className="font-fredoka text-lg text-gray-800 mb-2 flex items-center gap-2">
            💖 Why this helps:
          </h4>
          <p className="font-poppins text-sm text-gray-700 leading-relaxed">{activity.emotionalGoal}</p>
        </div>

        {/* Enhanced Select Button */}
        <Button 
          onClick={() => onSelect(activity)}
          className="w-full bg-gradient-to-r from-sky-blue to-lavender-soft hover:from-sky-blue/90 hover:to-lavender-soft/90 text-white font-fredoka text-lg py-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
        >
          🎉 Choose This Activity!
        </Button>
      </div>
    </Card>
  );
};

export default ActivityCard;

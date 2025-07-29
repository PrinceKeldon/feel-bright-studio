
import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Clock, Users, Lightbulb, ChevronDown, ChevronUp } from "lucide-react";
import { ActivityPrompt } from "@/data/activityDatabase";

interface ActivityCardProps {
  activity: ActivityPrompt;
  onSelect: (activity: ActivityPrompt) => void;
  selectedAge?: '5-7' | '8-10' | '5-10';
}

const ActivityCard = ({ activity, onSelect, selectedAge }: ActivityCardProps) => {
  const [showAlternatives, setShowAlternatives] = useState(false);
  const [showAllSteps, setShowAllSteps] = useState(false);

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
    <Card className={`bg-white/90 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-300 ${
      !isAgeAppropriate() ? 'opacity-75' : ''
    }`}>
      <div className="p-6">
        {/* Header */}
        <div className="flex justify-between items-start mb-4">
          <div className="flex-1">
            <h3 className="font-baloo font-semibold text-xl text-gray-800 mb-2">
              {activity.title}
            </h3>
            <p className="font-poppins text-gray-600 text-sm mb-3">
              {activity.description}
            </p>
          </div>
          <div className="text-2xl ml-2">
            {getCategoryIcon(activity.category)}
          </div>
        </div>

        {/* Badges */}
        <div className="flex flex-wrap gap-2 mb-4">
          <Badge className={getDifficultyColor(activity.difficulty)}>
            {activity.difficulty}
          </Badge>
          <Badge variant="outline" className="bg-baby-blue/20">
            <Clock className="w-3 h-3 mr-1" />
            {activity.estimatedTime}
          </Badge>
          <Badge variant="outline" className="bg-lavender-soft/20">
            <Users className="w-3 h-3 mr-1" />
            Ages {activity.ageRange}
          </Badge>
        </div>

        {/* Age Advice */}
        {getAgeAdvice() && (
          <div className="bg-sunshine-yellow/20 border border-sunshine-yellow/40 rounded-lg p-3 mb-4">
            <p className="font-poppins text-sm text-gray-700">
              💡 {getAgeAdvice()}
            </p>
          </div>
        )}

        {/* Materials Preview */}
        <div className="mb-4">
          <h4 className="font-baloo font-semibold text-gray-800 mb-2">What you'll need:</h4>
          <div className="flex flex-wrap gap-2">
            {activity.materials.slice(0, 3).map((material, index) => (
              <Badge key={index} variant="secondary" className="bg-mint-soft/30">
                {material}
              </Badge>
            ))}
            {activity.materials.length > 3 && (
              <Badge variant="secondary" className="bg-gray-200">
                +{activity.materials.length - 3} more
              </Badge>
            )}
          </div>
        </div>

        {/* Material Alternatives Toggle */}
        {activity.materialAlternatives.length > 0 && (
          <div className="mb-4">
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
            
            {showAlternatives && (
              <div className="mt-2 space-y-2">
                {activity.materialAlternatives.map((alt, index) => (
                  <div key={index} className="bg-gray-50 rounded-lg p-3">
                    <p className="font-poppins text-sm font-medium text-gray-800">
                      Instead of <span className="font-semibold">{alt.original}</span>:
                    </p>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {alt.alternatives.map((alternative, altIndex) => (
                        <Badge key={altIndex} variant="outline" className="text-xs">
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

        {/* Steps Preview */}
        <div className="mb-4">
          <h4 className="font-baloo font-semibold text-gray-800 mb-2">Steps:</h4>
          <div className="space-y-2">
            {activity.steps.slice(0, showAllSteps ? activity.steps.length : 2).map((step, index) => (
              <div key={index} className="flex gap-3">
                <span className="flex-shrink-0 w-6 h-6 bg-sky-blue text-white rounded-full flex items-center justify-center font-baloo font-semibold text-sm">
                  {index + 1}
                </span>
                <p className="font-poppins text-sm text-gray-700">{step}</p>
              </div>
            ))}
          </div>
          
          {activity.steps.length > 2 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowAllSteps(!showAllSteps)}
              className="font-poppins text-sky-blue hover:text-sky-blue/80 mt-2"
            >
              {showAllSteps ? 'Show less' : `Show ${activity.steps.length - 2} more steps`}
              {showAllSteps ? <ChevronUp className="w-4 h-4 ml-1" /> : <ChevronDown className="w-4 h-4 ml-1" />}
            </Button>
          )}
        </div>

        {/* Emotional Goal */}
        <div className="bg-coral-warm/10 border border-coral-warm/20 rounded-lg p-3 mb-4">
          <h4 className="font-baloo font-semibold text-gray-800 mb-1">Why this helps:</h4>
          <p className="font-poppins text-sm text-gray-700">{activity.emotionalGoal}</p>
        </div>

        {/* Select Button */}
        <Button 
          onClick={() => onSelect(activity)}
          className="w-full bg-sky-blue hover:bg-sky-blue/90 text-white font-baloo"
        >
          Choose This Activity!
        </Button>
      </div>
    </Card>
  );
};

export default ActivityCard;

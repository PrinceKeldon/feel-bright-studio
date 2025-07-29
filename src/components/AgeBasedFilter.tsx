
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Info, Star, Clock, Users } from "lucide-react";

interface AgeBasedFilterProps {
  childAge?: number;
  selectedAgeGroup?: string;
  onAgeGroupChange?: (ageGroup: string) => void;
}

const AgeBasedFilter = ({ 
  childAge, 
  selectedAgeGroup = "all", 
  onAgeGroupChange 
}: AgeBasedFilterProps) => {
  const [showInfo, setShowInfo] = useState(false);

  const ageGroups = [
    { id: "all", label: "All Ages", range: "5-10 years" },
    { id: "early", label: "Early Elementary", range: "5-7 years" },
    { id: "late", label: "Late Elementary", range: "8-10 years" }
  ];

  const getDifficultyInfo = (ageGroup: string) => {
    switch (ageGroup) {
      case "early":
        return {
          difficulty: "Beginner",
          color: "bg-green-100 text-green-800",
          description: "Simple activities with basic materials and easy-to-follow steps"
        };
      case "late":
        return {
          difficulty: "Intermediate",
          color: "bg-yellow-100 text-yellow-800",
          description: "More complex activities that encourage independence and creativity"
        };
      default:
        return {
          difficulty: "Mixed",
          color: "bg-blue-100 text-blue-800",
          description: "Activities suitable for various skill levels"
        };
    }
  };

  const getRecommendedGroup = (age: number) => {
    if (age >= 5 && age <= 7) return "early";
    if (age >= 8 && age <= 10) return "late";
    return "all";
  };

  const recommendedGroup = childAge ? getRecommendedGroup(childAge) : null;
  const difficultyInfo = getDifficultyInfo(selectedAgeGroup);

  return (
    <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-baloo font-semibold text-lg">Age-Appropriate Activities</h3>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setShowInfo(!showInfo)}
          className="text-gray-500 hover:text-sky-blue"
        >
          <Info className="w-4 h-4" />
        </Button>
      </div>

      {showInfo && (
        <div className="mb-4 p-3 bg-sky-blue/10 rounded-lg">
          <p className="text-sm font-poppins text-gray-700">
            Activities are labeled with difficulty levels to help you choose the best fit for your child. 
            All activities can be adapted for different skill levels.
          </p>
        </div>
      )}

      <div className="space-y-3">
        {ageGroups.map(group => (
          <Button
            key={group.id}
            variant={selectedAgeGroup === group.id ? "default" : "outline"}
            className={`w-full justify-start ${
              selectedAgeGroup === group.id 
                ? "bg-sky-blue hover:bg-sky-blue/90" 
                : "hover:bg-white/50"
            }`}
            onClick={() => onAgeGroupChange?.(group.id)}
          >
            <div className="flex items-center justify-between w-full">
              <div className="text-left">
                <div className="font-poppins font-medium">{group.label}</div>
                <div className="text-xs opacity-75">{group.range}</div>
              </div>
              <div className="flex items-center gap-2">
                {recommendedGroup === group.id && childAge && (
                  <Star className="w-4 h-4 text-yellow-500 fill-current" />
                )}
                {selectedAgeGroup === group.id && (
                  <Badge className={`text-xs ${difficultyInfo.color}`}>
                    {difficultyInfo.difficulty}
                  </Badge>
                )}
              </div>
            </div>
          </Button>
        ))}
      </div>

      {selectedAgeGroup !== "all" && (
        <div className="mt-4 pt-4 border-t border-gray-200">
          <div className="flex items-center gap-2 mb-2">
            <Badge className={`${difficultyInfo.color}`}>
              {difficultyInfo.difficulty}
            </Badge>
            <span className="text-sm font-poppins text-gray-600">
              {selectedAgeGroup === "early" ? "5-7 years" : "8-10 years"}
            </span>
          </div>
          <p className="text-sm font-poppins text-gray-600">
            {difficultyInfo.description}
          </p>
        </div>
      )}

      {childAge && recommendedGroup && (
        <div className="mt-4 p-3 bg-green-50 rounded-lg">
          <div className="flex items-center gap-2 mb-1">
            <Star className="w-4 h-4 text-green-600" />
            <span className="text-sm font-poppins font-medium text-green-800">
              Recommended for {childAge} years old
            </span>
          </div>
          <p className="text-xs font-poppins text-green-700">
            Based on your child's age, {recommendedGroup === "early" ? "Early Elementary" : "Late Elementary"} 
            activities are the best fit.
          </p>
        </div>
      )}
    </Card>
  );
};

export default AgeBasedFilter;

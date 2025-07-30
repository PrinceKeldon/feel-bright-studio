
import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Users, Filter, RotateCcw, Loader2 } from "lucide-react";
import { useActivitiesByMood } from "@/hooks/useActivities";
import ActivityCard from "./ActivityCard";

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

interface ActivitySelectorProps {
  mood: string;
  onActivitySelect: (activity: ActivityPrompt) => void;
  selectedAge?: '5-7' | '8-10' | '5-10';
}

const ActivitySelector = ({ mood, onActivitySelect, selectedAge }: ActivitySelectorProps) => {
  const [ageFilter, setAgeFilter] = useState<'5-7' | '8-10' | '5-10' | 'all'>(selectedAge || 'all');
  const [difficultyFilter, setDifficultyFilter] = useState<'easy' | 'medium' | 'hard' | 'all'>('all');
  const [categoryFilter, setCategoryFilter] = useState<'indoor' | 'outdoor' | 'creative' | 'physical' | 'mindful' | 'all'>('all');

  const { data: activities = [], isLoading, error } = useActivitiesByMood(mood);

  const filteredActivities = useMemo(() => {
    return activities.filter(activity => {
      const ageMatch = ageFilter === 'all' || activity.ageRange === ageFilter || activity.ageRange === '5-10';
      const difficultyMatch = difficultyFilter === 'all' || activity.difficulty === difficultyFilter;
      const categoryMatch = categoryFilter === 'all' || activity.category === categoryFilter;
      
      return ageMatch && difficultyMatch && categoryMatch;
    });
  }, [activities, ageFilter, difficultyFilter, categoryFilter]);

  const resetFilters = () => {
    setAgeFilter('all');
    setDifficultyFilter('all');
    setCategoryFilter('all');
  };

  const getFilterCount = () => {
    let count = 0;
    if (ageFilter !== 'all') count++;
    if (difficultyFilter !== 'all') count++;
    if (categoryFilter !== 'all') count++;
    return count;
  };

  // Convert Activity to ActivityPrompt format
  const convertToActivityPrompt = (activity: any): ActivityPrompt => ({
    id: activity.id,
    title: activity.title,
    description: activity.description,
    materials: activity.materials,
    materialAlternatives: activity.materialAlternatives,
    steps: activity.steps,
    emotionalGoal: activity.emotionalGoal,
    image: activity.image,
    ageRange: activity.ageRange,
    difficulty: activity.difficulty,
    estimatedTime: activity.estimatedTime,
    category: activity.category,
    tags: activity.tags,
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="w-8 h-8 animate-spin text-sky-blue" />
        <span className="ml-2 font-poppins text-gray-600">Loading activities...</span>
      </div>
    );
  }

  if (error) {
    return (
      <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg p-8 text-center">
        <h3 className="font-baloo font-semibold text-xl text-gray-800 mb-2">
          Oops! Something went wrong
        </h3>
        <p className="font-poppins text-gray-600">
          We couldn't load the activities right now. Please try again later.
        </p>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      {/* Filter Header */}
      <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-baloo font-semibold text-xl text-gray-800">
            Filter Activities
          </h3>
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="bg-sky-blue/20">
              <Filter className="w-3 h-3 mr-1" />
              {filteredActivities.length} activities
            </Badge>
            {getFilterCount() > 0 && (
              <Button
                variant="ghost"
                size="sm"
                onClick={resetFilters}
                className="font-poppins text-gray-600 hover:text-gray-800"
              >
                <RotateCcw className="w-4 h-4 mr-1" />
                Reset
              </Button>
            )}
          </div>
        </div>

        {/* Age Filter */}
        <div className="mb-4">
          <label className="font-poppins text-sm font-medium text-gray-700 mb-2 block">
            <Users className="w-4 h-4 inline mr-1" />
            Age Range
          </label>
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'all', label: 'All Ages' },
              { id: '5-7', label: 'Ages 5-7' },
              { id: '8-10', label: 'Ages 8-10' },
              { id: '5-10', label: 'Ages 5-10' }
            ].map((age) => (
              <Button
                key={age.id}
                variant={ageFilter === age.id ? "default" : "outline"}
                size="sm"
                onClick={() => setAgeFilter(age.id as any)}
                className={`font-poppins ${
                  ageFilter === age.id 
                    ? 'bg-sky-blue hover:bg-sky-blue/90 text-white' 
                    : 'hover:bg-sky-blue/10'
                }`}
              >
                {age.label}
              </Button>
            ))}
          </div>
        </div>

        {/* Difficulty Filter */}
        <div className="mb-4">
          <label className="font-poppins text-sm font-medium text-gray-700 mb-2 block">
            Difficulty Level
          </label>
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'all', label: 'All Levels' },
              { id: 'easy', label: 'Easy' },
              { id: 'medium', label: 'Medium' },
              { id: 'hard', label: 'Hard' }
            ].map((difficulty) => (
              <Button
                key={difficulty.id}
                variant={difficultyFilter === difficulty.id ? "default" : "outline"}
                size="sm"
                onClick={() => setDifficultyFilter(difficulty.id as any)}
                className={`font-poppins ${
                  difficultyFilter === difficulty.id 
                    ? 'bg-sky-blue hover:bg-sky-blue/90 text-white' 
                    : 'hover:bg-sky-blue/10'
                }`}
              >
                {difficulty.label}
              </Button>
            ))}
          </div>
        </div>

        {/* Category Filter */}
        <div>
          <label className="font-poppins text-sm font-medium text-gray-700 mb-2 block">
            Activity Type
          </label>
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'all', label: 'All Types' },
              { id: 'creative', label: 'Creative' },
              { id: 'physical', label: 'Physical' },
              { id: 'mindful', label: 'Mindful' },
              { id: 'indoor', label: 'Indoor' },
              { id: 'outdoor', label: 'Outdoor' }
            ].map((category) => (
              <Button
                key={category.id}
                variant={categoryFilter === category.id ? "default" : "outline"}
                size="sm"
                onClick={() => setCategoryFilter(category.id as any)}
                className={`font-poppins ${
                  categoryFilter === category.id 
                    ? 'bg-sky-blue hover:bg-sky-blue/90 text-white' 
                    : 'hover:bg-sky-blue/10'
                }`}
              >
                {category.label}
              </Button>
            ))}
          </div>
        </div>
      </Card>

      {/* Activity Grid */}
      <div className="grid md:grid-cols-2 gap-6">
        {filteredActivities.map((activity) => (
          <ActivityCard
            key={activity.id}
            activity={convertToActivityPrompt(activity)}
            onSelect={onActivitySelect}
            selectedAge={selectedAge}
          />
        ))}
      </div>

      {/* No Results */}
      {filteredActivities.length === 0 && !isLoading && (
        <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg p-8 text-center">
          <h3 className="font-baloo font-semibold text-xl text-gray-800 mb-2">
            No activities match your filters
          </h3>
          <p className="font-poppins text-gray-600 mb-4">
            Try adjusting your filter settings to see more activities
          </p>
          <Button onClick={resetFilters} className="bg-sky-blue hover:bg-sky-blue/90 text-white font-baloo">
            Reset All Filters
          </Button>
        </Card>
      )}
    </div>
  );
};

export default ActivitySelector;

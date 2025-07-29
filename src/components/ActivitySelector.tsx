
import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Users, Filter, RotateCcw } from "lucide-react";
import { ActivityPrompt, getActivitiesByMood } from "@/data/activityDatabase";
import ActivityCard from "./ActivityCard";

interface ActivitySelectorProps {
  mood: string;
  onActivitySelect: (activity: ActivityPrompt) => void;
  selectedAge?: '5-7' | '8-10' | '5-10';
}

const ActivitySelector = ({ mood, onActivitySelect, selectedAge }: ActivitySelectorProps) => {
  const [ageFilter, setAgeFilter] = useState<'5-7' | '8-10' | '5-10' | 'all'>(selectedAge || 'all');
  const [difficultyFilter, setDifficultyFilter] = useState<'easy' | 'medium' | 'hard' | 'all'>('all');
  const [categoryFilter, setCategoryFilter] = useState<'indoor' | 'outdoor' | 'creative' | 'physical' | 'mindful' | 'all'>('all');

  const activities = getActivitiesByMood(mood);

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
            {['all', '5-7', '8-10', '5-10'].map((age) => (
              <Button
                key={age}
                variant={ageFilter === age ? "default" : "outline"}
                size="sm"
                onClick={() => setAgeFilter(age as any)}
                className={`font-poppins ${
                  ageFilter === age 
                    ? 'bg-sky-blue hover:bg-sky-blue/90 text-white' 
                    : 'hover:bg-sky-blue/10'
                }`}
              >
                {age === 'all' ? 'All Ages' : `Ages ${age}`}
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
            {['all', 'easy', 'medium', 'hard'].map((difficulty) => (
              <Button
                key={difficulty}
                variant={difficultyFilter === difficulty ? "default" : "outline"}
                size="sm"
                onClick={() => setDifficultyFilter(difficulty as any)}
                className={`font-poppins capitalize ${
                  difficultyFilter === difficulty 
                    ? 'bg-sky-blue hover:bg-sky-blue/90 text-white' 
                    : 'hover:bg-sky-blue/10'
                }`}
              >
                {difficulty === 'all' ? 'All Levels' : difficulty}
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
            {['all', 'creative', 'physical', 'mindful', 'indoor', 'outdoor'].map((category) => (
              <Button
                key={category}
                variant={categoryFilter === category ? "default" : "outline"}
                size="sm"
                onClick={() => setCategoryFilter(category as any)}
                className={`font-poppins capitalize ${
                  categoryFilter === category 
                    ? 'bg-sky-blue hover:bg-sky-blue/90 text-white' 
                    : 'hover:bg-sky-blue/10'
                }`}
              >
                {category === 'all' ? 'All Types' : category}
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
            activity={activity}
            onSelect={onActivitySelect}
            selectedAge={selectedAge}
          />
        ))}
      </div>

      {/* No Results */}
      {filteredActivities.length === 0 && (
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


import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Search, Filter, Grid, List, Loader2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useActivities, transformDatabaseActivity, MaterialAlternative } from "@/hooks/useActivities";
import ActivityCard from "./ActivityCard";

interface ActivityPrompt {
  id: string;
  title: string;
  description: string;
  materials: string[];
  materialAlternatives: MaterialAlternative[];
  steps: string[];
  emotionalGoal: string;
  image: string;
  ageRange: '5-7' | '8-10' | '5-10';
  difficulty: 'easy' | 'medium' | 'hard';
  estimatedTime: string;
  category: 'indoor' | 'outdoor' | 'creative' | 'physical' | 'mindful';
  tags: string[];
}

interface ActivityBrowserProps {
  onActivitySelect: (activity: ActivityPrompt) => void;
  selectedAge?: '5-7' | '8-10' | '5-10';
}

const ActivityBrowser = ({ onActivitySelect, selectedAge }: ActivityBrowserProps) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedMood, setSelectedMood] = useState<string>("all");
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sortBy, setSortBy] = useState<'difficulty' | 'time' | 'mood'>('mood');

  const { data: rawActivities = [], isLoading, error } = useActivities();

  const allActivities = rawActivities.map(activity => ({
    ...transformDatabaseActivity(activity),
    mood: activity.mood
  }));

  const filteredActivities = allActivities.filter(activity => {
    const matchesSearch = searchTerm === "" || 
      activity.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      activity.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      activity.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesMood = selectedMood === "all" || activity.mood === selectedMood;
    
    return matchesSearch && matchesMood;
  });

  const sortedActivities = [...filteredActivities].sort((a, b) => {
    switch (sortBy) {
      case 'difficulty': {
        const difficultyOrder = { 'easy': 1, 'medium': 2, 'hard': 3 };
        return difficultyOrder[a.difficulty] - difficultyOrder[b.difficulty];
      }
      case 'time':
        return a.estimatedTime.localeCompare(b.estimatedTime);
      case 'mood':
      default:
        return a.mood.localeCompare(b.mood);
    }
  });

  const availableMoods = [...new Set(allActivities.map(activity => activity.mood))];

  const moodColors: Record<string, string> = {
    sad: 'bg-blue-200 text-blue-800',
    anxious: 'bg-purple-200 text-purple-800',
    excited: 'bg-yellow-200 text-yellow-800',
    bored: 'bg-gray-200 text-gray-800',
    happy: 'bg-green-200 text-green-800',
    frustrated: 'bg-red-200 text-red-800',
    angry: 'bg-red-200 text-red-800',
    scared: 'bg-purple-200 text-purple-800'
  };

  const moodEmojis: Record<string, string> = {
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
      {/* Search and Filter Header */}
      <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg p-6">
        <div className="flex flex-col md:flex-row gap-4 items-center">
          {/* Search */}
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                placeholder="Search activities..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 font-poppins"
              />
            </div>
          </div>

          {/* Mood Filter */}
          <div className="flex flex-wrap gap-2">
            <Button
              variant={selectedMood === "all" ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedMood("all")}
              className="font-poppins"
            >
              All Moods
            </Button>
            {availableMoods.map(mood => (
              <Button
                key={mood}
                variant={selectedMood === mood ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedMood(mood)}
                className="font-poppins capitalize"
              >
                {moodEmojis[mood] || '❓'} {mood}
              </Button>
            ))}
          </div>

          {/* View Controls */}
          <div className="flex gap-2">
            <Button
              variant={viewMode === 'grid' ? "default" : "outline"}
              size="sm"
              onClick={() => setViewMode('grid')}
            >
              <Grid className="w-4 h-4" />
            </Button>
            <Button
              variant={viewMode === 'list' ? "default" : "outline"}
              size="sm"
              onClick={() => setViewMode('list')}
            >
              <List className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Sort Options */}
        <div className="flex items-center gap-2 mt-4">
          <span className="font-poppins text-sm text-gray-600">Sort by:</span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as 'difficulty' | 'time' | 'mood')}
            className="px-3 py-1 border rounded font-poppins text-sm"
          >
            <option value="mood">Mood</option>
            <option value="difficulty">Difficulty</option>
            <option value="time">Time</option>
          </select>
        </div>
      </Card>

      {/* Results Count */}
      <div className="flex justify-between items-center">
        <p className="font-poppins text-gray-600">
          {sortedActivities.length} activities found
        </p>
        {searchTerm && (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setSearchTerm("")}
            className="font-poppins text-gray-600"
          >
            Clear search
          </Button>
        )}
      </div>

      {/* Activity Results */}
      <div className={viewMode === 'grid' ? "grid md:grid-cols-2 gap-6" : "space-y-4"}>
        {sortedActivities.map((activity) => (
          <div key={activity.id} className="relative">
            {/* Mood Badge */}
            <Badge 
              className={`absolute -top-2 -right-2 z-10 ${moodColors[activity.mood] || 'bg-gray-200 text-gray-800'}`}
            >
              {moodEmojis[activity.mood] || '❓'} {activity.mood}
            </Badge>
            
            <ActivityCard
              activity={activity as ActivityPrompt}
              onSelect={onActivitySelect}
              selectedAge={selectedAge}
            />
          </div>
        ))}
      </div>

      {/* No Results */}
      {sortedActivities.length === 0 && !isLoading && (
        <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg p-8 text-center">
          <h3 className="font-baloo font-semibold text-xl text-gray-800 mb-2">
            No activities found
          </h3>
          <p className="font-poppins text-gray-600 mb-4">
            Try adjusting your search or filter settings
          </p>
          <Button 
            onClick={() => {
              setSearchTerm("");
              setSelectedMood("all");
            }}
            className="bg-sky-blue hover:bg-sky-blue/90 text-white font-baloo"
          >
            Clear All Filters
          </Button>
        </Card>
      )}
    </div>
  );
};

export default ActivityBrowser;

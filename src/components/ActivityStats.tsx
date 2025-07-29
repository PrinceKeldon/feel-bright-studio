
import { useMemo } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { expandedActivityDatabase } from "@/data/activityDatabase";

const ActivityStats = () => {
  const stats = useMemo(() => {
    const allActivities = Object.values(expandedActivityDatabase).flat();
    
    const totalActivities = allActivities.length;
    
    const moodCounts = Object.entries(expandedActivityDatabase).map(([mood, activities]) => ({
      mood,
      count: activities.length,
      percentage: (activities.length / totalActivities) * 100
    }));

    const difficultyCounts = allActivities.reduce((acc, activity) => {
      acc[activity.difficulty] = (acc[activity.difficulty] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    const categoryCounts = allActivities.reduce((acc, activity) => {
      acc[activity.category] = (acc[activity.category] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    const ageCounts = allActivities.reduce((acc, activity) => {
      acc[activity.ageRange] = (acc[activity.ageRange] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    const averageSteps = allActivities.reduce((sum, activity) => sum + activity.steps.length, 0) / totalActivities;
    const averageMaterials = allActivities.reduce((sum, activity) => sum + activity.materials.length, 0) / totalActivities;

    return {
      totalActivities,
      moodCounts,
      difficultyCounts,
      categoryCounts,
      ageCounts,
      averageSteps: Math.round(averageSteps),
      averageMaterials: Math.round(averageMaterials)
    };
  }, []);

  const moodEmojis = {
    sad: '😢',
    anxious: '😰',
    excited: '🤩',
    bored: '😐',
    happy: '😊',
    frustrated: '😤'
  };

  const categoryEmojis = {
    creative: '🎨',
    physical: '🏃',
    mindful: '🧘',
    outdoor: '🌳',
    indoor: '🏠'
  };

  return (
    <div className="space-y-6">
      {/* Overview Stats */}
      <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg p-6">
        <h2 className="font-baloo font-bold text-2xl text-gray-800 mb-6">Activity Library Overview</h2>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="text-center">
            <div className="text-3xl font-baloo font-bold text-sky-blue">{stats.totalActivities}</div>
            <div className="font-poppins text-sm text-gray-600">Total Activities</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-baloo font-bold text-sage-green">{stats.averageSteps}</div>
            <div className="font-poppins text-sm text-gray-600">Avg Steps</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-baloo font-bold text-coral-warm">{stats.averageMaterials}</div>
            <div className="font-poppins text-sm text-gray-600">Avg Materials</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-baloo font-bold text-sunshine-yellow">6</div>
            <div className="font-poppins text-sm text-gray-600">Mood Categories</div>
          </div>
        </div>
      </Card>

      {/* Mood Distribution */}
      <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg p-6">
        <h3 className="font-baloo font-semibold text-xl text-gray-800 mb-4">Activities by Mood</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {stats.moodCounts.map(({ mood, count, percentage }) => (
            <div key={mood} className="text-center p-4 bg-gray-50 rounded-lg">
              <div className="text-2xl mb-2">{moodEmojis[mood as keyof typeof moodEmojis]}</div>
              <div className="font-baloo font-semibold text-lg capitalize">{mood}</div>
              <div className="font-poppins text-sm text-gray-600">{count} activities</div>
              <div className="font-poppins text-xs text-gray-500">{percentage.toFixed(1)}%</div>
            </div>
          ))}
        </div>
      </Card>

      {/* Difficulty & Category Distribution */}
      <div className="grid md:grid-cols-2 gap-6">
        <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg p-6">
          <h3 className="font-baloo font-semibold text-xl text-gray-800 mb-4">Difficulty Levels</h3>
          <div className="space-y-3">
            {Object.entries(stats.difficultyCounts).map(([difficulty, count]) => (
              <div key={difficulty} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Badge 
                    className={
                      difficulty === 'easy' ? 'bg-sage-green text-white' :
                      difficulty === 'medium' ? 'bg-sunshine-yellow text-gray-800' :
                      'bg-coral-warm text-white'
                    }
                  >
                    {difficulty}
                  </Badge>
                </div>
                <div className="font-poppins text-sm text-gray-600">{count} activities</div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg p-6">
          <h3 className="font-baloo font-semibold text-xl text-gray-800 mb-4">Activity Categories</h3>
          <div className="space-y-3">
            {Object.entries(stats.categoryCounts).map(([category, count]) => (
              <div key={category} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-xl">{categoryEmojis[category as keyof typeof categoryEmojis]}</span>
                  <span className="font-poppins capitalize">{category}</span>
                </div>
                <div className="font-poppins text-sm text-gray-600">{count} activities</div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Age Distribution */}
      <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg p-6">
        <h3 className="font-baloo font-semibold text-xl text-gray-800 mb-4">Age Range Distribution</h3>
        <div className="grid grid-cols-3 gap-4">
          {Object.entries(stats.ageCounts).map(([ageRange, count]) => (
            <div key={ageRange} className="text-center p-4 bg-gray-50 rounded-lg">
              <div className="font-baloo font-semibold text-lg">Ages {ageRange}</div>
              <div className="font-poppins text-sm text-gray-600">{count} activities</div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};

export default ActivityStats;

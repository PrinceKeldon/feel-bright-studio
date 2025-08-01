
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { RefreshCw, Sun, CloudRain, Wind, Cloud, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ActivityVarietyControlsProps {
  onRequestDifferent: (forceDifferent: boolean, weather?: string) => void;
  onWeatherChange: (weather: 'sunny' | 'rainy' | 'windy' | 'cloudy' | null) => void;
  sessionStats: {
    viewedCount: number;
    rejectedCount: number;
    categoryDistribution: Record<string, number>;
    outdoorShown: number;
  };
  outdoorCount: number;
  currentWeather?: 'sunny' | 'rainy' | 'windy' | 'cloudy' | null;
  disabled?: boolean;
}

const weatherOptions = [
  { key: 'sunny', icon: Sun, label: 'Sunny Day', color: 'bg-yellow-100 text-yellow-800 border-yellow-300' },
  { key: 'rainy', icon: CloudRain, label: 'Rainy Day', color: 'bg-blue-100 text-blue-800 border-blue-300' },
  { key: 'windy', icon: Wind, label: 'Windy Day', color: 'bg-green-100 text-green-800 border-green-300' },
  { key: 'cloudy', icon: Cloud, label: 'Cloudy Day', color: 'bg-gray-100 text-gray-800 border-gray-300' },
] as const;

export const ActivityVarietyControls = ({
  onRequestDifferent,
  onWeatherChange,
  sessionStats,
  outdoorCount,
  currentWeather,
  disabled = false
}: ActivityVarietyControlsProps) => {
  const [isChangingWeather, setIsChangingWeather] = useState(false);

  const handleDifferentActivity = () => {
    onRequestDifferent(true);
  };

  const handleWeatherSelect = (weather: 'sunny' | 'rainy' | 'windy' | 'cloudy') => {
    const newWeather = currentWeather === weather ? null : weather;
    onWeatherChange(newWeather);
    setIsChangingWeather(false);
    if (newWeather) {
      onRequestDifferent(true, newWeather);
    }
  };

  const totalShown = sessionStats.viewedCount;
  const categoriesUsed = Object.keys(sessionStats.categoryDistribution).length;

  return (
    <div className="space-y-4 p-4 bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl border border-purple-200">
      {/* Activity Variety Stats */}
      <div className="flex flex-wrap gap-2 text-sm">
        <Badge variant="secondary" className="text-purple-700 bg-purple-100">
          {totalShown} activities explored
        </Badge>
        <Badge variant="secondary" className="text-blue-700 bg-blue-100">
          {categoriesUsed} different types
        </Badge>
        {outdoorCount > 0 && (
          <Badge variant="secondary" className="text-green-700 bg-green-100">
            {outdoorCount} outdoor options
          </Badge>
        )}
        {sessionStats.rejectedCount > 0 && (
          <Badge variant="secondary" className="text-orange-700 bg-orange-100">
            {sessionStats.rejectedCount} skipped
          </Badge>
        )}
      </div>

      {/* Main Controls */}
      <div className="flex flex-col sm:flex-row gap-3">
        <Button
          onClick={handleDifferentActivity}
          disabled={disabled}
          className="flex-1 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white shadow-md hover:shadow-lg transition-all duration-200"
        >
          <Sparkles className="w-4 h-4 mr-2" />
          I Want Something Different!
        </Button>
        
        <Button
          onClick={() => setIsChangingWeather(!isChangingWeather)}
          disabled={disabled}
          variant="outline"
          className="flex-1 border-purple-300 hover:bg-purple-50"
        >
          <RefreshCw className="w-4 h-4 mr-2" />
          Match My Day
        </Button>
      </div>

      {/* Weather Selection */}
      {isChangingWeather && (
        <div className="grid grid-cols-2 gap-2 p-3 bg-white rounded-lg border border-purple-200">
          <p className="col-span-2 text-sm font-medium text-purple-700 mb-2">
            What's your day like?
          </p>
          {weatherOptions.map(({ key, icon: Icon, label, color }) => (
            <Button
              key={key}
              onClick={() => handleWeatherSelect(key)}
              variant="outline"
              className={cn(
                "h-auto p-3 justify-start text-left border-2 transition-all duration-200",
                currentWeather === key 
                  ? `${color} border-current shadow-md` 
                  : "hover:bg-purple-50 border-purple-200"
              )}
              disabled={disabled}
            >
              <Icon className="w-5 h-5 mr-2 flex-shrink-0" />
              <span className="text-sm">{label}</span>
            </Button>
          ))}
        </div>
      )}

      {/* Current Weather Display */}
      {currentWeather && (
        <div className="flex items-center justify-between p-2 bg-white rounded-lg border border-purple-200">
          <div className="flex items-center gap-2">
            {(() => {
              const weather = weatherOptions.find(w => w.key === currentWeather);
              const Icon = weather?.icon || Sun;
              return (
                <>
                  <Icon className="w-4 h-4 text-purple-600" />
                  <span className="text-sm font-medium text-purple-700">
                    Showing {weather?.label.toLowerCase()} activities
                  </span>
                </>
              );
            })()}
          </div>
          <Button
            onClick={() => onWeatherChange(null)}
            variant="ghost"
            size="sm"
            className="text-purple-600 hover:text-purple-700"
            disabled={disabled}
          >
            Clear
          </Button>
        </div>
      )}

      {/* Tips for Parents */}
      {totalShown > 5 && (
        <div className="text-xs text-purple-600 bg-purple-50 p-2 rounded border border-purple-200">
          <span className="font-medium">Parent tip:</span> Great variety! Your child has explored {totalShown} activities 
          across {categoriesUsed} different categories. This helps build diverse coping skills.
        </div>
      )}
    </div>
  );
};

import { useActivities } from '@/hooks/useActivities';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Progress } from '@/components/ui/progress';
import { 
  CheckCircle, 
  AlertCircle, 
  Loader2, 
  RefreshCw, 
  Database,
  Activity,
  Palette,
  TreePine,
  Users,
  Heart
} from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useState } from 'react';
import { useToast } from '@/components/ui/use-toast';

export const ActivitySystemStatus = () => {
  const { data: activities, isLoading, error, refetch } = useActivities();
  const [isSeeding, setIsSeeding] = useState(false);
  const { toast } = useToast();

  const handleSeedActivities = async () => {
    setIsSeeding(true);
    try {
      const { data, error } = await supabase.functions.invoke('seed-activities');
      
      if (error) throw error;
      
      toast({
        title: "Activities Updated! 🎉",
        description: `Successfully added ${data.success} comprehensive activities to the database`,
      });
      
      // Refresh the activities list
      refetch();
    } catch (error: any) {
      console.error('Error seeding activities:', error);
      toast({
        title: "Error seeding activities",
        description: error.message || "Failed to seed activities",
        variant: "destructive",
      });
    } finally {
      setIsSeeding(false);
    }
  };

  // Enhanced activity analysis
  const activityStats = activities.reduce((stats, activity) => {
    const categories = Array.isArray(activity.categories) ? activity.categories : [];
    const tags = Array.isArray(activity.tags) ? activity.tags : [];
    
    // Count by mood
    stats.moods[activity.mood] = (stats.moods[activity.mood] || 0) + 1;
    
    // Count by categories
    categories.forEach((category: string) => {
      stats.categories[category] = (stats.categories[category] || 0) + 1;
    });
    
    // Count by location
    if (activity.outdoor && !activity.indoor) {
      stats.locations.outdoor++;
    } else if (activity.indoor && !activity.outdoor) {
      stats.locations.indoor++;
    } else if (activity.indoor && activity.outdoor) {
      stats.locations.both++;
    }
    
    // Count by age ranges
    if (activity.age_min === 5 && activity.age_max === 7) {
      stats.ageRanges['5-7']++;
    } else if (activity.age_min === 8 && activity.age_max === 10) {
      stats.ageRanges['8-10']++;
    } else {
      stats.ageRanges['5-10']++;
    }
    
    // Count by difficulty
    const difficulty = activity.difficulty_level === 1 ? 'easy' : 
                     activity.difficulty_level === 2 ? 'medium' : 'hard';
    stats.difficulty[difficulty]++;
    
    // Average duration
    stats.totalDuration += activity.duration_minutes;
    
    return stats;
  }, {
    moods: {} as Record<string, number>,
    categories: {} as Record<string, number>,
    locations: { indoor: 0, outdoor: 0, both: 0 },
    ageRanges: { '5-7': 0, '8-10': 0, '5-10': 0 },
    difficulty: { easy: 0, medium: 0, hard: 0 },
    totalDuration: 0
  });

  const averageDuration = activities.length > 0 ? Math.round(activityStats.totalDuration / activities.length) : 0;
  const outdoorPercentage = activities.length > 0 ? Math.round(((activityStats.locations.outdoor + activityStats.locations.both) / activities.length) * 100) : 0;

  if (isLoading) {
    return (
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center space-x-2">
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>Loading activity system status...</span>
          </div>
        </CardContent>
      </Card>
    );
  }

  const totalExpected = 50; // Expected total activities for comprehensive coverage
  const completionPercentage = Math.round((activities.length / totalExpected) * 100);

  return (
    <div className="space-y-6">
      {/* System Overview */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Database className="w-5 h-5" />
            Activity System Status
          </CardTitle>
        </CardHeader>
        <CardContent>
          {error ? (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>
                Error loading activities: {error}
              </AlertDescription>
            </Alert>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="font-medium">
                    {activities.length} Activities Loaded
                  </span>
                </div>
                <Button
                  onClick={handleSeedActivities}
                  disabled={isSeeding}
                  variant="outline"
                  size="sm"
                >
                  {isSeeding ? (
                    <Loader2 className="w-4 h-4 animate-spin mr-2" />
                  ) : (
                    <RefreshCw className="w-4 h-4 mr-2" />
                  )}
                  {isSeeding ? 'Adding...' : 'Add More Activities'}
                </Button>
              </div>
              
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Database Completeness</span>
                  <span>{completionPercentage}%</span>
                </div>
                <Progress value={completionPercentage} className="h-2" />
                <p className="text-xs text-gray-600">
                  {activities.length} of {totalExpected} comprehensive activities
                </p>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {activities.length > 0 && (
        <>
          {/* Activity Distribution */}
          <div className="grid md:grid-cols-2 gap-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base">
                  <Heart className="w-4 h-4" />
                  Mood Coverage
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {Object.entries(activityStats.moods).map(([mood, count]) => (
                    <div key={mood} className="flex justify-between items-center">
                      <span className="capitalize text-sm">{mood}</span>
                      <Badge variant="secondary">{count}</Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base">
                  <Palette className="w-4 h-4" />
                  Activity Types
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {Object.entries(activityStats.categories).slice(0, 6).map(([category, count]) => (
                    <div key={category} className="flex justify-between items-center">
                      <span className="capitalize text-sm">{category}</span>
                      <Badge variant="outline">{count}</Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Location and Demographics */}
          <div className="grid md:grid-cols-3 gap-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base">
                  <TreePine className="w-4 h-4" />
                  Location Mix
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm">Indoor Only</span>
                    <Badge>{activityStats.locations.indoor}</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Outdoor Only</span>
                    <Badge>{activityStats.locations.outdoor}</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Both</span>
                    <Badge>{activityStats.locations.both}</Badge>
                  </div>
                  <div className="pt-2 border-t">
                    <p className="text-xs text-green-600">
                      {outdoorPercentage}% include outdoor options
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base">
                  <Users className="w-4 h-4" />
                  Age Ranges
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {Object.entries(activityStats.ageRanges).map(([range, count]) => (
                    <div key={range} className="flex justify-between">
                      <span className="text-sm">{range} years</span>
                      <Badge variant="outline">{count}</Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base">
                  <Activity className="w-4 h-4" />
                  Difficulty Mix
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {Object.entries(activityStats.difficulty).map(([level, count]) => (
                    <div key={level} className="flex justify-between">
                      <span className="capitalize text-sm">{level}</span>
                      <Badge variant="outline">{count}</Badge>
                    </div>
                  ))}
                  <div className="pt-2 border-t">
                    <p className="text-xs text-blue-600">
                      Avg: {averageDuration} minutes
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Recommendations */}
          {activities.length < totalExpected && (
            <Alert>
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>
                <strong>Recommendation:</strong> Add more activities for better variety! 
                Current database has {activities.length} activities. Adding more will provide 
                better mood-specific matches and reduce repetition.
              </AlertDescription>
            </Alert>
          )}

          {outdoorPercentage < 30 && (
            <Alert>
              <TreePine className="h-4 w-4" />
              <AlertDescription>
                <strong>Outdoor Activities:</strong> Only {outdoorPercentage}% of activities 
                include outdoor options. Consider adding more nature-based activities.
              </AlertDescription>
            </Alert>
          )}
        </>
      )}
    </div>
  );
};

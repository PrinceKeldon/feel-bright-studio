
import React, { useEffect, useState } from 'react';
import { useActivities, transformDatabaseActivity } from '@/hooks/useActivities';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export const ActivityTestDisplay: React.FC = () => {
  const { data: activities, isLoading } = useActivities();
  const [testResults, setTestResults] = useState<any>({});

  useEffect(() => {
    const testAllMoods = async () => {
      if (isLoading || !activities.length) return;
      
      const moods = ['happy', 'sad', 'anxious', 'frustrated', 'excited', 'bored'];
      const results: any = {};
      
      for (const mood of moods) {
        const moodActivities = activities.filter(activity => activity.mood === mood);
        const transformedActivities = moodActivities.map(transformDatabaseActivity);
        
        results[mood] = {
          count: transformedActivities.length,
          activities: transformedActivities.map(a => ({
            title: a.title,
            hasAlternatives: a.materialAlternatives.length > 0,
            hasRichMessages: a.supportiveMessages.encouragement.length > 50,
            stepCount: a.steps.length,
            materialCount: a.materials.length
          }))
        };
      }
      
      setTestResults(results);
      console.log('Comprehensive Activity Test Results:', results);
    };

    testAllMoods();
  }, [activities, isLoading]);

  if (isLoading) {
    return <div className="p-4">Loading activity test...</div>;
  }

  return (
    <div className="p-4 space-y-4">
      <h2 className="text-2xl font-bold text-primary">Comprehensive Activity System Status</h2>
      
      {Object.entries(testResults).map(([mood, data]: [string, any]) => (
        <Card key={mood} className="w-full">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span className="capitalize">{mood} Mood</span>
              <Badge variant={data.count >= 6 ? "default" : "destructive"}>
                {data.count} Activities
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {data.activities?.map((activity: any, index: number) => (
                <div key={index} className="flex items-center justify-between text-sm">
                  <span className="font-medium">{activity.title}</span>
                  <div className="flex gap-2">
                    <Badge variant={activity.hasAlternatives ? "default" : "outline"} className="text-xs">
                      {activity.hasAlternatives ? "✓ Alternatives" : "No Alt."}
                    </Badge>
                    <Badge variant={activity.hasRichMessages ? "default" : "outline"} className="text-xs">
                      {activity.hasRichMessages ? "✓ Rich Messages" : "Basic Msg"}
                    </Badge>
                    <Badge variant={activity.stepCount >= 6 ? "default" : "outline"} className="text-xs">
                      {activity.stepCount} Steps
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
            
            {data.count < 6 && (
              <div className="mt-4 p-3 bg-yellow-50 rounded-lg">
                <p className="text-yellow-800 text-sm font-medium">
                  ⚠️ This mood needs {6 - data.count} more activities to reach our target of 6-8 per mood.
                </p>
              </div>
            )}
            
            {data.count >= 6 && (
              <div className="mt-4 p-3 bg-green-50 rounded-lg">
                <p className="text-green-800 text-sm font-medium">
                  ✅ Great! This mood has comprehensive activity coverage.
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      ))}
      
      <div className="mt-6 p-4 bg-blue-50 rounded-lg">
        <h3 className="font-bold text-blue-900 mb-2">System Overview</h3>
        <p className="text-blue-800 text-sm">
          This test verifies that our comprehensive activity system is working correctly. 
          Each mood should have 6-8 engaging activities with material alternatives, 
          detailed steps, and supportive messages.
        </p>
      </div>
    </div>
  );
};

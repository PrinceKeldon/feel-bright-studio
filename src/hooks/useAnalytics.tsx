
import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from './useAuth';

export interface AnalyticsData {
  totalMoodLogs: number;
  totalActivitiesCompleted: number;
  totalFavorites: number;
  moodTrends: { mood: string; count: number }[];
  activityTrends: { activity_title: string; count: number }[];
  recentActivity: {
    date: string;
    mood_count: number;
    activity_count: number;
  }[];
}

export const useAnalytics = (childProfileId?: string, dateRange: number = 30) => {
  const { user } = useAuth();
  const [analytics, setAnalytics] = useState<AnalyticsData | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchAnalytics = async () => {
    if (!user) {
      setAnalytics(null);
      setLoading(false);
      return;
    }

    try {
      const since = new Date();
      since.setDate(since.getDate() - dateRange);
      const sinceIso = since.toISOString();

      // Build separate queries for each table
      let moodQuery = supabase
        .from('mood_logs')
        .select('*')
        .gte('created_at', sinceIso);

      let activityQuery = supabase
        .from('activity_history')
        .select('*')
        .gte('created_at', sinceIso);

      let favoritesQuery = supabase
        .from('favorites')
        .select('*')
        .gte('created_at', sinceIso);

      // Apply child filter if specified
      if (childProfileId) {
        moodQuery = moodQuery.eq('child_profile_id', childProfileId);
        activityQuery = activityQuery.eq('child_profile_id', childProfileId);
        favoritesQuery = favoritesQuery.eq('child_profile_id', childProfileId);
      }

      // Fetch all data concurrently
      const [moodLogsResult, activityHistoryResult, favoritesResult] = await Promise.all([
        moodQuery,
        activityQuery,
        favoritesQuery
      ]);

      if (moodLogsResult.error) throw moodLogsResult.error;
      if (activityHistoryResult.error) throw activityHistoryResult.error;
      if (favoritesResult.error) throw favoritesResult.error;

      const moodLogs = moodLogsResult.data || [];
      const activityHistory = activityHistoryResult.data || [];
      const favorites = favoritesResult.data || [];

      // Calculate mood trends
      const moodCounts = moodLogs.reduce((acc: Record<string, number>, log) => {
        acc[log.mood] = (acc[log.mood] || 0) + 1;
        return acc;
      }, {});

      const moodTrends = Object.entries(moodCounts)
        .map(([mood, count]) => ({ mood, count }))
        .sort((a, b) => b.count - a.count)
        .slice(0, 5);

      // Calculate activity trends
      const activityCounts = activityHistory.reduce((acc: Record<string, number>, activity) => {
        if (activity.completed) {
          acc[activity.activity_title] = (acc[activity.activity_title] || 0) + 1;
        }
        return acc;
      }, {});

      const activityTrends = Object.entries(activityCounts)
        .map(([activity_title, count]) => ({ activity_title, count }))
        .sort((a, b) => b.count - a.count)
        .slice(0, 5);

      // Calculate recent activity (last 7 days)
      const recentActivity = [];
      for (let i = 6; i >= 0; i--) {
        const date = new Date();
        date.setDate(date.getDate() - i);
        const dateStr = date.toISOString().split('T')[0];

        const mood_count = moodLogs.filter(log => 
          log.created_at.startsWith(dateStr)
        ).length;

        const activity_count = activityHistory.filter(activity => 
          activity.created_at.startsWith(dateStr) && activity.completed
        ).length;

        recentActivity.push({
          date: dateStr,
          mood_count,
          activity_count
        });
      }

      setAnalytics({
        totalMoodLogs: moodLogs.length,
        totalActivitiesCompleted: activityHistory.filter(a => a.completed).length,
        totalFavorites: favorites.length,
        moodTrends,
        activityTrends,
        recentActivity
      });

    } catch (error: any) {
      console.error('Error fetching analytics:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAnalytics();
  }, [user, childProfileId, dateRange]);

  return {
    analytics,
    loading,
    refetch: fetchAnalytics,
  };
};

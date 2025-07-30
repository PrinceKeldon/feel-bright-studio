import React, { useState, useEffect } from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/components/ui/use-toast";
import { useAnalytics } from '@/hooks/useAnalytics';
import { ChildProfile } from '@/hooks/useChildProfiles';
import { AnalyticsData } from '@/hooks/useAnalytics';
import { Button } from '@/components/ui/button';
import { exportAnalyticsReportToPDF } from "@/utils/pdfExport";
import { Download } from "lucide-react";

interface CaregiverAnalyticsProps {
  childProfile: ChildProfile;
}

const CaregiverAnalytics = ({ childProfile }: CaregiverAnalyticsProps) => {
  const [dateRange, setDateRange] = useState<number>(30);
  const { analytics, loading, refetch } = useAnalytics(childProfile.id, dateRange);
  const { toast } = useToast();
  const [exportingPDF, setExportingPDF] = useState(false);

  useEffect(() => {
    refetch();
  }, [dateRange, refetch]);

  const handleDateRangeChange = (value: string) => {
    setDateRange(parseInt(value));
  };

  const handleExportReport = async () => {
    if (!analytics) return;
    
    setExportingPDF(true);
    try {
      await exportAnalyticsReportToPDF(childProfile.name, analytics);
      toast({
        title: "Report exported successfully!",
        description: `${childProfile.name}'s activity report has been downloaded as a PDF.`,
      });
    } catch (error) {
      toast({
        title: "Export failed",
        description: "There was an error exporting the report. Please try again.",
        variant: "destructive",
      });
    } finally {
      setExportingPDF(false);
    }
  };

  if (loading) {
    return <p>Loading analytics...</p>;
  }

  if (!analytics) {
    return <p>No analytics data available for this child.</p>;
  }

  return (
    <div className="space-y-6">
      {/* Header with Export Button */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-baloo font-bold text-gray-800">
            {childProfile.name}'s Activity Insights
          </h2>
          <p className="font-poppins text-gray-600">
            Track mood patterns and activity preferences over the last {dateRange} days
          </p>
        </div>
        
        <Button
          onClick={handleExportReport}
          disabled={exportingPDF || !analytics}
          className="bg-sky-blue hover:bg-sky-blue/90 text-white"
        >
          <Download className="w-4 h-4 mr-2" />
          {exportingPDF ? 'Exporting...' : 'Export PDF Report'}
        </Button>
      </div>

      {/* Date Range Selector */}
      <div className="mb-4">
        <Label htmlFor="dateRange" className="block text-sm font-medium text-gray-700">
          Date Range
        </Label>
        <Select onValueChange={handleDateRangeChange}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Select date range" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="7">Last 7 Days</SelectItem>
            <SelectItem value="30">Last 30 Days</SelectItem>
            <SelectItem value="90">Last 90 Days</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Summary Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="text-center">
            <div className="text-3xl font-bold text-sky-blue">{analytics.totalMoodLogs}</div>
            <div className="text-sm text-gray-600">Total Mood Logs</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="text-center">
            <div className="text-3xl font-bold text-sage-green">{analytics.totalActivitiesCompleted}</div>
            <div className="text-sm text-gray-600">Activities Completed</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="text-center">
            <div className="text-3xl font-bold text-coral-warm">{analytics.totalFavorites}</div>
            <div className="text-sm text-gray-600">Favorites</div>
          </CardContent>
        </Card>
      </div>

      {/* Mood Trends */}
      <div className="mb-6">
        <h3 className="text-xl font-baloo font-semibold text-gray-800 mb-3">
          Mood Trends
        </h3>
        {analytics.moodTrends.length > 0 ? (
          <ul className="list-disc pl-5">
            {analytics.moodTrends.map((trend) => (
              <li key={trend.mood} className="font-poppins text-gray-700">
                {trend.mood}: {trend.count} times
              </li>
            ))}
          </ul>
        ) : (
          <p className="font-poppins text-gray-600">No mood data available.</p>
        )}
      </div>

      {/* Activity Trends */}
      <div className="mb-6">
        <h3 className="text-xl font-baloo font-semibold text-gray-800 mb-3">
          Favorite Activities
        </h3>
        {analytics.activityTrends.length > 0 ? (
          <ul className="list-disc pl-5">
            {analytics.activityTrends.map((trend) => (
              <li key={trend.activity_title} className="font-poppins text-gray-700">
                {trend.activity_title}: {trend.count} times
              </li>
            ))}
          </ul>
        ) : (
          <p className="font-poppins text-gray-600">No activity data available.</p>
        )}
      </div>

      {/* Recent Activity */}
      <div>
        <h3 className="text-xl font-baloo font-semibold text-gray-800 mb-3">
          Recent Activity (Last 7 Days)
        </h3>
        <div className="overflow-x-auto">
          <table className="min-w-full leading-normal">
            <thead>
              <tr>
                <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Date
                </th>
                <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Mood Logs
                </th>
                <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Activities Completed
                </th>
              </tr>
            </thead>
            <tbody>
              {analytics.recentActivity.map((item) => (
                <tr key={item.date}>
                  <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                    <p className="text-gray-900 whitespace-no-wrap">{item.date}</p>
                  </td>
                  <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                    <p className="text-gray-900 whitespace-no-wrap">{item.mood_count}</p>
                  </td>
                  <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                    <p className="text-gray-900 whitespace-no-wrap">{item.activity_count}</p>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default CaregiverAnalytics;

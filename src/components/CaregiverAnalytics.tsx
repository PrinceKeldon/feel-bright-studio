
import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useAnalytics } from "@/hooks/useAnalytics";
import { useChildProfiles } from "@/hooks/useChildProfiles";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from "recharts";
import { TrendingUp, Heart, Calendar, Star } from "lucide-react";

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8'];

const CaregiverAnalytics = () => {
  const { profiles } = useChildProfiles();
  const [selectedChildId, setSelectedChildId] = useState<string>("all");
  const [dateRange, setDateRange] = useState<number>(30);
  const { analytics, loading } = useAnalytics(selectedChildId === "all" ? undefined : selectedChildId, dateRange);

  const selectedChild = profiles.find(p => p.id === selectedChildId);

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded w-1/3 mb-4"></div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            {Array(4).fill(null).map((_, i) => (
              <div key={i} className="h-32 bg-gray-200 rounded"></div>
            ))}
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="h-64 bg-gray-200 rounded"></div>
            <div className="h-64 bg-gray-200 rounded"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-2xl font-baloo font-bold text-gray-800">Analytics & Insights</h3>
        <div className="flex gap-4">
          <Select value={selectedChildId} onValueChange={setSelectedChildId}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="All children" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All children</SelectItem>
              {profiles.map((profile) => (
                <SelectItem key={profile.id} value={profile.id}>
                  {profile.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          
          <Select value={dateRange.toString()} onValueChange={(value) => setDateRange(parseInt(value))}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7">7 days</SelectItem>
              <SelectItem value="30">30 days</SelectItem>
              <SelectItem value="90">90 days</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {selectedChild && selectedChildId !== "all" && (
        <div className="text-center mb-6">
          <h4 className="text-lg font-poppins text-gray-600">
            Showing data for <span className="font-semibold text-sky-blue">{selectedChild.name}</span>
          </h4>
        </div>
      )}

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg p-6">
          <div className="flex items-center gap-3">
            <Heart className="w-8 h-8 text-coral-warm" />
            <div>
              <p className="text-2xl font-baloo font-bold text-gray-800">{analytics?.totalMoodLogs || 0}</p>
              <p className="text-sm font-poppins text-gray-600">Mood Logs</p>
            </div>
          </div>
        </Card>
        
        <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg p-6">
          <div className="flex items-center gap-3">
            <Star className="w-8 h-8 text-sunshine-yellow" />
            <div>
              <p className="text-2xl font-baloo font-bold text-gray-800">{analytics?.totalActivitiesCompleted || 0}</p>
              <p className="text-sm font-poppins text-gray-600">Activities Completed</p>
            </div>
          </div>
        </Card>
        
        <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg p-6">
          <div className="flex items-center gap-3">
            <Heart className="w-8 h-8 text-coral-warm fill-current" />
            <div>
              <p className="text-2xl font-baloo font-bold text-gray-800">{analytics?.totalFavorites || 0}</p>
              <p className="text-sm font-poppins text-gray-600">Favorite Activities</p>
            </div>
          </div>
        </Card>
        
        <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg p-6">
          <div className="flex items-center gap-3">
            <TrendingUp className="w-8 h-8 text-sage-green" />
            <div>
              <p className="text-2xl font-baloo font-bold text-gray-800">
                {analytics?.recentActivity?.reduce((sum, day) => sum + day.activity_count, 0) || 0}
              </p>
              <p className="text-sm font-poppins text-gray-600">Week's Activities</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Mood Trends */}
        <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg p-6">
          <h4 className="text-lg font-baloo font-semibold mb-4">Most Common Moods</h4>
          {analytics?.moodTrends && analytics.moodTrends.length > 0 ? (
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={analytics.moodTrends}
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="count"
                  label={({ mood, count }) => `${mood}: ${count}`}
                >
                  {analytics.moodTrends.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <p className="text-center text-gray-500 py-8">No mood data available</p>
          )}
        </Card>

        {/* Activity Trends */}
        <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg p-6">
          <h4 className="text-lg font-baloo font-semibold mb-4">Popular Activities</h4>
          {analytics?.activityTrends && analytics.activityTrends.length > 0 ? (
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={analytics.activityTrends}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis 
                  dataKey="activity_title" 
                  angle={-45}
                  textAnchor="end"
                  height={80}
                  fontSize={12}
                />
                <YAxis />
                <Bar dataKey="count" fill="#0088FE" />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <p className="text-center text-gray-500 py-8">No activity data available</p>
          )}
        </Card>
      </div>

      {/* Recent Activity Timeline */}
      <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg p-6">
        <h4 className="text-lg font-baloo font-semibold mb-4">Activity Over Time (Last 7 Days)</h4>
        {analytics?.recentActivity && analytics.recentActivity.length > 0 ? (
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={analytics.recentActivity}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis 
                dataKey="date" 
                tickFormatter={(value) => new Date(value).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
              />
              <YAxis />
              <Line 
                type="monotone" 
                dataKey="mood_count" 
                stroke="#FF8042" 
                strokeWidth={2}
                name="Moods"
              />
              <Line 
                type="monotone" 
                dataKey="activity_count" 
                stroke="#00C49F" 
                strokeWidth={2}
                name="Activities"
              />
            </LineChart>
          </ResponsiveContainer>
        ) : (
          <p className="text-center text-gray-500 py-8">No recent activity data available</p>
        )}
      </Card>

      {/* Insights */}
      <Card className="bg-gradient-to-r from-lavender-soft to-mint-soft p-6">
        <h4 className="text-lg font-baloo font-semibold mb-4">💡 Insights & Recommendations</h4>
        <div className="space-y-3">
          {analytics?.moodTrends && analytics.moodTrends.length > 0 && (
            <p className="font-poppins text-gray-700">
              <strong>Most frequent mood:</strong> {analytics.moodTrends[0].mood} ({analytics.moodTrends[0].count} times)
            </p>
          )}
          {analytics?.activityTrends && analytics.activityTrends.length > 0 && (
            <p className="font-poppins text-gray-700">
              <strong>Favorite activity:</strong> {analytics.activityTrends[0].activity_title} (completed {analytics.activityTrends[0].count} times)
            </p>
          )}
          {analytics && analytics.totalActivitiesCompleted > 5 && (
            <p className="font-poppins text-gray-700">
              🎉 Great progress! This child has completed {analytics.totalActivitiesCompleted} activities. Keep encouraging this emotional growth!
            </p>
          )}
        </div>
      </Card>
    </div>
  );
};

export default CaregiverAnalytics;

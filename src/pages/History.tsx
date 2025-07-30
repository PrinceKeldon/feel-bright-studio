
import { useState, useEffect } from "react";
import { Calendar, Heart, Star, TrendingUp } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import FloatingElements from "@/components/FloatingElements";
import Navigation from "@/components/Navigation";
import BreadcrumbNav from "@/components/ui/breadcrumb-nav";
import { useActivityHistory } from "@/hooks/useActivityHistory";
import { useMoodLogs } from "@/hooks/useMoodLogs";
import { useChildProfiles } from "@/hooks/useChildProfiles";
import { useAuth } from "@/hooks/useAuth";
import { useLocalChildProfile } from "@/hooks/useLocalChildProfile";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { format } from "date-fns";

const History = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { profiles } = useChildProfiles();
  const { localProfile } = useLocalChildProfile();
  const [selectedChildId, setSelectedChildId] = useState<string>("");
  const { history, loading: historyLoading } = useActivityHistory(selectedChildId || undefined);
  const { moodLogs, loading: moodLoading } = useMoodLogs(selectedChildId || undefined);
  const [userRole] = useState<'child' | 'caregiver' | null>(user ? 'caregiver' : 'child');
  const [isAuthenticated] = useState(!!user);

  useEffect(() => {
    if (profiles.length === 1 && !selectedChildId) {
      setSelectedChildId(profiles[0].id);
    }
  }, [profiles, selectedChildId]);

  const breadcrumbItems = [
    { label: "My Journey", path: "/history" }
  ];

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInDays = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24));
    
    if (diffInDays === 0) return "Today";
    if (diffInDays === 1) return "Yesterday";
    if (diffInDays < 7) return `${diffInDays} days ago`;
    return format(date, "MMM d, yyyy");
  };

  const getRatingStars = (rating?: number) => {
    if (!rating) return null;
    return Array.from({ length: 5 }).map((_, index) => (
      <Star
        key={index}
        className={`w-4 h-4 ${index < rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`}
      />
    ));
  };

  const getRecentMoods = () => {
    const recentMoods = moodLogs.slice(0, 5);
    const moodCounts = recentMoods.reduce((acc, log) => {
      acc[log.mood] = (acc[log.mood] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);
    
    return Object.entries(moodCounts)
      .sort(([,a], [,b]) => b - a)
      .slice(0, 3);
  };

  const getActivityStats = () => {
    const totalActivities = history.length;
    const completedActivities = history.filter(h => h.completed).length;
    const averageRating = history
      .filter(h => h.rating)
      .reduce((sum, h) => sum + (h.rating || 0), 0) / history.filter(h => h.rating).length || 0;
    
    return { totalActivities, completedActivities, averageRating };
  };

  if (!user && !localProfile) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-baby-blue via-lavender-soft to-mint-soft relative overflow-hidden">
        <FloatingElements />
        
        <Navigation userRole={userRole} isAuthenticated={isAuthenticated} />

        <main className="relative z-10 px-6 py-8">
          <div className="max-w-3xl mx-auto text-center">
            <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg p-8">
              <h2 className="text-2xl font-baloo font-bold text-gray-800 mb-4">
                Sign in to see your journey! 📖
              </h2>
              <p className="font-poppins text-gray-600 mb-6">
                Track your child's emotional growth and see all their completed activities by creating an account.
              </p>
              <Button 
                onClick={() => navigate("/auth")}
                className="bg-sky-blue hover:bg-sky-blue/90 text-white font-baloo text-lg px-8 py-3 rounded-full"
              >
                Sign In / Sign Up
              </Button>
            </Card>
          </div>
        </main>
      </div>
    );
  }

  const stats = getActivityStats();
  const recentMoods = getRecentMoods();
  const loading = historyLoading || moodLoading;

  return (
    <div className="min-h-screen bg-gradient-to-br from-baby-blue via-lavender-soft to-mint-soft relative overflow-hidden">
      <FloatingElements />
      
      <Navigation userRole={userRole} isAuthenticated={isAuthenticated} />

      <main className="relative z-10 px-6 py-8">
        <div className="max-w-4xl mx-auto">
          <BreadcrumbNav items={breadcrumbItems} />
          
          <div className="text-center mb-8">
            <h2 className="text-3xl font-baloo font-bold text-gray-800 mb-4">
              Look how much you've grown! 🌟
            </h2>
            <p className="font-poppins text-gray-600">
              Here's your emotional journey and all the activities that helped you feel better
            </p>
          </div>

          {/* Child Selection for Caregivers */}
          {user && profiles.length > 1 && (
            <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg p-6 mb-8">
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">View history for:</label>
                <Select value={selectedChildId} onValueChange={setSelectedChildId}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Choose a child..." />
                  </SelectTrigger>
                  <SelectContent>
                    {profiles.map((profile) => (
                      <SelectItem key={profile.id} value={profile.id}>
                        {profile.name} ({profile.age} years old)
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </Card>
          )}

          {/* Stats Overview */}
          {user && (stats.totalActivities > 0 || moodLogs.length > 0) && (
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg p-6">
                <div className="flex items-center gap-3">
                  <TrendingUp className="w-8 h-8 text-sky-blue" />
                  <div>
                    <p className="text-2xl font-baloo font-bold text-gray-800">{stats.totalActivities}</p>
                    <p className="text-sm font-poppins text-gray-600">Activities Tried</p>
                  </div>
                </div>
              </Card>
              
              <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg p-6">
                <div className="flex items-center gap-3">
                  <Heart className="w-8 h-8 text-coral-warm" />
                  <div>
                    <p className="text-2xl font-baloo font-bold text-gray-800">{moodLogs.length}</p>
                    <p className="text-sm font-poppins text-gray-600">Mood Check-ins</p>
                  </div>
                </div>
              </Card>
              
              <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg p-6">
                <div className="flex items-center gap-3">
                  <Star className="w-8 h-8 text-sunshine-yellow" />
                  <div>
                    <p className="text-2xl font-baloo font-bold text-gray-800">
                      {stats.averageRating ? stats.averageRating.toFixed(1) : "N/A"}
                    </p>
                    <p className="text-sm font-poppins text-gray-600">Average Rating</p>
                  </div>
                </div>
              </Card>
            </div>
          )}

          {/* Recent Moods */}
          {user && recentMoods.length > 0 && (
            <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg p-6 mb-8">
              <h3 className="font-baloo font-semibold text-xl mb-4">Recent Feelings</h3>
              <div className="flex flex-wrap gap-3">
                {recentMoods.map(([mood, count]) => (
                  <div key={mood} className="bg-sky-blue/10 text-sky-blue px-4 py-2 rounded-full">
                    <span className="font-poppins capitalize">{mood}</span>
                    {count > 1 && <span className="ml-2 text-xs bg-sky-blue text-white px-2 py-1 rounded-full">{count}</span>}
                  </div>
                ))}
              </div>
            </Card>
          )}

          {loading ? (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-sky-blue mx-auto mb-4"></div>
              <p className="font-poppins text-gray-600">Loading your journey...</p>
            </div>
          ) : history.length === 0 && moodLogs.length === 0 ? (
            <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg p-8 text-center">
              <h3 className="text-xl font-baloo font-semibold text-gray-800 mb-4">
                No activities yet! 🌱
              </h3>
              <p className="font-poppins text-gray-600 mb-6">
                Start your emotional journey by exploring how you feel and trying some activities.
              </p>
              <Button 
                onClick={() => navigate("/mood-selector")}
                className="bg-sky-blue hover:bg-sky-blue/90 text-white font-baloo text-lg px-8 py-3 rounded-full"
              >
                Try Your First Activity!
              </Button>
            </Card>
          ) : (
            <div className="space-y-6">
              {/* Activity History */}
              {history.map((entry) => (
                <Card key={entry.id} className="bg-white/80 backdrop-blur-sm border-0 shadow-lg p-6 hover:shadow-xl transition-all duration-300">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-4 flex-1">
                      <div className="w-12 h-12 bg-sky-blue/20 rounded-full flex items-center justify-center flex-shrink-0">
                        <Calendar className="w-6 h-6 text-sky-blue" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-baloo font-semibold text-lg mb-1">{entry.activity_title}</h3>
                        <p className="font-poppins text-sm text-gray-600 mb-2">
                          {formatDate(entry.created_at)}
                          {entry.mood_context && (
                            <span className="ml-2">• Feeling: {entry.mood_context}</span>
                          )}
                        </p>
                        
                        {entry.notes && (
                          <p className="font-poppins text-sm text-gray-700 mt-2 bg-gray-50 p-3 rounded-lg">
                            💭 {entry.notes}
                          </p>
                        )}
                        
                        {entry.duration_minutes && (
                          <p className="font-poppins text-xs text-gray-500 mt-2">
                            Duration: {entry.duration_minutes} minutes
                          </p>
                        )}
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2 flex-shrink-0">
                      {entry.completed && <Heart className="w-5 h-5 text-coral-warm fill-current" />}
                      {entry.rating && (
                        <div className="flex gap-1">
                          {getRatingStars(entry.rating)}
                        </div>
                      )}
                    </div>
                  </div>
                </Card>
              ))}

              {/* Mood Logs */}
              {moodLogs.filter(log => !history.some(h => h.created_at === log.created_at)).map((log) => (
                <Card key={log.id} className="bg-white/80 backdrop-blur-sm border-0 shadow-lg p-6 hover:shadow-xl transition-all duration-300">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-coral-warm/20 rounded-full flex items-center justify-center flex-shrink-0">
                      <Heart className="w-6 h-6 text-coral-warm" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-baloo font-semibold text-lg mb-1 capitalize">Felt {log.mood}</h3>
                      {log.sub_mood && (
                        <p className="font-poppins text-sm text-gray-600 mb-1">Specifically: {log.sub_mood}</p>
                      )}
                      <p className="font-poppins text-sm text-gray-600 mb-2">
                        {formatDate(log.created_at)}
                      </p>
                      
                      {log.notes && (
                        <p className="font-poppins text-sm text-gray-700 mt-2 bg-gray-50 p-3 rounded-lg">
                          💭 {log.notes}
                        </p>
                      )}
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}

          <div className="mt-12 text-center">
            <Button 
              onClick={() => navigate("/mood-selector")}
              size="lg"
              className="bg-sky-blue hover:bg-sky-blue/90 text-white font-baloo text-xl px-8 py-4 rounded-full"
            >
              Try Another Activity!
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default History;

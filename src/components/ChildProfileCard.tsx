
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Heart, Star, TrendingUp, Edit, Eye, Trash2, Calendar } from "lucide-react";
import { useAnalytics } from "@/hooks/useAnalytics";
import { ChildProfile } from "@/hooks/useChildProfiles";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

const avatarOptions = [
  { id: "bear", label: "Bear", icon: "🐻" },
  { id: "cat", label: "Cat", icon: "🐱" },
  { id: "dog", label: "Dog", icon: "🐶" },
  { id: "rabbit", label: "Rabbit", icon: "🐰" },
  { id: "fox", label: "Fox", icon: "🦊" },
  { id: "owl", label: "Owl", icon: "🦉" },
  { id: "lion", label: "Lion", icon: "🦁" },
  { id: "panda", label: "Panda", icon: "🐼" },
];

interface ChildProfileCardProps {
  profile: ChildProfile;
  onEdit: (profile: ChildProfile) => void;
  onDelete: (id: string) => void;
}

const ChildProfileCard = ({ profile, onEdit, onDelete }: ChildProfileCardProps) => {
  const navigate = useNavigate();
  const { analytics, loading } = useAnalytics(profile.id, 7);
  const [isHovered, setIsHovered] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const getAvatarIcon = (avatarId: string) => {
    const avatar = avatarOptions.find(a => a.id === avatarId);
    return avatar ? avatar.icon : "🧸";
  };

  const getAgeGroup = (age: number) => {
    if (age >= 5 && age <= 7) return "Early Elementary";
    if (age >= 8 && age <= 10) return "Late Elementary";
    return "Other";
  };

  const getMoodColor = (moodTrends: any[]) => {
    if (!moodTrends || moodTrends.length === 0) return "text-gray-400";
    const topMood = moodTrends[0].mood.toLowerCase();
    if (topMood.includes('happy') || topMood.includes('joy')) return "text-sunshine-yellow";
    if (topMood.includes('sad') || topMood.includes('down')) return "text-blue-400";
    if (topMood.includes('angry') || topMood.includes('mad')) return "text-red-400";
    if (topMood.includes('calm') || topMood.includes('peaceful')) return "text-sage-green";
    return "text-sky-blue";
  };

  const handleMoodSelector = () => {
    navigate(`/mood-selector?childId=${profile.id}&childName=${encodeURIComponent(profile.name)}`);
  };

  const handleDeleteClick = () => {
    if (showDeleteConfirm) {
      onDelete(profile.id);
      setShowDeleteConfirm(false);
    } else {
      setShowDeleteConfirm(true);
      setTimeout(() => setShowDeleteConfirm(false), 3000);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric'
    });
  };

  // Get the most recent activity date for display
  const getRecentActivityDate = () => {
    if (!analytics?.recentActivity || analytics.recentActivity.length === 0) return null;
    const recentWithActivity = analytics.recentActivity
      .filter(day => day.mood_count > 0 || day.activity_count > 0)
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    return recentWithActivity.length > 0 ? recentWithActivity[0].date : null;
  };

  return (
    <Card 
      className={`bg-white/90 backdrop-blur-sm border-0 shadow-lg p-6 transition-all duration-300 transform ${
        isHovered ? 'shadow-2xl scale-105' : 'hover:shadow-xl hover:scale-102'
      }`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Enhanced Header with Avatar and Basic Info */}
      <div className="flex items-center gap-4 mb-6">
        <div className="relative">
          <Avatar className="w-20 h-20 ring-4 ring-sky-blue/20 transition-all duration-300 hover:ring-sky-blue/40">
            <AvatarFallback className="text-3xl bg-gradient-to-br from-sky-blue/20 to-sunshine-yellow/20">
              {getAvatarIcon(profile.avatar)}
            </AvatarFallback>
          </Avatar>
          {isHovered && (
            <div className="absolute -top-2 -right-2 animate-bounce">
              <div className="bg-sunshine-yellow rounded-full w-8 h-8 flex items-center justify-center text-sm">
                ✨
              </div>
            </div>
          )}
        </div>
        <div className="flex-1">
          <h4 className="font-baloo font-bold text-2xl text-gray-800 mb-1">
            {profile.name}
          </h4>
          <p className="text-lg text-gray-600 font-poppins mb-1">
            {profile.age} years old
          </p>
          <p className="text-sm text-gray-500 font-poppins flex items-center gap-1">
            <Calendar className="w-3 h-3" />
            {getAgeGroup(profile.age)}
          </p>
        </div>
      </div>

      {/* Enhanced Quick Insights */}
      <div className="space-y-4 mb-6">
        <div className="grid grid-cols-3 gap-3">
          <div className="text-center p-4 bg-gradient-to-br from-coral-warm/10 to-coral-warm/20 rounded-xl border border-coral-warm/20 transition-all duration-300 hover:shadow-md">
            <Heart className="w-7 h-7 text-coral-warm mx-auto mb-2" />
            <p className="text-xl font-baloo font-bold text-gray-800">
              {loading ? (
                <div className="animate-pulse bg-gray-200 h-6 w-8 mx-auto rounded"></div>
              ) : (
                analytics?.totalMoodLogs || 0
              )}
            </p>
            <p className="text-xs font-poppins text-gray-600">Mood Logs</p>
          </div>
          
          <div className="text-center p-4 bg-gradient-to-br from-sunshine-yellow/10 to-sunshine-yellow/20 rounded-xl border border-sunshine-yellow/20 transition-all duration-300 hover:shadow-md">
            <Star className="w-7 h-7 text-sunshine-yellow mx-auto mb-2" />
            <p className="text-xl font-baloo font-bold text-gray-800">
              {loading ? (
                <div className="animate-pulse bg-gray-200 h-6 w-8 mx-auto rounded"></div>
              ) : (
                analytics?.totalActivitiesCompleted || 0
              )}
            </p>
            <p className="text-xs font-poppins text-gray-600">Activities</p>
          </div>
          
          <div className="text-center p-4 bg-gradient-to-br from-sage-green/10 to-sage-green/20 rounded-xl border border-sage-green/20 transition-all duration-300 hover:shadow-md">
            <TrendingUp className="w-7 h-7 text-sage-green mx-auto mb-2" />
            <p className="text-xl font-baloo font-bold text-gray-800">
              {loading ? (
                <div className="animate-pulse bg-gray-200 h-6 w-8 mx-auto rounded"></div>
              ) : (
                analytics?.totalFavorites || 0
              )}
            </p>
            <p className="text-xs font-poppins text-gray-600">Favorites</p>
          </div>
        </div>

        {/* Enhanced Recent Mood Indicator */}
        {!loading && analytics?.moodTrends && analytics.moodTrends.length > 0 && (
          <div className="bg-gradient-to-r from-lavender-soft/20 to-mint-soft/20 p-4 rounded-xl border border-lavender-soft/30">
            <p className="text-sm font-poppins text-gray-600 flex items-center gap-2">
              <span className="text-lg">🎭</span>
              Most common mood: <span className={`font-bold ${getMoodColor(analytics.moodTrends)}`}>
                {analytics.moodTrends[0].mood}
              </span>
              {getRecentActivityDate() && (
                <span className="text-xs text-gray-500">
                  (last activity: {formatDate(getRecentActivityDate()!)})
                </span>
              )}
            </p>
          </div>
        )}
      </div>

      {/* Enhanced Action Buttons */}
      <div className="space-y-3">
        {/* Primary Action: Start Mood Flow */}
        <Button
          onClick={handleMoodSelector}
          className="w-full bg-coral-warm hover:bg-coral-warm/90 text-white font-baloo text-lg py-4 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
        >
          <Heart className="w-5 h-5 mr-2" />
          Tell me how you feel today 💭
        </Button>
        
        {/* Secondary Actions */}
        <div className="flex gap-2">
          <Button
            onClick={() => navigate(`/child/${profile.id}/analytics`)}
            className="flex-1 bg-sky-blue hover:bg-sky-blue/90 text-white font-baloo transition-all duration-300 hover:shadow-lg"
          >
            <Eye className="w-4 h-4 mr-2" />
            View Insights
          </Button>
          <Button
            variant="outline"
            onClick={() => onEdit(profile)}
            className="px-4 border-2 hover:border-sky-blue/50 hover:bg-sky-blue/5 transition-all duration-300"
          >
            <Edit className="w-4 h-4" />
          </Button>
          <Button
            variant={showDeleteConfirm ? "destructive" : "outline"}
            onClick={handleDeleteClick}
            className={`px-4 border-2 transition-all duration-300 ${
              showDeleteConfirm 
                ? 'animate-pulse' 
                : 'hover:border-red-300 hover:bg-red-50'
            }`}
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
        
        {showDeleteConfirm && (
          <p className="text-xs text-red-600 text-center animate-fade-in font-poppins">
            Click delete again to confirm removal
          </p>
        )}
      </div>

      {/* Profile Creation Date */}
      <div className="mt-4 pt-4 border-t border-gray-200">
        <p className="text-xs text-gray-500 font-poppins text-center">
          Profile created {formatDate(profile.created_at)}
        </p>
      </div>
    </Card>
  );
};

export default ChildProfileCard;


import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Heart, Star, TrendingUp, Edit, Eye } from "lucide-react";
import { useAnalytics } from "@/hooks/useAnalytics";
import { ChildProfile } from "@/hooks/useChildProfiles";
import { useNavigate } from "react-router-dom";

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
  const { analytics, loading } = useAnalytics(profile.id, 7); // Last 7 days for quick stats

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

  return (
    <Card className="bg-white/90 backdrop-blur-sm border-0 shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
      {/* Header with Avatar and Basic Info */}
      <div className="flex items-center gap-4 mb-4">
        <Avatar className="w-16 h-16">
          <AvatarFallback className="text-2xl bg-sky-blue/20">
            {getAvatarIcon(profile.avatar)}
          </AvatarFallback>
        </Avatar>
        <div className="flex-1">
          <h4 className="font-baloo font-semibold text-xl text-gray-800">{profile.name}</h4>
          <p className="text-sm text-gray-600 font-poppins">{profile.age} years old</p>
          <p className="text-xs text-gray-500 font-poppins">{getAgeGroup(profile.age)}</p>
        </div>
      </div>

      {/* Quick Insights */}
      <div className="space-y-3 mb-6">
        <div className="grid grid-cols-3 gap-3">
          <div className="text-center p-3 bg-gradient-to-br from-coral-warm/10 to-coral-warm/20 rounded-lg">
            <Heart className="w-6 h-6 text-coral-warm mx-auto mb-1" />
            <p className="text-lg font-baloo font-bold text-gray-800">
              {loading ? "..." : analytics?.totalMoodLogs || 0}
            </p>
            <p className="text-xs font-poppins text-gray-600">Moods</p>
          </div>
          
          <div className="text-center p-3 bg-gradient-to-br from-sunshine-yellow/10 to-sunshine-yellow/20 rounded-lg">
            <Star className="w-6 h-6 text-sunshine-yellow mx-auto mb-1" />
            <p className="text-lg font-baloo font-bold text-gray-800">
              {loading ? "..." : analytics?.totalActivitiesCompleted || 0}
            </p>
            <p className="text-xs font-poppins text-gray-600">Activities</p>
          </div>
          
          <div className="text-center p-3 bg-gradient-to-br from-sage-green/10 to-sage-green/20 rounded-lg">
            <TrendingUp className="w-6 h-6 text-sage-green mx-auto mb-1" />
            <p className="text-lg font-baloo font-bold text-gray-800">
              {loading ? "..." : analytics?.totalFavorites || 0}
            </p>
            <p className="text-xs font-poppins text-gray-600">Favorites</p>
          </div>
        </div>

        {/* Recent Mood Indicator */}
        {!loading && analytics?.moodTrends && analytics.moodTrends.length > 0 && (
          <div className="bg-gradient-to-r from-lavender-soft/20 to-mint-soft/20 p-3 rounded-lg">
            <p className="text-sm font-poppins text-gray-600">
              Recent mood: <span className={`font-semibold ${getMoodColor(analytics.moodTrends)}`}>
                {analytics.moodTrends[0].mood}
              </span>
            </p>
          </div>
        )}
      </div>

      {/* Action Buttons */}
      <div className="space-y-3">
        {/* Primary Action: Start Mood Flow */}
        <Button
          onClick={handleMoodSelector}
          className="w-full bg-coral-warm hover:bg-coral-warm/90 text-white font-baloo text-lg py-3 shadow-lg hover:shadow-xl transition-all duration-300"
        >
          <Heart className="w-5 h-5 mr-2" />
          Tell me how you feel today 💭
        </Button>
        
        {/* Secondary Actions */}
        <div className="flex gap-2">
          <Button
            onClick={() => navigate(`/child/${profile.id}/analytics`)}
            className="flex-1 bg-sky-blue hover:bg-sky-blue/90 text-white font-baloo"
          >
            <Eye className="w-4 h-4 mr-2" />
            View Insights
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => onEdit(profile)}
            className="px-3"
          >
            <Edit className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </Card>
  );
};

export default ChildProfileCard;

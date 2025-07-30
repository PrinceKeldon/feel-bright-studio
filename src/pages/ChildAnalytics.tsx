
import { useParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { useChildProfiles } from "@/hooks/useChildProfiles";
import CaregiverAnalytics from "@/components/CaregiverAnalytics";
import Navigation from "@/components/Navigation";
import FloatingElements from "@/components/FloatingElements";
import BreadcrumbNav from "@/components/ui/breadcrumb-nav";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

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

const ChildAnalytics = () => {
  const { childId } = useParams<{ childId: string }>();
  const navigate = useNavigate();
  const { profiles, loading } = useChildProfiles();
  
  const child = profiles.find(p => p.id === childId);

  const getAvatarIcon = (avatarId: string) => {
    const avatar = avatarOptions.find(a => a.id === avatarId);
    return avatar ? avatar.icon : "🧸";
  };

  const breadcrumbItems = child ? [
    { label: "Dashboard", path: "/dashboard" },
    { label: "Child Profile", path: `/child/${childId}` },
    { label: `${child.name}'s Analytics`, path: `/child/${childId}/analytics` }
  ] : [];

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-baby-blue via-lavender-soft to-mint-soft relative overflow-hidden">
        <FloatingElements />
        <Navigation userRole="caregiver" isAuthenticated={true} />
        <main className="relative z-10 px-6 py-8">
          <div className="max-w-6xl mx-auto">
            <div className="animate-pulse">
              <div className="h-8 bg-white/30 rounded-full w-1/3 mb-6"></div>
              <div className="h-64 bg-white/30 rounded-xl"></div>
            </div>
          </div>
        </main>
      </div>
    );
  }

  if (!child) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-baby-blue via-lavender-soft to-mint-soft relative overflow-hidden">
        <FloatingElements />
        <Navigation userRole="caregiver" isAuthenticated={true} />
        <main className="relative z-10 px-6 py-8">
          <div className="max-w-6xl mx-auto">
            <BreadcrumbNav items={[
              { label: "Dashboard", path: "/dashboard" },
              { label: "Child Not Found", path: location.pathname }
            ]} />
            
            <div className="text-center">
              <h2 className="text-2xl font-baloo font-bold text-gray-800 mb-4">
                Child not found
              </h2>
              <Button onClick={() => navigate("/dashboard")} className="bg-sky-blue hover:bg-sky-blue/90">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Dashboard
              </Button>
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-baby-blue via-lavender-soft to-mint-soft relative overflow-hidden">
      <FloatingElements />
      <Navigation userRole="caregiver" isAuthenticated={true} />

      <main className="relative z-10 px-6 py-8">
        <div className="max-w-6xl mx-auto">
          {/* Breadcrumb Navigation */}
          <BreadcrumbNav items={breadcrumbItems} />
          
          {/* Header */}
          <div className="flex items-center gap-4 mb-8">            
            <div className="flex items-center gap-4">
              <Avatar className="w-16 h-16 border-4 border-white/40 shadow-lg">
                <AvatarFallback className="text-2xl bg-sky-blue/20">
                  {getAvatarIcon(child.avatar)}
                </AvatarFallback>
              </Avatar>
              <div>
                <h1 className="text-3xl font-baloo font-bold text-gray-800">
                  {child.name}'s Analytics
                </h1>
                <p className="font-poppins text-gray-600">
                  {child.age} years old - Detailed insights and progress tracking
                </p>
              </div>
            </div>
          </div>

          {/* Analytics Content */}
          <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-lg p-8 border border-white/30">
            <CaregiverAnalytics childProfile={child} />
          </div>
        </div>
      </main>
    </div>
  );
};

export default ChildAnalytics;

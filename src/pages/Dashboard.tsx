
import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Navigation from "@/components/Navigation";
import ChildProfileManager from "@/components/ChildProfileManager";
import CaregiverAnalytics from "@/components/CaregiverAnalytics";
import FloatingElements from "@/components/FloatingElements";
import { useAuth } from "@/hooks/useAuth";
import { useChildProfiles } from "@/hooks/useChildProfiles";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { profiles } = useChildProfiles();
  const [userRole] = useState<'child' | 'caregiver' | null>('caregiver');
  const [isAuthenticated] = useState(true);

  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-baby-blue via-lavender-soft to-mint-soft relative overflow-hidden">
        <FloatingElements />
        
        <Navigation userRole={null} isAuthenticated={false} />

        <main className="relative z-10 px-6 py-8">
          <div className="max-w-4xl mx-auto text-center">
            <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg p-12">
              <h2 className="text-3xl font-baloo font-bold text-gray-800 mb-4">
                Welcome to Your WonderWiz Dashboard! 🎯
              </h2>
              <p className="font-poppins text-gray-600 mb-8 text-lg">
                Sign in to manage child profiles, track emotional growth, and access powerful insights about your child's emotional journey.
              </p>
              <Button 
                onClick={() => navigate("/auth")}
                size="lg"
                className="bg-sky-blue hover:bg-sky-blue/90 text-white font-baloo text-xl px-8 py-4 rounded-full"
              >
                Sign In to Get Started
              </Button>
            </Card>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-baby-blue via-lavender-soft to-mint-soft relative overflow-hidden">
      <FloatingElements />
      
      <Navigation userRole={userRole} isAuthenticated={isAuthenticated} />

      <main className="relative z-10 px-6 py-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-baloo font-bold text-gray-800 mb-4">
              Welcome back! 👋
            </h2>
            <p className="font-poppins text-gray-600">
              Manage your children's profiles and track their emotional growth
            </p>
          </div>

          <Tabs defaultValue="profiles" className="space-y-8">
            <TabsList className="grid w-full grid-cols-2 bg-white/50 backdrop-blur-sm">
              <TabsTrigger value="profiles" className="font-baloo text-lg">
                Child Profiles
              </TabsTrigger>
              <TabsTrigger value="analytics" className="font-baloo text-lg">
                Analytics & Insights
              </TabsTrigger>
            </TabsList>
            
            <TabsContent value="profiles">
              <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg p-8">
                <ChildProfileManager />
              </Card>
            </TabsContent>
            
            <TabsContent value="analytics">
              <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg p-8">
                {profiles.length > 0 ? (
                  <CaregiverAnalytics />
                ) : (
                  <div className="text-center py-12">
                    <h3 className="text-xl font-baloo font-semibold text-gray-800 mb-4">
                      Create a child profile first! 👶
                    </h3>
                    <p className="font-poppins text-gray-600 mb-6">
                      You need at least one child profile to see analytics and insights.
                    </p>
                    <Button 
                      onClick={() => {
                        const tabsList = document.querySelector('[role="tablist"]');
                        const profilesTab = tabsList?.querySelector('[value="profiles"]') as HTMLElement;
                        profilesTab?.click();
                      }}
                      className="bg-sky-blue hover:bg-sky-blue/90 text-white font-baloo text-lg px-6 py-3 rounded-full"
                    >
                      Go to Profiles
                    </Button>
                  </div>
                )}
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;

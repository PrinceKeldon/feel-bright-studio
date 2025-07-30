import { useEffect } from "react";
import { BarChart3, Heart, TrendingUp, Users } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import FloatingElements from "@/components/FloatingElements";
import Navigation from "@/components/Navigation";
import BreadcrumbNav from "@/components/ui/breadcrumb-nav";
import ChildProfileManager from "@/components/ChildProfileManager";
import { useAuth } from "@/hooks/useAuth";

const Dashboard = () => {
  const navigate = useNavigate();
  const { user, loading } = useAuth();

  // Redirect to auth if not authenticated
  useEffect(() => {
    if (!loading && !user) {
      navigate("/auth");
    }
  }, [user, loading, navigate]);

  const breadcrumbItems = [
    { label: "Dashboard", path: "/dashboard" }
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-baby-blue via-lavender-soft to-mint-soft flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-sky-blue mx-auto"></div>
          <p className="mt-4 text-gray-600 font-poppins">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return null; // Will redirect in useEffect
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-baby-blue via-lavender-soft to-mint-soft relative overflow-hidden">
      <FloatingElements />
      
      <Navigation userRole="caregiver" isAuthenticated={true} />

      <main className="relative z-10 px-6 py-8">
        <div className="max-w-6xl mx-auto">
          <BreadcrumbNav items={breadcrumbItems} />
          
          <div className="text-center mb-8">
            <h2 className="text-3xl font-baloo font-bold text-gray-800 mb-4">
              Caregiver Dashboard
            </h2>
            <p className="font-poppins text-gray-600">
              Track your child's emotional journey and manage their profiles
            </p>
          </div>

          <Tabs defaultValue="overview" className="w-full">
            <TabsList className="grid w-full grid-cols-3 mb-8">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="profiles">Child Profiles</TabsTrigger>
              <TabsTrigger value="insights">Insights</TabsTrigger>
            </TabsList>

            <TabsContent value="overview">
              <div className="grid md:grid-cols-3 gap-6 mb-8">
                <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg p-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-sky-blue/20 rounded-full flex items-center justify-center">
                      <BarChart3 className="w-6 h-6 text-sky-blue" />
                    </div>
                    <div>
                      <h3 className="font-baloo font-semibold text-lg">Activities Completed</h3>
                      <p className="text-2xl font-bold text-gray-800">12</p>
                    </div>
                  </div>
                </Card>

                <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg p-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-coral-warm/20 rounded-full flex items-center justify-center">
                      <Heart className="w-6 h-6 text-coral-warm" />
                    </div>
                    <div>
                      <h3 className="font-baloo font-semibold text-lg">Favorite Mood</h3>
                      <p className="text-lg font-semibold text-gray-800">Happy</p>
                    </div>
                  </div>
                </Card>

                <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg p-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-sage-green/20 rounded-full flex items-center justify-center">
                      <TrendingUp className="w-6 h-6 text-sage-green" />
                    </div>
                    <div>
                      <h3 className="font-baloo font-semibold text-lg">Progress Trend</h3>
                      <p className="text-lg font-semibold text-gray-800">Improving</p>
                    </div>
                  </div>
                </Card>
              </div>

              <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg p-8">
                <h3 className="font-baloo font-semibold text-xl mb-6">Recent Insights</h3>
                <div className="space-y-4">
                  <p className="font-poppins text-gray-700">
                    • Child shows preference for creative, hands-on activities
                  </p>
                  <p className="font-poppins text-gray-700">
                    • Most active during afternoon hours (2-4 PM)
                  </p>
                  <p className="font-poppins text-gray-700">
                    • Shows improvement in emotional regulation over past week
                  </p>
                  <p className="font-poppins text-gray-700">
                    • Responds well to calming activities when anxious
                  </p>
                </div>
              </Card>
            </TabsContent>

            <TabsContent value="profiles">
              <ChildProfileManager />
            </TabsContent>

            <TabsContent value="insights">
              <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg p-8">
                <h3 className="font-baloo font-semibold text-xl mb-6">Detailed Analytics</h3>
                <p className="font-poppins text-gray-600 mb-4">
                  Comprehensive insights and analytics will be available here to help you understand 
                  your child's emotional patterns and preferences.
                </p>
                <div className="space-y-4">
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <h4 className="font-baloo font-semibold text-lg mb-2">Mood Patterns</h4>
                    <p className="text-sm font-poppins text-gray-700">
                      Track your child's emotional patterns over time
                    </p>
                  </div>
                  <div className="p-4 bg-green-50 rounded-lg">
                    <h4 className="font-baloo font-semibold text-lg mb-2">Activity Preferences</h4>
                    <p className="text-sm font-poppins text-gray-700">
                      Understand which activities resonate most with your child
                    </p>
                  </div>
                  <div className="p-4 bg-purple-50 rounded-lg">
                    <h4 className="font-baloo font-semibold text-lg mb-2">Progress Reports</h4>
                    <p className="text-sm font-poppins text-gray-700">
                      Generate detailed reports to share with therapists or educators
                    </p>
                  </div>
                </div>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;

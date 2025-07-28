
import { ArrowLeft, BarChart3, Heart, TrendingUp } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import FloatingElements from "@/components/FloatingElements";

const Dashboard = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-baby-blue via-lavender-soft to-mint-soft relative overflow-hidden">
      <FloatingElements />
      
      {/* Header */}
      <header className="relative z-10 p-6 flex justify-between items-center">
        <Button 
          variant="ghost" 
          onClick={() => navigate("/")}
          className="font-poppins hover:bg-white/50"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Home
        </Button>
        <h1 className="text-xl font-baloo font-bold text-gray-800">Caregiver Dashboard</h1>
        <div className="w-16" />
      </header>

      <main className="relative z-10 px-6 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-baloo font-bold text-gray-800 mb-4">
              Child's Emotional Journey
            </h2>
            <p className="font-poppins text-gray-600">
              Track patterns, favorites, and emotional growth
            </p>
          </div>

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
        </div>
      </main>
    </div>
  );
};

export default Dashboard;

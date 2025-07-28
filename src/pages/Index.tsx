
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Sparkles, Heart, Users, BookOpen, LogIn } from "lucide-react";
import MascotWizard from "@/components/MascotWizard";
import FloatingElements from "@/components/FloatingElements";

const Index = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("home");

  const handleGetStarted = () => {
    navigate("/mood-selector");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-baby-blue via-lavender-soft to-mint-soft relative overflow-hidden">
      <FloatingElements />
      
      {/* Navigation */}
      <nav className="relative z-10 p-6 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <Sparkles className="w-8 h-8 text-sky-blue" />
          <h1 className="text-2xl font-baloo font-bold text-gray-800">WonderWizAI</h1>
        </div>
        
        <div className="hidden md:flex gap-6">
          <Button variant="ghost" className="font-poppins hover:bg-white/50">
            <Users className="w-4 h-4 mr-2" />
            Parents
          </Button>
          <Button variant="ghost" className="font-poppins hover:bg-white/50">
            <BookOpen className="w-4 h-4 mr-2" />
            Educators
          </Button>
          <Button variant="ghost" className="font-poppins hover:bg-white/50">
            <Heart className="w-4 h-4 mr-2" />
            Resources
          </Button>
          <Button variant="outline" className="font-poppins bg-white/80 hover:bg-white">
            <LogIn className="w-4 h-4 mr-2" />
            Login
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="relative z-10 flex flex-col items-center justify-center px-6 py-12 text-center">
        <div className="animate-fade-in-up">
          <MascotWizard />
        </div>
        
        <div className="max-w-4xl mx-auto space-y-8 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          <h2 className="text-4xl md:text-6xl font-baloo font-bold text-gray-800 leading-tight">
            How are you feeling
            <br />
            <span className="text-sky-blue">today?</span>
          </h2>
          
          <p className="text-lg md:text-xl font-poppins text-gray-600 max-w-2xl mx-auto">
            I'm your magical imagination coach! Tell me how you're feeling, 
            and I'll give you amazing screen-free activities to help you feel better.
          </p>
          
          <Button 
            onClick={handleGetStarted}
            size="lg"
            className="bg-sky-blue hover:bg-sky-blue/90 text-white font-baloo text-xl px-8 py-6 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
          >
            <Sparkles className="w-6 h-6 mr-3" />
            Get Started!
          </Button>
        </div>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-3 gap-6 mt-16 max-w-6xl mx-auto animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
          <Card className="p-6 bg-white/80 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
            <div className="w-12 h-12 bg-coral-warm/20 rounded-full flex items-center justify-center mb-4 mx-auto">
              <Heart className="w-6 h-6 text-coral-warm" />
            </div>
            <h3 className="font-baloo font-semibold text-lg mb-2">Feel Better</h3>
            <p className="font-poppins text-sm text-gray-600">
              Activities designed to help you process emotions in healthy, creative ways
            </p>
          </Card>
          
          <Card className="p-6 bg-white/80 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
            <div className="w-12 h-12 bg-sunshine-yellow/20 rounded-full flex items-center justify-center mb-4 mx-auto">
              <Sparkles className="w-6 h-6 text-sunshine-yellow" />
            </div>
            <h3 className="font-baloo font-semibold text-lg mb-2">Get Creative</h3>
            <p className="font-poppins text-sm text-gray-600">
              Build, craft, and imagine with simple materials you already have at home
            </p>
          </Card>
          
          <Card className="p-6 bg-white/80 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
            <div className="w-12 h-12 bg-sage-green/20 rounded-full flex items-center justify-center mb-4 mx-auto">
              <Users className="w-6 h-6 text-sage-green" />
            </div>
            <h3 className="font-baloo font-semibold text-lg mb-2">Stay Connected</h3>
            <p className="font-poppins text-sm text-gray-600">
              Perfect for families, classrooms, and therapy settings with adult guidance
            </p>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default Index;

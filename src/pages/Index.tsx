import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Sparkles, Heart, Users, BookOpen, Star, Shield, LogIn, Crown, Zap, Clock } from "lucide-react";
import MascotWizard from "@/components/MascotWizard";
import FloatingElements from "@/components/FloatingElements";
import Navigation from "@/components/Navigation";
import SignupPrompt from "@/components/SignupPrompt";
import { useAuth } from "@/hooks/useAuth";
import { useSubscription } from "@/hooks/useSubscription";
import { useAnonymousUsage } from "@/hooks/useAnonymousUsage";

const Index = () => {
  const navigate = useNavigate();
  const {
    user
  } = useAuth();
  const {
    subscription,
    isTrialActive,
    getTrialDaysRemaining,
    getRemainingPrompts
  } = useSubscription();
  const {
    usage,
    shouldShowSignupPrompt,
    getDaysUsing
  } = useAnonymousUsage();
  const [userRole] = useState<'child' | 'caregiver' | null>(null);
  const [showSignupPrompt, setShowSignupPrompt] = useState(false);

  // Check if we should show signup prompt for anonymous users
  useEffect(() => {
    if (!user && shouldShowSignupPrompt()) {
      const timer = setTimeout(() => setShowSignupPrompt(true), 2000);
      return () => clearTimeout(timer);
    }
  }, [user, shouldShowSignupPrompt]);
  
  const handleGetStarted = () => {
    navigate("/mood-selector");
  };
  
  const handleCaregiverLogin = () => {
    navigate("/auth");
  };
  
  const handleDashboard = () => {
    navigate("/dashboard");
  };
  
  const handleStartTrial = () => {
    navigate("/auth");
  };
  
  const trialActive = isTrialActive();
  const trialDaysLeft = getTrialDaysRemaining();
  const remainingPrompts = getRemainingPrompts();
  
  return <div className="min-h-screen bg-gradient-to-br from-baby-blue via-orange-100 to-yellow-100 relative overflow-hidden">
      <FloatingElements />
      
      <Navigation userRole={userRole} isAuthenticated={!!user} />

      {/* Hero Section */}
      <main className="relative z-10 flex flex-col items-center justify-center px-6 py-12 text-center">
        <div className="animate-fade-in-up">
          <MascotWizard />
        </div>
        
        <div className="max-w-4xl mx-auto space-y-8 animate-fade-in-up" style={{
        animationDelay: '0.2s'
      }}>
          <h2 className="text-4xl md:text-6xl font-fredoka font-bold text-orange-500 leading-tight animate-gentle-bounce">
            Every feeling deserves
            <br />
            <span className="text-orange-600">a little wonder</span>
          </h2>
          
          <p className="text-lg md:text-xl font-poppins text-gray-700 max-w-2xl mx-auto leading-relaxed">
            Tap how you're feeling — I'll match you with a calming craft, 
            playful project, or energy-boosting activity.
          </p>

          {/* Enhanced About Section */}
          <div className="mt-8 p-6 bg-white/80 backdrop-blur-sm rounded-2xl border border-orange-200/50 max-w-3xl mx-auto shadow-lg">
            <p className="text-base font-poppins text-gray-700 leading-relaxed">
              <strong className="text-orange-500 font-fredoka text-lg">WonderWizAI</strong> is a magical web and tablet app that helps children ages 5–10 process emotions through screen-free, creative projects. Kids pick how they feel, then receive personalized prompts — like crafts, expressive builds, or energetic challenges using household materials. Each activity supports emotional regulation and imaginative play, with caregiver support and insight tools built in.
            </p>
          </div>

          {/* Enhanced Primary CTA for Children */}
          <div className="space-y-4">
            <Button onClick={handleGetStarted} size="lg" className="bg-gradient-to-r from-red-500 to-coral-warm hover:from-red-600 hover:to-coral-warm/90 text-white font-fredoka text-2xl px-10 py-8 rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 animate-pulse-gentle">
              <Sparkles className="w-7 h-7 mr-3 animate-sparkle" />
              Get Started - No Account Needed!
            </Button>
            
            <p className="text-sm font-poppins text-gray-600 max-w-md mx-auto leading-relaxed">
              Perfect for kids ages 5-10. No sign-up required to start feeling better right away! ✨
            </p>
          </div>

          {/* Enhanced Value Proposition for Authenticated Users */}
          {user && <Card className="bg-gradient-to-r from-orange-100/80 to-yellow-100/80 border-orange-300/50 p-6 max-w-2xl mx-auto mt-8 shadow-lg backdrop-blur-sm">
              <div className="text-center space-y-4">
                <h3 className="font-fredoka text-2xl text-gray-800 flex items-center justify-center gap-2">
                  <Crown className="w-6 h-6 text-orange-500 animate-sparkle" />
                  Welcome back to WonderWiz!
                </h3>
                
                {subscription?.tier === 'free' ? <div className="space-y-4">
                    <div className="flex items-center justify-center gap-4 text-sm font-poppins">
                      <div className="flex items-center gap-1">
                        <Zap className="w-4 h-4 text-orange-500" />
                        <span>Daily prompts: {remainingPrompts === -1 ? 'Unlimited' : remainingPrompts}</span>
                      </div>
                    </div>
                    
                    {remainingPrompts === 0 ? <div className="space-y-2">
                        <p className="text-orange-600 font-poppins font-medium">
                          You've used your daily prompt! 
                        </p>
                        <Button onClick={() => navigate('/pricing')} className="bg-red-500 hover:bg-red-600 text-white font-baloo">
                          <Crown className="w-4 h-4 mr-2" />
                          Start 14-Day Free Trial
                        </Button>
                      </div> : <Button onClick={() => navigate('/pricing')} variant="outline" className="border-red-500 text-red-600 hover:bg-red-50 font-baloo">
                        <Crown className="w-4 h-4 mr-2" />
                        Unlock Unlimited Activities
                      </Button>}
                  </div> : <div className="space-y-3">
                    <div className="flex items-center justify-center gap-2">
                      <Badge className="bg-orange-100 text-orange-600 border-orange-300">
                        {subscription?.tier === 'wonder' ? 'Wonder Plan' : 'Wonder+ Plan'}
                      </Badge>
                      {trialActive && <Badge variant="outline" className="border-yellow-400 text-yellow-600">
                          <Clock className="w-3 h-3 mr-1" />
                          Trial: {trialDaysLeft} days left
                        </Badge>}
                    </div>
                    
                    <p className="font-poppins text-gray-600">
                      Enjoy unlimited activities and premium features!
                    </p>
                    
                    {trialActive && trialDaysLeft <= 3 && <Button onClick={() => navigate('/pricing')} className="bg-red-500 hover:bg-red-600 text-white font-baloo">
                        Upgrade to Continue
                      </Button>}
                  </div>}
              </div>
            </Card>}

          {/* Enhanced Caregiver Section */}
          <Card className="bg-white/90 backdrop-blur-sm border-0 shadow-xl p-6 max-w-2xl mx-auto mt-8 rounded-2xl">
            <div className="flex items-center justify-between">
              <div className="text-left">
                <h3 className="font-fredoka text-xl mb-2 flex items-center text-gray-800">
                  <Shield className="w-5 h-5 mr-2 text-red-500" />
                  For Parents & Educators
                </h3>
                <p className="font-poppins text-sm text-gray-600 mb-4 leading-relaxed">
                  {user ? "Track mood patterns, save favorites, and get insights with your account" : "Sign up for free and get a 14-day Wonder Plan trial with unlimited prompts!"}
                </p>
                <div className="flex flex-wrap gap-2 text-xs">
                  <span className="px-3 py-1 bg-red-500/20 text-red-600 rounded-full font-poppins font-medium">COPPA Compliant</span>
                  <span className="px-3 py-1 bg-yellow-400/20 text-yellow-600 rounded-full font-poppins font-medium">Child Privacy First</span>
                  <span className="px-3 py-1 bg-orange-100 text-orange-600 rounded-full font-poppins font-medium">14-Day Free Trial</span>
                </div>
              </div>
              <div className="ml-4">
                {user ? <Button onClick={handleDashboard} className="bg-gradient-to-r from-red-500 to-coral-warm hover:from-red-600 hover:to-coral-warm/90 text-white font-fredoka rounded-full px-6 py-3 shadow-lg">
                    <Users className="w-4 h-4 mr-2" />
                    My Dashboard
                  </Button> : <div className="space-y-2">
                    <Button onClick={handleStartTrial} className="bg-gradient-to-r from-red-500 to-coral-warm hover:from-red-600 hover:to-coral-warm/90 text-white font-fredoka rounded-full px-6 py-3 shadow-lg">
                      <Crown className="w-4 h-4 mr-2" />
                      Start Free Trial
                    </Button>
                    <Button onClick={handleCaregiverLogin} variant="outline" className="bg-white font-fredoka text-sm border-gray-300 rounded-full px-4 py-2">
                      <LogIn className="w-4 h-4 mr-2" />
                      Sign In
                    </Button>
                  </div>}
              </div>
            </div>
          </Card>
        </div>

        {/* Enhanced Feature Cards */}
        <div className="grid md:grid-cols-3 gap-6 mt-16 max-w-6xl mx-auto animate-fade-in-up" style={{
        animationDelay: '0.4s'
      }}>
          <Card className="p-8 bg-white/90 backdrop-blur-sm border-0 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-3 rounded-2xl">
            <div className="w-16 h-16 bg-gradient-to-br from-orange-100 to-coral-warm/30 rounded-full flex items-center justify-center mb-6 mx-auto shadow-lg">
              <Heart className="w-8 h-8 text-orange-500 animate-gentle-bounce" />
            </div>
            <h3 className="font-fredoka text-xl mb-3 text-gray-800">Feel Better</h3>
            <p className="font-poppins text-sm text-gray-600 leading-relaxed">
              Activities designed to help you process emotions in healthy, creative ways
            </p>
          </Card>
          
          <Card className="p-8 bg-white/90 backdrop-blur-sm border-0 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-3 rounded-2xl">
            <div className="w-16 h-16 bg-gradient-to-br from-yellow-100 to-sunshine-yellow/30 rounded-full flex items-center justify-center mb-6 mx-auto shadow-lg">
              <Sparkles className="w-8 h-8 text-yellow-500 animate-sparkle" />
            </div>
            <h3 className="font-fredoka text-xl mb-3 text-gray-800">Get Creative</h3>
            <p className="font-poppins text-sm text-gray-600 leading-relaxed">
              Build, craft, and imagine with simple materials you already have at home
            </p>
          </Card>
          
          <Card className="p-8 bg-white/90 backdrop-blur-sm border-0 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-3 rounded-2xl">
            <div className="w-16 h-16 bg-gradient-to-br from-red-100 to-red-500/20 rounded-full flex items-center justify-center mb-6 mx-auto shadow-lg">
              <Users className="w-8 h-8 text-red-500 animate-pulse-gentle" />
            </div>
            <h3 className="font-fredoka text-xl mb-3 text-gray-800">Stay Connected</h3>
            <p className="font-poppins text-sm text-gray-600 leading-relaxed">
              Perfect for families, classrooms, and therapy settings with adult guidance
            </p>
          </Card>
        </div>

        {/* Enhanced Trust Indicators */}
        <div className="mt-16 max-w-4xl mx-auto">
          <div className="flex justify-center items-center gap-8 flex-wrap text-gray-500 text-sm font-poppins">
            <div className="flex items-center gap-2 bg-white/50 backdrop-blur-sm rounded-full px-4 py-2 shadow-sm">
              <Shield className="w-4 h-4 text-green-500" />
              <span>Child Safety First</span>
            </div>
            <div className="flex items-center gap-2 bg-white/50 backdrop-blur-sm rounded-full px-4 py-2 shadow-sm">
              <Star className="w-4 h-4 text-yellow-500" />
              <span>Screen-Free Activities</span>
            </div>
            <div className="flex items-center gap-2 bg-white/50 backdrop-blur-sm rounded-full px-4 py-2 shadow-sm">
              <BookOpen className="w-4 h-4 text-blue-500" />
              <span>Educator Approved</span>
            </div>
          </div>
        </div>

        {/* Anonymous User Signup Prompt */}
        {!user && showSignupPrompt && <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <SignupPrompt usage={usage} daysUsing={getDaysUsing()} onClose={() => setShowSignupPrompt(false)} />
          </div>}
      </main>
    </div>;
};
export default Index;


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
  const { user } = useAuth();
  const { subscription, isTrialActive, getTrialDaysRemaining, getRemainingPrompts } = useSubscription();
  const { usage, shouldShowSignupPrompt, getDaysUsing } = useAnonymousUsage();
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

  return (
    <div className="min-h-screen bg-gradient-to-br from-baby-blue via-lavender-soft to-mint-soft relative overflow-hidden">
      <FloatingElements />
      
      <Navigation userRole={userRole} isAuthenticated={!!user} />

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

          {/* Primary CTA for Children */}
          <div className="space-y-4">
            <Button 
              onClick={handleGetStarted}
              size="lg"
              className="bg-sky-blue hover:bg-sky-blue/90 text-white font-baloo text-xl px-8 py-6 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
            >
              <Sparkles className="w-6 h-6 mr-3" />
              Get Started - No Account Needed!
            </Button>
            
            <p className="text-sm font-poppins text-gray-500 max-w-md mx-auto">
              Perfect for kids ages 5-10. No sign-up required to start feeling better right away! ✨
            </p>
          </div>

          {/* Enhanced Value Proposition for Authenticated Users */}
          {user && (
            <Card className="bg-gradient-to-r from-coral-warm/10 to-sky-blue/10 border-coral-warm/20 p-6 max-w-2xl mx-auto mt-8">
              <div className="text-center space-y-4">
                <h3 className="font-baloo font-semibold text-xl text-gray-800 flex items-center justify-center gap-2">
                  <Crown className="w-5 h-5 text-coral-warm" />
                  Welcome back to WonderWiz!
                </h3>
                
                {subscription?.tier === 'free' ? (
                  <div className="space-y-4">
                    <div className="flex items-center justify-center gap-4 text-sm font-poppins">
                      <div className="flex items-center gap-1">
                        <Zap className="w-4 h-4 text-coral-warm" />
                        <span>Daily prompts: {remainingPrompts === -1 ? 'Unlimited' : remainingPrompts}</span>
                      </div>
                    </div>
                    
                    {remainingPrompts === 0 ? (
                      <div className="space-y-2">
                        <p className="text-coral-warm font-poppins font-medium">
                          You've used your daily prompt! 
                        </p>
                        <Button 
                          onClick={() => navigate('/pricing')}
                          className="bg-coral-warm hover:bg-coral-warm/90 text-white font-baloo"
                        >
                          <Crown className="w-4 h-4 mr-2" />
                          Start 14-Day Free Trial
                        </Button>
                      </div>
                    ) : (
                      <Button 
                        onClick={() => navigate('/pricing')}
                        variant="outline"
                        className="border-coral-warm text-coral-warm hover:bg-coral-warm/10 font-baloo"
                      >
                        <Crown className="w-4 h-4 mr-2" />
                        Unlock Unlimited Activities
                      </Button>
                    )}
                  </div>
                ) : (
                  <div className="space-y-3">
                    <div className="flex items-center justify-center gap-2">
                      <Badge className="bg-coral-warm/20 text-coral-warm border-coral-warm/30">
                        {subscription?.tier === 'wonder' ? 'Wonder Plan' : 'Wonder+ Plan'}
                      </Badge>
                      {trialActive && (
                        <Badge variant="outline" className="border-sunshine-yellow text-sunshine-yellow">
                          <Clock className="w-3 h-3 mr-1" />
                          Trial: {trialDaysLeft} days left
                        </Badge>
                      )}
                    </div>
                    
                    <p className="font-poppins text-gray-600">
                      Enjoy unlimited activities and premium features!
                    </p>
                    
                    {trialActive && trialDaysLeft <= 3 && (
                      <Button 
                        onClick={() => navigate('/pricing')}
                        className="bg-coral-warm hover:bg-coral-warm/90 text-white font-baloo"
                      >
                        Upgrade to Continue
                      </Button>
                    )}
                  </div>
                )}
              </div>
            </Card>
          )}

          {/* Caregiver Section - Enhanced for Non-Users */}
          <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg p-6 max-w-2xl mx-auto mt-8">
            <div className="flex items-center justify-between">
              <div className="text-left">
                <h3 className="font-baloo font-semibold text-lg mb-2 flex items-center">
                  <Shield className="w-5 h-5 mr-2 text-sage-green" />
                  For Parents & Educators
                </h3>
                <p className="font-poppins text-sm text-gray-600 mb-4">
                  {user ? (
                    "Track mood patterns, save favorites, and get insights with your account"
                  ) : (
                    "Sign up for free and get a 14-day Wonder Plan trial with unlimited prompts!"
                  )}
                </p>
                <div className="flex flex-wrap gap-2 text-xs">
                  <span className="px-2 py-1 bg-sage-green/20 text-sage-green rounded-full">COPPA Compliant</span>
                  <span className="px-2 py-1 bg-sky-blue/20 text-sky-blue rounded-full">Child Privacy First</span>
                  <span className="px-2 py-1 bg-coral-warm/20 text-coral-warm rounded-full">14-Day Free Trial</span>
                </div>
              </div>
              <div className="ml-4">
                {user ? (
                  <Button onClick={handleDashboard} className="bg-sage-green hover:bg-sage-green/90 text-white font-baloo">
                    <Users className="w-4 h-4 mr-2" />
                    My Dashboard
                  </Button>
                ) : (
                  <div className="space-y-2">
                    <Button onClick={handleStartTrial} className="bg-coral-warm hover:bg-coral-warm/90 text-white font-baloo">
                      <Crown className="w-4 h-4 mr-2" />
                      Start Free Trial
                    </Button>
                    <Button onClick={handleCaregiverLogin} variant="outline" className="bg-white font-baloo text-sm">
                      <LogIn className="w-4 h-4 mr-2" />
                      Sign In
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </Card>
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

        {/* Trust Indicators */}
        <div className="mt-16 max-w-4xl mx-auto">
          <div className="flex justify-center items-center gap-8 flex-wrap text-gray-500 text-sm font-poppins">
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4" />
              <span>Child Safety First</span>
            </div>
            <div className="flex items-center gap-2">
              <Star className="w-4 h-4" />
              <span>Screen-Free Activities</span>
            </div>
            <div className="flex items-center gap-2">
              <BookOpen className="w-4 h-4" />
              <span>Educator Approved</span>
            </div>
          </div>
        </div>

        {/* Anonymous User Signup Prompt */}
        {!user && showSignupPrompt && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <SignupPrompt 
              usage={usage}
              daysUsing={getDaysUsing()}
              onClose={() => setShowSignupPrompt(false)}
            />
          </div>
        )}
      </main>
    </div>
  );
};

export default Index;

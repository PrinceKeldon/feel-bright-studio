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
      
    </div>;
};
export default Index;
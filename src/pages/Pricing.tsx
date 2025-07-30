
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Check, Crown, Sparkles, Users, Zap, Star, ArrowLeft } from "lucide-react";
import FloatingElements from "@/components/FloatingElements";
import Navigation from "@/components/Navigation";
import { useAuth } from "@/hooks/useAuth";
import { useSubscription } from "@/hooks/useSubscription";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/components/ui/use-toast";

const Pricing = () => {
  const { user } = useAuth();
  const { subscription } = useSubscription();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);

  const handleSubscribe = async (tier: 'wonder' | 'wonder_plus') => {
    if (!user) {
      navigate('/auth');
      return;
    }

    setIsLoading(true);
    toast({
      title: "Coming Soon!",
      description: "Stripe integration will be available soon. You'll be notified when subscriptions are live!",
    });
    setIsLoading(false);
  };

  const currentTier = subscription?.tier || 'free';

  return (
    <div className="min-h-screen bg-gradient-to-br from-baby-blue via-lavender-soft to-mint-soft relative overflow-hidden">
      <FloatingElements />
      
      <Navigation userRole="caregiver" isAuthenticated={!!user} />

      <main className="relative z-10 px-6 py-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <Button 
              variant="ghost" 
              onClick={() => navigate(-1)}
              className="absolute left-6 top-8 font-poppins hover:bg-white/50"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
            
            <h1 className="text-4xl font-baloo font-bold text-gray-800 mb-4">
              Choose Your WonderWiz Plan
            </h1>
            <p className="text-xl font-poppins text-gray-600 max-w-3xl mx-auto">
              Unlock the full potential of emotional intelligence for your children with our flexible pricing plans
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Free Tier */}
            <Card className="bg-white/80 backdrop-blur-sm border-2 border-gray-200 p-8 relative">
              {currentTier === 'free' && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-sage-green text-white px-4 py-1 rounded-full text-sm font-baloo">
                  Current Plan
                </div>
              )}
              
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-sage-green/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-sage-green" />
                </div>
                <h3 className="text-2xl font-baloo font-bold text-gray-800 mb-2">
                  Freemium
                </h3>
                <div className="text-3xl font-baloo font-bold text-gray-800">
                  Free
                </div>
                <p className="text-sm font-poppins text-gray-600 mt-2">
                  Perfect for trying out WonderWiz
                </p>
              </div>

              <div className="space-y-3 mb-8">
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-sage-green" />
                  <span className="font-poppins text-sm">1 prompt per day</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-sage-green" />
                  <span className="font-poppins text-sm">1 child profile</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-sage-green" />
                  <span className="font-poppins text-sm">Basic mood selection</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-sage-green" />
                  <span className="font-poppins text-sm">One-week mood history</span>
                </div>
              </div>

              <Button 
                className="w-full bg-sage-green hover:bg-sage-green/90 text-white font-baloo"
                disabled={currentTier === 'free'}
              >
                {currentTier === 'free' ? 'Current Plan' : 'Get Started Free'}
              </Button>
            </Card>

            {/* Wonder Tier */}
            <Card className="bg-white/80 backdrop-blur-sm border-2 border-coral-warm p-8 relative transform lg:scale-105">
              {currentTier === 'wonder' && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-coral-warm text-white px-4 py-1 rounded-full text-sm font-baloo">
                  Current Plan
                </div>
              )}
              
              <div className="absolute -top-3 right-4 bg-coral-warm text-white px-3 py-1 rounded-full text-sm font-baloo">
                Most Popular
              </div>
              
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-coral-warm/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Crown className="w-8 h-8 text-coral-warm" />
                </div>
                <h3 className="text-2xl font-baloo font-bold text-gray-800 mb-2">
                  Wonder
                </h3>
                <div className="text-3xl font-baloo font-bold text-gray-800">
                  $4.99
                  <span className="text-lg text-gray-600">/month</span>
                </div>
                <p className="text-sm font-poppins text-gray-600 mt-2">
                  For engaged caregivers & educators
                </p>
              </div>

              <div className="space-y-3 mb-8">
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-coral-warm" />
                  <span className="font-poppins text-sm">Unlimited prompts & mood logs</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-coral-warm" />
                  <span className="font-poppins text-sm">Up to 5 child profiles</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-coral-warm" />
                  <span className="font-poppins text-sm">Full mood history & dashboards</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-coral-warm" />
                  <span className="font-poppins text-sm">PDF reports & printable cards</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-coral-warm" />
                  <span className="font-poppins text-sm">Premium activities</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-coral-warm" />
                  <span className="font-poppins text-sm">Caregiver notes</span>
                </div>
              </div>

              <Button 
                className="w-full bg-coral-warm hover:bg-coral-warm/90 text-white font-baloo"
                onClick={() => handleSubscribe('wonder')}
                disabled={isLoading || currentTier === 'wonder'}
              >
                {currentTier === 'wonder' ? 'Current Plan' : isLoading ? 'Processing...' : 'Upgrade to Wonder'}
              </Button>
            </Card>

            {/* Wonder+ Tier */}
            <Card className="bg-white/80 backdrop-blur-sm border-2 border-sky-blue p-8 relative">
              {currentTier === 'wonder_plus' && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-sky-blue text-white px-4 py-1 rounded-full text-sm font-baloo">
                  Current Plan
                </div>
              )}
              
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-sky-blue/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Star className="w-8 h-8 text-sky-blue" />
                </div>
                <h3 className="text-2xl font-baloo font-bold text-gray-800 mb-2">
                  Wonder+
                </h3>
                <div className="text-center">
                  <div className="text-2xl font-baloo font-bold text-gray-800">
                    $39.99<span className="text-lg text-gray-600">/month</span>
                  </div>
                  <div className="text-lg font-baloo font-semibold text-sky-blue">
                    $400<span className="text-sm text-gray-600">/year</span>
                  </div>
                </div>
                <p className="text-sm font-poppins text-gray-600 mt-2">
                  For clinics & large families
                </p>
              </div>

              <div className="space-y-3 mb-8">
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-sky-blue" />
                  <span className="font-poppins text-sm">Everything in Wonder</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-sky-blue" />
                  <span className="font-poppins text-sm">Up to 250 child profiles</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-sky-blue" />
                  <span className="font-poppins text-sm">Advanced analytics</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-sky-blue" />
                  <span className="font-poppins text-sm">Priority support</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-sky-blue" />
                  <span className="font-poppins text-sm">Bulk management tools</span>
                </div>
              </div>

              <Button 
                className="w-full bg-sky-blue hover:bg-sky-blue/90 text-white font-baloo"
                onClick={() => handleSubscribe('wonder_plus')}
                disabled={isLoading || currentTier === 'wonder_plus'}
              >
                {currentTier === 'wonder_plus' ? 'Current Plan' : isLoading ? 'Processing...' : 'Upgrade to Wonder+'}
              </Button>
            </Card>
          </div>

          <div className="text-center mt-12">
            <p className="font-poppins text-gray-600 mb-4">
              All plans include a 7-day free trial • Cancel anytime • No setup fees
            </p>
            <div className="flex items-center justify-center gap-4 text-sm font-poppins text-gray-500">
              <span>✓ Secure payments</span>
              <span>✓ Data privacy guaranteed</span>
              <span>✓ 24/7 support</span>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Pricing;

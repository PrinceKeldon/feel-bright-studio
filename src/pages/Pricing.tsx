
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Check, Crown, Sparkles, Users, Zap, Star, ArrowLeft, AlertCircle } from "lucide-react";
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
  const [billingPeriod, setBillingPeriod] = useState<'monthly' | 'yearly'>('monthly');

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

  const getPricing = (tier: 'wonder' | 'wonder_plus') => {
    if (tier === 'wonder') {
      return billingPeriod === 'monthly' ? '$4.99/month' : '$49/year';
    } else {
      return billingPeriod === 'monthly' ? '$9.99/month' : '$99/year';
    }
  };

  const getSavings = (tier: 'wonder' | 'wonder_plus') => {
    if (billingPeriod === 'yearly') {
      const monthlyCost = tier === 'wonder' ? 4.99 * 12 : 9.99 * 12;
      const yearlyCost = tier === 'wonder' ? 49 : 99;
      const savings = monthlyCost - yearlyCost;
      return `Save $${savings.toFixed(0)}`;
    }
    return null;
  };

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
            <p className="text-xl font-poppins text-gray-600 max-w-3xl mx-auto mb-6">
              Unlock the full potential of emotional intelligence for your children with our flexible pricing plans
            </p>

            {/* Beta Pricing Disclaimer */}
            <div className="bg-sunshine-yellow/20 border border-sunshine-yellow/40 rounded-lg p-4 max-w-2xl mx-auto mb-8">
              <div className="flex items-center gap-2 text-gray-800">
                <AlertCircle className="w-5 h-5" />
                <span className="font-baloo font-semibold">Beta Pricing</span>
              </div>
              <p className="text-sm font-poppins text-gray-700 mt-1">
                Current pricing is for beta stage and may change after a 30-day period. All plans include a 14-day free trial.
              </p>
            </div>

            {/* Billing Toggle */}
            <div className="flex items-center justify-center gap-4 mb-8">
              <span className={`font-poppins ${billingPeriod === 'monthly' ? 'text-gray-800 font-semibold' : 'text-gray-500'}`}>
                Monthly
              </span>
              <button
                onClick={() => setBillingPeriod(billingPeriod === 'monthly' ? 'yearly' : 'monthly')}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  billingPeriod === 'yearly' ? 'bg-coral-warm' : 'bg-gray-300'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    billingPeriod === 'yearly' ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
              <span className={`font-poppins ${billingPeriod === 'yearly' ? 'text-gray-800 font-semibold' : 'text-gray-500'}`}>
                Yearly
              </span>
              {billingPeriod === 'yearly' && (
                <span className="bg-coral-warm text-white px-2 py-1 rounded-full text-xs font-baloo">
                  Save up to $20
                </span>
              )}
            </div>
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
                  Perfect for curious caregivers exploring WonderWiz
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
                  <span className="font-poppins text-sm">Basic mood picker + core activity cards</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-sage-green" />
                  <span className="font-poppins text-sm">7-day mood history (view-only)</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-sage-green" />
                  <span className="font-poppins text-sm">Signup required</span>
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
                  {getPricing('wonder')}
                </div>
                {getSavings('wonder') && (
                  <div className="text-sm font-poppins text-coral-warm font-semibold">
                    {getSavings('wonder')}
                  </div>
                )}
                <p className="text-sm font-poppins text-gray-600 mt-2">
                  Ideal for families & educators with a few children
                </p>
              </div>

              <div className="space-y-3 mb-8">
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-coral-warm" />
                  <span className="font-poppins text-sm">Up to 5 child profiles</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-coral-warm" />
                  <span className="font-poppins text-sm">Unlimited prompts + mood logs</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-coral-warm" />
                  <span className="font-poppins text-sm">Full mood history with visual trends</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-coral-warm" />
                  <span className="font-poppins text-sm">AI-enhanced prompt suggestions</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-coral-warm" />
                  <span className="font-poppins text-sm">Printable activity cards + PDF reports</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-coral-warm" />
                  <span className="font-poppins text-sm">Premium prompts + worksheets</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-coral-warm" />
                  <span className="font-poppins text-sm">Notes + tracking tools for therapists/educators</span>
                </div>
              </div>

              <Button 
                className="w-full bg-coral-warm hover:bg-coral-warm/90 text-white font-baloo"
                onClick={() => handleSubscribe('wonder')}
                disabled={isLoading || currentTier === 'wonder'}
              >
                {currentTier === 'wonder' ? 'Current Plan' : isLoading ? 'Processing...' : 'Start 14-Day Free Trial'}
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
                <div className="text-3xl font-baloo font-bold text-gray-800">
                  {getPricing('wonder_plus')}
                </div>
                {getSavings('wonder_plus') && (
                  <div className="text-sm font-poppins text-sky-blue font-semibold">
                    {getSavings('wonder_plus')}
                  </div>
                )}
                <p className="text-sm font-poppins text-gray-600 mt-2">
                  Built for clinics, classrooms & high-volume care
                </p>
              </div>

              <div className="space-y-3 mb-8">
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-sky-blue" />
                  <span className="font-poppins text-sm">Unlimited child profiles</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-sky-blue" />
                  <span className="font-poppins text-sm">All features from Wonder Plan</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-sky-blue" />
                  <span className="font-poppins text-sm">Priority support + onboarding</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-sky-blue" />
                  <span className="font-poppins text-sm">Monthly export pack (usage logs, summary reports)</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-sky-blue" />
                  <span className="font-poppins text-sm">Covers scale overhead (AI queries, storage, exports)</span>
                </div>
              </div>

              <Button 
                className="w-full bg-sky-blue hover:bg-sky-blue/90 text-white font-baloo"
                onClick={() => handleSubscribe('wonder_plus')}
                disabled={isLoading || currentTier === 'wonder_plus'}
              >
                {currentTier === 'wonder_plus' ? 'Current Plan' : isLoading ? 'Processing...' : 'Start 14-Day Free Trial'}
              </Button>
            </Card>
          </div>

          <div className="text-center mt-12">
            <p className="font-poppins text-gray-600 mb-4">
              All plans include a 14-day free trial • Cancel anytime • No setup fees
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

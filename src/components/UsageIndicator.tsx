
import { Progress } from "@/components/ui/progress";
import { Crown, Zap, Clock } from "lucide-react";
import { useSubscription } from "@/hooks/useSubscription";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

const UsageIndicator = () => {
  const { 
    subscription, 
    todaysUsage, 
    subscriptionLimits, 
    getRemainingPrompts, 
    isTrialActive, 
    getTrialDaysRemaining 
  } = useSubscription();
  const navigate = useNavigate();

  if (!subscription) return null;

  const remainingPrompts = getRemainingPrompts();
  const isUnlimited = remainingPrompts === -1;
  const promptsUsed = todaysUsage?.prompts_used || 0;
  const trialActive = isTrialActive();
  const trialDaysLeft = getTrialDaysRemaining();
  
  if (subscription.tier !== 'free') {
    return (
      <div className="bg-gradient-to-r from-coral-warm/10 to-sky-blue/10 p-4 rounded-lg border border-coral-warm/20">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Crown className="w-5 h-5 text-coral-warm" />
            <span className="font-baloo font-semibold text-gray-800">
              {subscription.tier === 'wonder' ? 'Wonder Plan' : 'Wonder+ Plan'}
            </span>
            {trialActive && (
              <span className="bg-sunshine-yellow text-gray-800 px-2 py-1 rounded-full text-xs font-baloo">
                Trial: {trialDaysLeft} days left
              </span>
            )}
          </div>
          <div className="flex items-center gap-2 text-sm font-poppins text-gray-600">
            <Zap className="w-4 h-4" />
            <span>Unlimited prompts today</span>
          </div>
        </div>
        {trialActive && trialDaysLeft <= 3 && (
          <div className="mt-3 flex items-center gap-2 text-sm font-poppins text-coral-warm">
            <Clock className="w-4 h-4" />
            <span>Your trial ends soon. Upgrade to continue unlimited access!</span>
            <Button 
              onClick={() => navigate('/pricing')}
              size="sm"
              className="bg-coral-warm hover:bg-coral-warm/90 text-white font-baloo ml-2"
            >
              Upgrade Now
            </Button>
          </div>
        )}
      </div>
    );
  }

  const maxPrompts = subscriptionLimits.maxDailyPrompts;
  const usagePercentage = maxPrompts > 0 ? (promptsUsed / maxPrompts) * 100 : 0;

  return (
    <div className="bg-white/80 backdrop-blur-sm p-4 rounded-lg border border-gray-200">
      <div className="flex items-center justify-between mb-2">
        <h4 className="font-baloo font-semibold text-gray-800">Daily Usage</h4>
        <span className="text-sm font-poppins text-gray-600">
          {promptsUsed} / {maxPrompts} prompts
        </span>
      </div>
      
      <Progress 
        value={usagePercentage} 
        className="h-2 mb-3"
      />
      
      <div className="flex items-center justify-between">
        <span className="text-sm font-poppins text-gray-600">
          {remainingPrompts > 0 ? `${remainingPrompts} prompts remaining` : 'Daily limit reached'}
        </span>
        {promptsUsed >= maxPrompts && (
          <Button 
            onClick={() => navigate('/pricing')}
            size="sm"
            className="bg-coral-warm hover:bg-coral-warm/90 text-white font-baloo"
          >
            <Crown className="w-3 h-3 mr-1" />
            Start Free Trial
          </Button>
        )}
      </div>
      
      {trialActive && (
        <div className="mt-3 p-2 bg-sunshine-yellow/20 rounded-lg">
          <div className="flex items-center gap-2 text-sm font-poppins text-gray-700">
            <Clock className="w-4 h-4" />
            <span>Free trial: {trialDaysLeft} days remaining</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default UsageIndicator;

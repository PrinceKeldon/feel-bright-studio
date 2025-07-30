
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Crown, Zap, Clock } from "lucide-react";
import { useSubscription } from "@/hooks/useSubscription";
import { useNavigate } from "react-router-dom";

const SubscriptionStatus = () => {
  const { 
    subscription, 
    subscriptionLimits, 
    getRemainingPrompts, 
    isTrialActive, 
    getTrialDaysRemaining 
  } = useSubscription();
  const navigate = useNavigate();

  if (!subscription) return null;

  const remainingPrompts = getRemainingPrompts();
  const isUnlimited = remainingPrompts === -1;
  const trialActive = isTrialActive();
  const trialDaysLeft = getTrialDaysRemaining();

  if (subscription.tier === 'free') {
    return (
      <div className="flex items-center gap-2">
        <Badge variant="outline" className="text-xs">
          Free Plan
        </Badge>
        {remainingPrompts === 0 && (
          <Button 
            onClick={() => navigate('/pricing')}
            size="sm"
            className="bg-coral-warm hover:bg-coral-warm/90 text-white font-baloo text-xs"
          >
            <Crown className="w-3 h-3 mr-1" />
            Upgrade
          </Button>
        )}
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2">
      <Badge className="bg-coral-warm/20 text-coral-warm border-coral-warm/30">
        <Crown className="w-3 h-3 mr-1" />
        {subscription.tier === 'wonder' ? 'Wonder' : 'Wonder+'}
      </Badge>
      
      {trialActive && trialDaysLeft <= 3 && (
        <Button 
          onClick={() => navigate('/pricing')}
          size="sm"
          variant="outline"
          className="text-xs border-coral-warm text-coral-warm hover:bg-coral-warm/10"
        >
          <Clock className="w-3 h-3 mr-1" />
          {trialDaysLeft}d left
        </Button>
      )}
    </div>
  );
};

export default SubscriptionStatus;

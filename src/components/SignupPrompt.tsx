
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Sparkles, Heart, Users, Crown } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface SignupPromptProps {
  usage: {
    promptsUsed: number;
    activitiesGenerated: number;
  };
  daysUsing: number;
  onClose?: () => void;
}

const SignupPrompt = ({ usage, daysUsing, onClose }: SignupPromptProps) => {
  const navigate = useNavigate();

  const handleSignup = () => {
    navigate("/auth");
    onClose?.();
  };

  return (
    <Card className="bg-gradient-to-r from-coral-warm/10 to-sky-blue/10 border-coral-warm/30 p-6 max-w-md mx-auto">
      <div className="text-center space-y-4">
        <div className="flex items-center justify-center gap-2 mb-3">
          <Sparkles className="w-5 h-5 text-coral-warm" />
          <h3 className="font-baloo font-bold text-lg text-gray-800">
            You're loving WonderWiz! ✨
          </h3>
        </div>
        
        <div className="space-y-2 text-sm font-poppins text-gray-600">
          <div className="flex items-center justify-between bg-white/50 rounded-lg p-2">
            <span>Activities generated</span>
            <Badge variant="secondary">{usage.activitiesGenerated}</Badge>
          </div>
          <div className="flex items-center justify-between bg-white/50 rounded-lg p-2">
            <span>Days using WonderWiz</span>
            <Badge variant="secondary">{daysUsing}</Badge>
          </div>
        </div>

        <div className="bg-white/70 rounded-lg p-4 space-y-3">
          <p className="font-poppins text-sm text-gray-700">
            <strong>Sign up for free</strong> and unlock:
          </p>
          <div className="space-y-2 text-xs font-poppins text-gray-600">
            <div className="flex items-center gap-2">
              <Crown className="w-3 h-3 text-coral-warm" />
              <span>14-day Wonder Plan trial (unlimited prompts!)</span>
            </div>
            <div className="flex items-center gap-2">
              <Heart className="w-3 h-3 text-coral-warm" />
              <span>Save your child's progress & favorites</span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="w-3 h-3 text-coral-warm" />
              <span>Create multiple child profiles</span>
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <Button 
            onClick={handleSignup}
            className="w-full bg-coral-warm hover:bg-coral-warm/90 text-white font-baloo"
          >
            <Crown className="w-4 h-4 mr-2" />
            Start Free Trial
          </Button>
          <Button 
            onClick={onClose}
            variant="ghost"
            size="sm"
            className="w-full font-poppins text-xs text-gray-500"
          >
            Maybe later
          </Button>
        </div>
      </div>
    </Card>
  );
};

export default SignupPrompt;

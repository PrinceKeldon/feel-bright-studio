
import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from './useAuth';
import { useToast } from '@/components/ui/use-toast';

export interface UserSubscription {
  id: string;
  user_id: string;
  tier: 'free' | 'wonder' | 'wonder_plus';
  stripe_customer_id?: string;
  stripe_subscription_id?: string;
  status: string;
  current_period_start?: string;
  current_period_end?: string;
  is_trial: boolean;
  trial_start?: string;
  trial_end?: string;
  created_at: string;
  updated_at: string;
}

export interface UsageTracking {
  id: string;
  user_id: string;
  date: string;
  prompts_used: number;
  mood_logs_created: number;
  created_at: string;
  updated_at: string;
}

export interface SubscriptionLimits {
  maxChildProfiles: number;
  maxDailyPrompts: number;
  hasUnlimitedPrompts: boolean;
  hasAdvancedAnalytics: boolean;
  hasPdfExport: boolean;
  hasCaregiverNotes: boolean;
  hasPremiumActivities: boolean;
}

export const useSubscription = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [subscription, setSubscription] = useState<UserSubscription | null>(null);
  const [todaysUsage, setTodaysUsage] = useState<UsageTracking | null>(null);
  const [loading, setLoading] = useState(true);

  // Define limits based on subscription tier
  const getSubscriptionLimits = (tier: string): SubscriptionLimits => {
    switch (tier) {
      case 'wonder':
        return {
          maxChildProfiles: 5,
          maxDailyPrompts: -1, // unlimited
          hasUnlimitedPrompts: true,
          hasAdvancedAnalytics: true,
          hasPdfExport: true,
          hasCaregiverNotes: true,
          hasPremiumActivities: true,
        };
      case 'wonder_plus':
        return {
          maxChildProfiles: -1, // unlimited
          maxDailyPrompts: -1, // unlimited
          hasUnlimitedPrompts: true,
          hasAdvancedAnalytics: true,
          hasPdfExport: true,
          hasCaregiverNotes: true,
          hasPremiumActivities: true,
        };
      default: // free
        return {
          maxChildProfiles: 1,
          maxDailyPrompts: 1,
          hasUnlimitedPrompts: false,
          hasAdvancedAnalytics: false,
          hasPdfExport: false,
          hasCaregiverNotes: false,
          hasPremiumActivities: false,
        };
    }
  };

  const fetchSubscription = async () => {
    if (!user) {
      setSubscription(null);
      setTodaysUsage(null);
      setLoading(false);
      return;
    }

    try {
      // Fetch user subscription
      const { data: subData, error: subError } = await supabase
        .from('user_subscriptions')
        .select('*')
        .eq('user_id', user.id)
        .single();

      if (subError && subError.code !== 'PGRST116') { // PGRST116 is "not found"
        throw subError;
      }

      setSubscription(subData);

      // Fetch today's usage
      const today = new Date().toISOString().split('T')[0];
      const { data: usageData, error: usageError } = await supabase
        .from('usage_tracking')
        .select('*')
        .eq('user_id', user.id)
        .eq('date', today)
        .single();

      if (usageError && usageError.code !== 'PGRST116') {
        throw usageError;
      }

      setTodaysUsage(usageData);

    } catch (error: any) {
      console.error('Error fetching subscription:', error);
      toast({
        title: "Error loading subscription",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSubscription();
  }, [user]);

  const canCreateChildProfile = (currentCount: number): boolean => {
    if (!subscription) return false;
    const limits = getSubscriptionLimits(subscription.tier);
    // If unlimited (-1), always allow
    if (limits.maxChildProfiles === -1) return true;
    return currentCount < limits.maxChildProfiles;
  };

  const canUsePrompt = (): boolean => {
    if (!subscription) return false;
    const limits = getSubscriptionLimits(subscription.tier);
    
    if (limits.hasUnlimitedPrompts) return true;
    if (!todaysUsage) return true; // If no usage record, allow first prompt
    
    return todaysUsage.prompts_used < limits.maxDailyPrompts;
  };

  const getRemainingPrompts = (): number => {
    if (!subscription) return 0;
    const limits = getSubscriptionLimits(subscription.tier);
    
    if (limits.hasUnlimitedPrompts) return -1; // unlimited
    if (!todaysUsage) return limits.maxDailyPrompts;
    
    return Math.max(0, limits.maxDailyPrompts - todaysUsage.prompts_used);
  };

  const isTrialActive = (): boolean => {
    if (!subscription || !subscription.is_trial) return false;
    if (!subscription.trial_end) return false;
    
    const trialEnd = new Date(subscription.trial_end);
    const now = new Date();
    return trialEnd > now;
  };

  const getTrialDaysRemaining = (): number => {
    if (!subscription || !subscription.trial_end) return 0;
    
    const trialEnd = new Date(subscription.trial_end);
    const now = new Date();
    const diffTime = trialEnd.getTime() - now.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    return Math.max(0, diffDays);
  };

  const incrementPromptUsage = async (): Promise<boolean> => {
    if (!user) return false;

    try {
      const { error } = await supabase.rpc('increment_prompt_usage', {
        p_user_id: user.id
      });

      if (error) throw error;
      
      // Refresh usage data
      await fetchSubscription();
      return true;
    } catch (error: any) {
      console.error('Error incrementing prompt usage:', error);
      toast({
        title: "Error tracking usage",
        description: error.message,
        variant: "destructive",
      });
      return false;
    }
  };

  const incrementMoodLogUsage = async (): Promise<boolean> => {
    if (!user) return false;

    try {
      const { error } = await supabase.rpc('increment_mood_log_usage', {
        p_user_id: user.id
      });

      if (error) throw error;
      
      // Refresh usage data
      await fetchSubscription();
      return true;
    } catch (error: any) {
      console.error('Error incrementing mood log usage:', error);
      toast({
        title: "Error tracking usage",
        description: error.message,
        variant: "destructive",
      });
      return false;
    }
  };

  const subscriptionLimits = subscription ? getSubscriptionLimits(subscription.tier) : getSubscriptionLimits('free');

  return {
    subscription,
    todaysUsage,
    loading,
    subscriptionLimits,
    canCreateChildProfile,
    canUsePrompt,
    getRemainingPrompts,
    incrementPromptUsage,
    incrementMoodLogUsage,
    isTrialActive,
    getTrialDaysRemaining,
    refetch: fetchSubscription,
  };
};

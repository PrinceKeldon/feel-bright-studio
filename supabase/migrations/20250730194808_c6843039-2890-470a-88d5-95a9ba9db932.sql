
-- Add trial support to user_subscriptions table
ALTER TABLE public.user_subscriptions 
ADD COLUMN trial_start TIMESTAMPTZ,
ADD COLUMN trial_end TIMESTAMPTZ,
ADD COLUMN is_trial BOOLEAN NOT NULL DEFAULT true;

-- Update the handle_new_user_subscription function to set 14-day trial
CREATE OR REPLACE FUNCTION public.handle_new_user_subscription()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
AS $function$
BEGIN
  INSERT INTO public.user_subscriptions (
    user_id, 
    tier, 
    status,
    is_trial,
    trial_start,
    trial_end
  )
  VALUES (
    NEW.id, 
    'free', 
    'active',
    true,
    NOW(),
    NOW() + INTERVAL '14 days'
  );
  RETURN NEW;
END;
$function$;

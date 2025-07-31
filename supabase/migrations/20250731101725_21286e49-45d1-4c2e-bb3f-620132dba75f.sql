
-- Fix database functions to use secure search_path settings
CREATE OR REPLACE FUNCTION public.get_or_create_usage(p_user_id uuid)
 RETURNS uuid
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path = ''
AS $function$
DECLARE
  usage_id UUID;
BEGIN
  -- Try to get existing usage record for today
  SELECT id INTO usage_id
  FROM public.usage_tracking
  WHERE user_id = p_user_id AND date = CURRENT_DATE;
  
  -- If no record exists, create one
  IF usage_id IS NULL THEN
    INSERT INTO public.usage_tracking (user_id, date, prompts_used, mood_logs_created)
    VALUES (p_user_id, CURRENT_DATE, 0, 0)
    RETURNING id INTO usage_id;
  END IF;
  
  RETURN usage_id;
END;
$function$;

CREATE OR REPLACE FUNCTION public.increment_prompt_usage(p_user_id uuid)
 RETURNS boolean
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path = ''
AS $function$
DECLARE
  usage_id UUID;
BEGIN
  usage_id := public.get_or_create_usage(p_user_id);
  
  UPDATE public.usage_tracking 
  SET prompts_used = prompts_used + 1,
      updated_at = now()
  WHERE id = usage_id;
  
  RETURN TRUE;
END;
$function$;

CREATE OR REPLACE FUNCTION public.increment_mood_log_usage(p_user_id uuid)
 RETURNS boolean
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path = ''
AS $function$
DECLARE
  usage_id UUID;
BEGIN
  usage_id := public.get_or_create_usage(p_user_id);
  
  UPDATE public.usage_tracking 
  SET mood_logs_created = mood_logs_created + 1,
      updated_at = now()
  WHERE id = usage_id;
  
  RETURN TRUE;
END;
$function$;

CREATE OR REPLACE FUNCTION public.handle_new_user_subscription()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path = ''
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

CREATE OR REPLACE FUNCTION public.handle_updated_at()
 RETURNS trigger
 LANGUAGE plpgsql
 SET search_path = ''
AS $function$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$function$;

CREATE OR REPLACE FUNCTION public.handle_new_user()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path = ''
AS $function$
BEGIN
  -- Create profile for new user
  INSERT INTO public.profiles (id, email, full_name)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'full_name', '')
  );
  RETURN NEW;
END;
$function$;

-- Add missing RLS policies for UPDATE operations on favorites
CREATE POLICY "Caregivers can update favorites for their children" 
ON public.favorites 
FOR UPDATE 
USING (
  EXISTS (
    SELECT 1
    FROM public.child_profiles
    WHERE child_profiles.id = favorites.child_profile_id
    AND child_profiles.caregiver_id = auth.uid()
  )
);

-- Add missing RLS policies for UPDATE and DELETE operations on mood_logs
CREATE POLICY "Caregivers can update mood logs for their children" 
ON public.mood_logs 
FOR UPDATE 
USING (
  EXISTS (
    SELECT 1
    FROM public.child_profiles
    WHERE child_profiles.id = mood_logs.child_profile_id
    AND child_profiles.caregiver_id = auth.uid()
  )
);

CREATE POLICY "Caregivers can delete mood logs for their children" 
ON public.mood_logs 
FOR DELETE 
USING (
  EXISTS (
    SELECT 1
    FROM public.child_profiles
    WHERE child_profiles.id = mood_logs.child_profile_id
    AND child_profiles.caregiver_id = auth.uid()
  )
);

-- Add missing RLS policy for DELETE operations on activity_history
CREATE POLICY "Caregivers can delete activity history for their children" 
ON public.activity_history 
FOR DELETE 
USING (
  EXISTS (
    SELECT 1
    FROM public.child_profiles
    WHERE child_profiles.id = activity_history.child_profile_id
    AND child_profiles.caregiver_id = auth.uid()
  )
);


-- Create mood_logs table for tracking child emotions over time
CREATE TABLE public.mood_logs (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  child_profile_id UUID NOT NULL,
  mood TEXT NOT NULL,
  sub_mood TEXT,
  intensity INTEGER CHECK (intensity >= 1 AND intensity <= 5),
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create activity_history table for tracking completed activities
CREATE TABLE public.activity_history (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  child_profile_id UUID NOT NULL,
  activity_id TEXT NOT NULL,
  activity_title TEXT NOT NULL,
  mood_context TEXT,
  completed BOOLEAN DEFAULT false,
  duration_minutes INTEGER,
  rating INTEGER CHECK (rating >= 1 AND rating <= 5),
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create favorites table for storing liked activities
CREATE TABLE public.favorites (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  child_profile_id UUID NOT NULL,
  activity_id TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  UNIQUE(child_profile_id, activity_id)
);

-- Enable RLS on mood_logs
ALTER TABLE public.mood_logs ENABLE ROW LEVEL SECURITY;

-- Create RLS policies for mood_logs
CREATE POLICY "Caregivers can view mood logs for their children" 
  ON public.mood_logs 
  FOR SELECT 
  USING (EXISTS (
    SELECT 1 FROM child_profiles 
    WHERE child_profiles.id = mood_logs.child_profile_id 
    AND child_profiles.caregiver_id = auth.uid()
  ));

CREATE POLICY "Caregivers can insert mood logs for their children" 
  ON public.mood_logs 
  FOR INSERT 
  WITH CHECK (EXISTS (
    SELECT 1 FROM child_profiles 
    WHERE child_profiles.id = mood_logs.child_profile_id 
    AND child_profiles.caregiver_id = auth.uid()
  ));

-- Enable RLS on activity_history
ALTER TABLE public.activity_history ENABLE ROW LEVEL SECURITY;

-- Create RLS policies for activity_history
CREATE POLICY "Caregivers can view activity history for their children" 
  ON public.activity_history 
  FOR SELECT 
  USING (EXISTS (
    SELECT 1 FROM child_profiles 
    WHERE child_profiles.id = activity_history.child_profile_id 
    AND child_profiles.caregiver_id = auth.uid()
  ));

CREATE POLICY "Caregivers can insert activity history for their children" 
  ON public.activity_history 
  FOR INSERT 
  WITH CHECK (EXISTS (
    SELECT 1 FROM child_profiles 
    WHERE child_profiles.id = activity_history.child_profile_id 
    AND child_profiles.caregiver_id = auth.uid()
  ));

CREATE POLICY "Caregivers can update activity history for their children" 
  ON public.activity_history 
  FOR UPDATE 
  USING (EXISTS (
    SELECT 1 FROM child_profiles 
    WHERE child_profiles.id = activity_history.child_profile_id 
    AND child_profiles.caregiver_id = auth.uid()
  ));

-- Enable RLS on favorites
ALTER TABLE public.favorites ENABLE ROW LEVEL SECURITY;

-- Create RLS policies for favorites
CREATE POLICY "Caregivers can view favorites for their children" 
  ON public.favorites 
  FOR SELECT 
  USING (EXISTS (
    SELECT 1 FROM child_profiles 
    WHERE child_profiles.id = favorites.child_profile_id 
    AND child_profiles.caregiver_id = auth.uid()
  ));

CREATE POLICY "Caregivers can insert favorites for their children" 
  ON public.favorites 
  FOR INSERT 
  WITH CHECK (EXISTS (
    SELECT 1 FROM child_profiles 
    WHERE child_profiles.id = favorites.child_profile_id 
    AND child_profiles.caregiver_id = auth.uid()
  ));

CREATE POLICY "Caregivers can delete favorites for their children" 
  ON public.favorites 
  FOR DELETE 
  USING (EXISTS (
    SELECT 1 FROM child_profiles 
    WHERE child_profiles.id = favorites.child_profile_id 
    AND child_profiles.caregiver_id = auth.uid()
  ));

-- Add updated_at trigger for mood_logs
CREATE TRIGGER handle_updated_at_mood_logs BEFORE UPDATE ON public.mood_logs 
  FOR EACH ROW EXECUTE PROCEDURE public.handle_updated_at();

-- Add updated_at trigger for activity_history  
CREATE TRIGGER handle_updated_at_activity_history BEFORE UPDATE ON public.activity_history
  FOR EACH ROW EXECUTE PROCEDURE public.handle_updated_at();

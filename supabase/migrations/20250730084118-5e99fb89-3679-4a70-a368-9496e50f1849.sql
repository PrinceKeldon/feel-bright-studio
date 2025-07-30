
-- Create user profiles table
CREATE TABLE public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL,
  full_name TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Create child profiles table
CREATE TABLE public.child_profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  caregiver_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  age INTEGER NOT NULL CHECK (age >= 5 AND age <= 10),
  avatar TEXT NOT NULL,
  favorite_activities TEXT[] DEFAULT '{}',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Create mood logs table
CREATE TABLE public.mood_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  child_profile_id UUID NOT NULL REFERENCES public.child_profiles(id) ON DELETE CASCADE,
  mood TEXT NOT NULL,
  sub_mood TEXT,
  intensity INTEGER CHECK (intensity >= 1 AND intensity <= 5),
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Create activity history table
CREATE TABLE public.activity_history (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  child_profile_id UUID NOT NULL REFERENCES public.child_profiles(id) ON DELETE CASCADE,
  activity_id TEXT NOT NULL,
  activity_title TEXT NOT NULL,
  mood_context TEXT,
  completed BOOLEAN DEFAULT FALSE,
  duration_minutes INTEGER,
  rating INTEGER CHECK (rating >= 1 AND rating <= 5),
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Create favorites table
CREATE TABLE public.favorites (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  child_profile_id UUID NOT NULL REFERENCES public.child_profiles(id) ON DELETE CASCADE,
  activity_id TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  UNIQUE(child_profile_id, activity_id)
);

-- Enable Row Level Security
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.child_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.mood_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.activity_history ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.favorites ENABLE ROW LEVEL SECURITY;

-- Profiles policies
CREATE POLICY "Users can view their own profile" ON public.profiles
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update their own profile" ON public.profiles
  FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Users can insert their own profile" ON public.profiles
  FOR INSERT WITH CHECK (auth.uid() = id);

-- Child profiles policies
CREATE POLICY "Caregivers can view their own child profiles" ON public.child_profiles
  FOR SELECT USING (auth.uid() = caregiver_id);

CREATE POLICY "Caregivers can insert their own child profiles" ON public.child_profiles
  FOR INSERT WITH CHECK (auth.uid() = caregiver_id);

CREATE POLICY "Caregivers can update their own child profiles" ON public.child_profiles
  FOR UPDATE USING (auth.uid() = caregiver_id);

CREATE POLICY "Caregivers can delete their own child profiles" ON public.child_profiles
  FOR DELETE USING (auth.uid() = caregiver_id);

-- Mood logs policies
CREATE POLICY "Caregivers can view mood logs for their children" ON public.mood_logs
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.child_profiles 
      WHERE id = mood_logs.child_profile_id 
      AND caregiver_id = auth.uid()
    )
  );

CREATE POLICY "Caregivers can insert mood logs for their children" ON public.mood_logs
  FOR INSERT WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.child_profiles 
      WHERE id = mood_logs.child_profile_id 
      AND caregiver_id = auth.uid()
    )
  );

-- Activity history policies
CREATE POLICY "Caregivers can view activity history for their children" ON public.activity_history
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.child_profiles 
      WHERE id = activity_history.child_profile_id 
      AND caregiver_id = auth.uid()
    )
  );

CREATE POLICY "Caregivers can insert activity history for their children" ON public.activity_history
  FOR INSERT WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.child_profiles 
      WHERE id = activity_history.child_profile_id 
      AND caregiver_id = auth.uid()
    )
  );

CREATE POLICY "Caregivers can update activity history for their children" ON public.activity_history
  FOR UPDATE USING (
    EXISTS (
      SELECT 1 FROM public.child_profiles 
      WHERE id = activity_history.child_profile_id 
      AND caregiver_id = auth.uid()
    )
  );

-- Favorites policies
CREATE POLICY "Caregivers can view favorites for their children" ON public.favorites
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.child_profiles 
      WHERE id = favorites.child_profile_id 
      AND caregiver_id = auth.uid()
    )
  );

CREATE POLICY "Caregivers can insert favorites for their children" ON public.favorites
  FOR INSERT WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.child_profiles 
      WHERE id = favorites.child_profile_id 
      AND caregiver_id = auth.uid()
    )
  );

CREATE POLICY "Caregivers can delete favorites for their children" ON public.favorites
  FOR DELETE USING (
    EXISTS (
      SELECT 1 FROM public.child_profiles 
      WHERE id = favorites.child_profile_id 
      AND caregiver_id = auth.uid()
    )
  );

-- Create trigger to automatically create profile when user signs up
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'full_name', NEW.raw_user_meta_data->>'name', '')
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Create function to update updated_at timestamp
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Add updated_at triggers
CREATE TRIGGER profiles_updated_at
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER child_profiles_updated_at
  BEFORE UPDATE ON public.child_profiles
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

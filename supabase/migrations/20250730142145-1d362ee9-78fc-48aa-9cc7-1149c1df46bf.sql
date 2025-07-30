
-- Create caregiver_notes table
CREATE TABLE public.caregiver_notes (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  activity_id TEXT NOT NULL,
  child_profile_id UUID NOT NULL,
  caregiver_id UUID NOT NULL,
  note_text TEXT NOT NULL,
  effectiveness_rating INTEGER NOT NULL CHECK (effectiveness_rating >= 1 AND effectiveness_rating <= 5),
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.caregiver_notes ENABLE ROW LEVEL SECURITY;

-- Create RLS policies
CREATE POLICY "Caregivers can view their own notes" 
  ON public.caregiver_notes 
  FOR SELECT 
  USING (auth.uid() = caregiver_id);

CREATE POLICY "Caregivers can create their own notes" 
  ON public.caregiver_notes 
  FOR INSERT 
  WITH CHECK (auth.uid() = caregiver_id);

CREATE POLICY "Caregivers can update their own notes" 
  ON public.caregiver_notes 
  FOR UPDATE 
  USING (auth.uid() = caregiver_id);

CREATE POLICY "Caregivers can delete their own notes" 
  ON public.caregiver_notes 
  FOR DELETE 
  USING (auth.uid() = caregiver_id);

-- Add trigger for updated_at
CREATE TRIGGER handle_updated_at 
  BEFORE UPDATE ON public.caregiver_notes 
  FOR EACH ROW EXECUTE PROCEDURE public.handle_updated_at();

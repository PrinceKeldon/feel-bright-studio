
-- Create activities table
CREATE TABLE public.activities (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  mood TEXT NOT NULL,
  sub_mood TEXT,
  age_min INTEGER NOT NULL DEFAULT 5,
  age_max INTEGER NOT NULL DEFAULT 10,
  difficulty_level INTEGER NOT NULL DEFAULT 1 CHECK (difficulty_level BETWEEN 1 AND 3),
  duration_minutes INTEGER NOT NULL DEFAULT 15,
  materials JSONB NOT NULL DEFAULT '[]'::jsonb,
  steps JSONB NOT NULL DEFAULT '[]'::jsonb,
  categories JSONB NOT NULL DEFAULT '[]'::jsonb,
  tags JSONB NOT NULL DEFAULT '[]'::jsonb,
  indoor BOOLEAN NOT NULL DEFAULT true,
  outdoor BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Add RLS policies for activities (public read access)
ALTER TABLE public.activities ENABLE ROW LEVEL SECURITY;

-- Allow everyone to read activities
CREATE POLICY "Activities are publicly readable" 
  ON public.activities 
  FOR SELECT 
  USING (true);

-- Only authenticated users can insert/update activities (for admin purposes)
CREATE POLICY "Authenticated users can manage activities" 
  ON public.activities 
  FOR ALL 
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Add trigger for updated_at
CREATE TRIGGER handle_activities_updated_at
  BEFORE UPDATE ON public.activities
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_updated_at();

-- Insert sample activities data
INSERT INTO public.activities (title, description, mood, sub_mood, age_min, age_max, difficulty_level, duration_minutes, materials, steps, categories, tags, indoor, outdoor) VALUES
-- Happy activities
('Silly Dance Party', 'Create your own dance moves and have a solo dance party!', 'happy', 'excited', 5, 10, 1, 15, 
 '["Music (phone/speaker)", "Open space", "Optional: colorful scarves or ribbons"]'::jsonb,
 '["Put on your favorite upbeat song", "Start with simple moves like marching in place", "Add arm movements - wave them high and low", "Try spinning around slowly", "Make up your own silly moves", "Dance for the whole song!"]'::jsonb,
 '["Physical Activity", "Creative Expression"]'::jsonb,
 '["movement", "music", "energy", "creativity"]'::jsonb,
 true, true),

('Rainbow Art Explosion', 'Create a colorful masterpiece using different art supplies!', 'happy', 'joyful', 5, 10, 2, 30,
 '["Paper", "Crayons/markers/colored pencils", "Optional: stickers", "Optional: glue stick"]'::jsonb,
 '["Gather all your colorful art supplies", "Draw a big rainbow across your paper", "Fill each stripe with different patterns", "Add clouds, sun, and flowers around it", "Use stickers to decorate if you have them", "Sign your masterpiece!"]'::jsonb,
 '["Art & Crafts", "Creative Expression"]'::jsonb,
 '["art", "colors", "creativity", "rainbow"]'::jsonb,
 true, false),

-- Sad activities
('Cozy Reading Nest', 'Create a special comfortable space just for you and a good book.', 'sad', 'lonely', 5, 10, 1, 20,
 '["Blankets", "Pillows", "Favorite book", "Stuffed animal (optional)", "Flashlight (optional)"]'::jsonb,
 '["Find a quiet corner in your room", "Arrange pillows to make it comfy", "Wrap yourself in a soft blanket", "Get your favorite book or ask for one", "Snuggle with a stuffed animal if you want", "Read quietly in your cozy nest"]'::jsonb,
 '["Quiet Time", "Self-Soothing"]'::jsonb,
 '["reading", "comfort", "quiet", "cozy"]'::jsonb,
 true, false),

('Feelings Journal', 'Draw or write about your feelings in a special book just for you.', 'sad', 'upset', 6, 10, 2, 25,
 '["Notebook or paper", "Crayons or pencils", "Stickers (optional)"]'::jsonb,
 '["Find a quiet place to sit", "Write or draw how you are feeling", "Use colors that match your mood", "Write about what made you feel this way", "Draw a picture of something that makes you happy", "Decorate the page with stickers if you want"]'::jsonb,
 '["Emotional Processing", "Creative Expression"]'::jsonb,
 '["feelings", "writing", "drawing", "emotions"]'::jsonb,
 true, false),

-- Angry activities
('Anger Release Exercise', 'Get those big feelings out in a safe and healthy way!', 'angry', 'frustrated', 5, 10, 1, 10,
 '["Pillows", "Open space", "Timer (optional)"]'::jsonb,
 '["Find a safe space with room to move", "Take 3 deep breaths", "Punch or squeeze pillows (not people!)", "Stomp your feet on the ground", "Make angry faces in a mirror", "Take 3 more deep breaths when done"]'::jsonb,
 '["Physical Release", "Emotional Regulation"]'::jsonb,
 '["anger", "physical", "release", "regulation"]'::jsonb,
 true, true),

('Worry Stone Painting', 'Paint a special rock to hold when you feel worried or upset.', 'angry', 'mad', 6, 10, 2, 35,
 '["Smooth rocks", "Washable paint", "Paintbrushes", "Water cup", "Paper towels"]'::jsonb,
 '["Find a smooth rock outside or use one you have", "Wash and dry the rock completely", "Paint calming colors or patterns on it", "Add dots, stripes, or smiley faces", "Let it dry completely", "Hold your worry stone when you need comfort"]'::jsonb,
 '["Art & Crafts", "Self-Soothing"]'::jsonb,
 '["painting", "worry", "comfort", "mindfulness"]'::jsonb,
 true, true),

-- Scared activities
('Bravery Cape Creation', 'Make a special cape that gives you superpowers to be brave!', 'scared', 'worried', 5, 10, 2, 25,
 '["Old towel or blanket", "Safety pins or clips", "Markers", "Stickers", "Optional: aluminum foil for decoration"]'::jsonb,
 '["Choose a towel or small blanket", "Decorate it with brave symbols like stars or lightning", "Add your initials with markers", "Attach it safely to your shoulders", "Practice superhero poses", "Wear it when you need to feel brave!"]'::jsonb,
 '["Creative Expression", "Confidence Building"]'::jsonb,
 '["bravery", "confidence", "superhero", "creativity"]'::jsonb,
 true, false),

('Safety Hunt Game', 'Find all the safe and comforting things in your space.', 'scared', 'afraid', 5, 10, 1, 15,
 '["Paper", "Pencil", "Adult helper"]'::jsonb,
 '["Walk around your room with an adult", "Point out things that keep you safe", "Make a list or draw pictures of safe things", "Find soft things that comfort you", "Locate light switches and nightlights", "Remember these safe things when scared"]'::jsonb,
 '["Safety Recognition", "Comfort Building"]'::jsonb,
 '["safety", "comfort", "exploration", "security"]'::jsonb,
 true, false),

-- Excited activities
('Treasure Hunt Adventure', 'Create and go on your very own treasure hunt!', 'excited', 'energetic', 5, 10, 2, 30,
 '["Paper", "Pencil", "Small treasures to hide", "Basket or bag", "Optional: map coloring supplies"]'::jsonb,
 '["Think of 5-7 small treasures to find", "Hide them around your space with an adult", "Draw a simple map with clues", "Follow your map to find each treasure", "Collect treasures in your basket", "Celebrate your successful hunt!"]'::jsonb,
 '["Adventure", "Problem Solving"]'::jsonb,
 '["adventure", "exploration", "problem-solving", "fun"]'::jsonb,
 true, true),

('Build-a-Fort Challenge', 'Construct an amazing fort using household items!', 'excited', 'playful', 6, 10, 3, 45,
 '["Blankets", "Pillows", "Chairs", "Books (for weights)", "Clips or tape", "Flashlight"]'::jsonb,
 '["Choose a good spot for your fort", "Arrange chairs as fort posts", "Drape blankets over chairs", "Use books to hold down blanket edges", "Add pillows inside for comfort", "Test your fort and make it cozy!", "Enjoy your new hideout!"]'::jsonb,
 '["Building", "Creative Play"]'::jsonb,
 '["building", "fort", "creativity", "engineering"]'::jsonb,
 true, false);

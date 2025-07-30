
-- Update existing mood values to match MoodSelector component
UPDATE activities SET mood = 'anxious' WHERE mood = 'scared';
UPDATE activities SET mood = 'frustrated' WHERE mood = 'angry';

-- Add comprehensive activities for the 'bored' mood
INSERT INTO activities (
  title, description, mood, sub_mood, age_min, age_max, difficulty_level, 
  duration_minutes, materials, steps, categories, tags, indoor, outdoor,
  material_alternatives, emotional_goal, image, supportive_messages
) VALUES 
(
  'Mystery Box Creation',
  'Turn everyday objects into exciting mysteries to solve and explore!',
  'bored', 'restless', 5, 10, 1, 20,
  '["Small cardboard box", "Various household objects", "Paper", "Crayons or markers"]',
  '["Find a small box and gather 3-5 interesting objects from around your home", "Place one object in the box without showing anyone", "Write 3 clues about the object on paper", "Let family members guess what''s inside using your clues", "Take turns creating mystery boxes for each other", "Draw pictures of your favorite mystery objects"]',
  '["creative", "problem-solving"]',
  '["mystery", "creativity", "family-fun"]',
  true, false,
  '[{"original": "Small cardboard box", "alternatives": ["Pillowcase", "Paper bag", "Shoebox"]}]',
  'Mystery boxes stimulate curiosity and imagination, turning boredom into excitement through discovery and creative thinking.',
  '/placeholder.svg',
  '{"encouragement": "Every object has a story - you''re becoming a mystery master!", "validation": "Your curiosity and creativity make ordinary things extraordinary!"}'
),
(
  'Indoor Obstacle Adventure',
  'Create an exciting obstacle course using pillows, chairs, and imagination!',
  'bored', 'need_movement', 5, 10, 2, 25,
  '["Pillows", "Chairs", "Blankets", "Tape (optional)", "Timer"]',
  '["Clear a safe space in your living room or bedroom", "Use pillows to create stepping stones on the floor", "Set up chairs to crawl under (like tunnels)", "Drape blankets over furniture to make hideouts", "Create a path that goes: hop on pillows → crawl under chairs → army crawl under blankets", "Time yourself completing the course, then try to beat your record", "Invite family members to try your obstacle course"]',
  '["physical", "creative"]',
  '["movement", "creativity", "challenge"]',
  true, false,
  '[{"original": "Pillows", "alternatives": ["Couch cushions", "Folded towels", "Stuffed animals"]}, {"original": "Chairs", "alternatives": ["Low table", "Cardboard boxes", "Ottoman"]}]',
  'Physical movement helps release restless energy and creates a sense of accomplishment, turning boredom into active fun.',
  '/placeholder.svg',
  '{"encouragement": "You''re an obstacle course architect - every challenge you create is awesome!", "validation": "Moving your body when you''re bored shows you know how to take care of yourself!"}'
),
(
  'Story Chain Adventure',
  'Create amazing stories by building them one sentence at a time with others!',
  'bored', 'unstimulated', 6, 10, 1, 15,
  '["Paper", "Pencil or pen", "Family members or friends"]',
  '["Gather at least one other person to play with", "Start with an exciting opening like: ''Once upon a time, in a magical forest...''", "The first person writes one sentence, then passes the paper", "The next person reads the story and adds their own sentence", "Keep passing the paper until everyone has added 3-4 sentences", "Read the complete silly story out loud together", "Draw a picture of your favorite part of the story"]',
  '["creative", "social"]',
  '["storytelling", "collaboration", "imagination"]',
  true, false,
  '[{"original": "Paper", "alternatives": ["Notebook", "Back of used paper", "Tablet or phone notes"]}, {"original": "Family members", "alternatives": ["Stuffed animals as characters", "Imaginary friends", "Solo story with different voices"]}]',
  'Collaborative storytelling stimulates imagination and social connection, transforming boredom into creative expression and shared joy.',
  '/placeholder.svg',
  '{"encouragement": "Every sentence you add makes the story more magical - you''re a fantastic storyteller!", "validation": "Your imagination can turn any boring moment into an adventure!"}'
),
(
  'Kitchen Science Lab',
  'Become a scientist using safe kitchen ingredients for amazing experiments!',
  'bored', 'curious', 6, 10, 2, 30,
  '["Baking soda", "White vinegar", "Food coloring", "Clear glasses", "Measuring spoons", "Adult helper"]',
  '["Ask an adult to help you gather the materials safely", "Put on your ''scientist coat'' (apron or old shirt)", "In a clear glass, add 2 tablespoons of baking soda", "Add 2-3 drops of food coloring to make it colorful", "Slowly pour 1/4 cup of vinegar into the glass", "Watch the amazing fizzy reaction!", "Try different color combinations in separate glasses", "Make predictions about what will happen with different amounts"]',
  '["educational", "science"]',
  '["experiments", "learning", "discovery"]',
  true, false,
  '[{"original": "Food coloring", "alternatives": ["Natural coloring from fruits", "Skip coloring", "Washable markers (few drops in water)"]}, {"original": "Clear glasses", "alternatives": ["Plastic cups", "Small bowls", "Mason jars"]}]',
  'Hands-on science experiments satisfy curiosity and create wonder, turning boredom into discovery and learning through safe exploration.',
  '/placeholder.svg',
  '{"encouragement": "You''re a real scientist making amazing discoveries - every experiment teaches you something new!", "validation": "Your curiosity about how things work makes you a natural explorer!"}'
),
(
  'Treasure Hunt Creator',
  'Design and solve exciting treasure hunts around your home!',
  'bored', 'understimulated', 5, 10, 2, 35,
  '["Paper", "Crayons or markers", "Small ''treasure'' (toy, treat, or prize)", "Hiding spots around home"]',
  '["Choose a special ''treasure'' to hide (small toy, sticker, or healthy snack)", "Pick 5-7 hiding spots around your home", "Write or draw clues for each location (''Look where you brush your teeth'' for bathroom)", "Start with an easy clue and make them gradually trickier", "Hide your treasure at the final location", "Ask a family member to follow your clues", "Switch roles - let them create a treasure hunt for you!", "Make a map of all the locations for extra fun"]',
  '["creative", "problem-solving"]',
  '["adventure", "creativity", "family-fun"]',
  true, false,
  '[{"original": "Paper", "alternatives": ["Index cards", "Sticky notes", "Back of used paper"]}, {"original": "Small treasure", "alternatives": ["Handmade coupon for hug", "Favorite snack", "Special rock or shell"]}]',
  'Creating treasure hunts exercises problem-solving skills and builds anticipation, transforming boredom into exciting adventure and accomplishment.',
  '/placeholder.svg',
  '{"encouragement": "You''re a treasure hunt master - your clues are clever and fun to solve!", "validation": "Creating fun for others shows how thoughtful and creative you are!"}'
),
(
  'Dance Party DJ',
  'Create your own dance party with music, moves, and lots of fun!',
  'bored', 'need_energy', 5, 10, 1, 20,
  '["Music player or phone", "Open space", "Colorful scarves or ribbons (optional)", "Family members (optional)"]',
  '["Clear a safe space where you can move freely", "Choose 3-4 of your favorite upbeat songs", "Start with gentle stretches to warm up your body", "When the music starts, let your body move however it wants", "Try different dance moves: marching, spinning, jumping, wiggling", "Use scarves or ribbons to make your movements more colorful", "Invite family members to join your dance party", "End with slow, calming movements as the music gets quieter"]',
  '["physical", "creative"]',
  '["movement", "music", "expression"]',
  true, false,
  '[{"original": "Music player", "alternatives": ["Singing your own songs", "Humming", "Making rhythm with hands"]}, {"original": "Colorful scarves", "alternatives": ["Dish towels", "Streamers", "Your imagination"]}]',
  'Dancing releases physical energy and boosts mood through movement and music, turning boredom into joyful self-expression.',
  '/placeholder.svg',
  '{"encouragement": "Your dance moves are uniquely yours - every step is perfect!", "validation": "Moving your body when you need energy shows you''re listening to what you need!"}'
);

-- Update existing anxious activities to be more appropriate for children's anxiety
UPDATE activities 
SET 
  title = 'Calming Worry Stones',
  description = 'Create special stones that help calm worried feelings and anxious thoughts.',
  emotional_goal = 'Worry stones provide a tactile way to self-soothe and manage anxious feelings, giving children a concrete tool for emotional regulation.',
  supportive_messages = '{"encouragement": "Your worry stone is like a magical helper that''s always there when you need it!", "validation": "It''s normal to feel worried sometimes - you''re learning great ways to feel better!"}'
WHERE mood = 'anxious' AND title LIKE '%Calming%';

-- Update existing frustrated activities to be more appropriate for children's frustration
UPDATE activities 
SET 
  title = 'Frustration Release Bottle',
  description = 'Create a magical bottle that helps release big frustrated feelings safely.',
  emotional_goal = 'This activity provides a safe physical outlet for frustration while teaching emotional regulation and the temporary nature of difficult feelings.',
  supportive_messages = '{"encouragement": "Shaking out your frustrated feelings shows how smart you are about taking care of your emotions!", "validation": "Everyone feels frustrated sometimes - you''re learning healthy ways to handle it!"}'
WHERE mood = 'frustrated' AND title LIKE '%Release%';

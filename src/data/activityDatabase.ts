
export interface MaterialAlternative {
  original: string;
  alternatives: string[];
  difficulty: 'easy' | 'medium' | 'hard';
}

export interface ActivityPrompt {
  id: string;
  title: string;
  description: string;
  materials: string[];
  materialAlternatives: MaterialAlternative[];
  steps: string[];
  emotionalGoal: string;
  image: string;
  ageRange: '5-7' | '8-10' | '5-10';
  difficulty: 'easy' | 'medium' | 'hard';
  estimatedTime: string;
  category: 'indoor' | 'outdoor' | 'creative' | 'physical' | 'mindful';
  tags: string[];
}

export const expandedActivityDatabase: Record<string, ActivityPrompt[]> = {
  sad: [
    {
      id: "sad-001",
      title: "Comfort Cloud Fort",
      description: "Build a cozy hideaway where you can feel safe and calm",
      materials: ["Blankets", "Pillows", "Chairs or couch", "Soft toys", "Flashlight"],
      materialAlternatives: [
        { original: "Blankets", alternatives: ["Bedsheets", "Towels", "Throws"], difficulty: 'easy' },
        { original: "Flashlight", alternatives: ["Phone light", "Lamp", "Candles (with adult)"], difficulty: 'easy' },
        { original: "Chairs", alternatives: ["Table", "Couch cushions", "Laundry basket"], difficulty: 'medium' }
      ],
      steps: [
        "Find a quiet corner in your room or living room",
        "Use chairs or your couch to make the frame",
        "Drape blankets over the top to make walls",
        "Fill it with soft pillows and your favorite stuffed animals",
        "Bring in a flashlight for gentle lighting",
        "Crawl inside and take deep, slow breaths"
      ],
      emotionalGoal: "This cozy space helps you feel protected and calm when big feelings feel overwhelming.",
      image: "photo-1518495973542-4542c06a5843",
      ageRange: "5-10",
      difficulty: "easy",
      estimatedTime: "15-30 minutes",
      category: "indoor",
      tags: ["comfort", "safe space", "calming", "cozy"]
    },
    {
      id: "sad-002",
      title: "Feelings Rainbow Painting",
      description: "Paint your emotions using colors and watch them transform",
      materials: ["Paper", "Watercolor paints", "Water", "Brushes", "Paper towels"],
      materialAlternatives: [
        { original: "Watercolor paints", alternatives: ["Food coloring + water", "Markers", "Crayons"], difficulty: 'easy' },
        { original: "Brushes", alternatives: ["Cotton swabs", "Sponges", "Fingers"], difficulty: 'easy' },
        { original: "Paper", alternatives: ["Cardboard", "Paper plates", "Newspaper"], difficulty: 'easy' }
      ],
      steps: [
        "Start with dark colors for how you feel right now",
        "Paint big, messy strokes - it's okay to be wild!",
        "Slowly add brighter colors on top",
        "Watch how the colors mix and change",
        "End with your favorite happy colors",
        "Tell someone about your color story"
      ],
      emotionalGoal: "Art helps you express feelings that are hard to put into words and shows that emotions can change.",
      image: "photo-1465146344425-f00d5f5c8f07",
      ageRange: "5-10",
      difficulty: "easy",
      estimatedTime: "20-40 minutes",
      category: "creative",
      tags: ["art", "expression", "emotions", "color"]
    },
    {
      id: "sad-003",
      title: "Memory Box of Happy Times",
      description: "Create a special box filled with things that make you smile",
      materials: ["Small box", "Photos", "Small toys", "Stickers", "Colored paper"],
      materialAlternatives: [
        { original: "Small box", alternatives: ["Shoe box", "Plastic container", "Paper bag"], difficulty: 'easy' },
        { original: "Photos", alternatives: ["Drawings", "Written memories", "Small objects"], difficulty: 'easy' },
        { original: "Stickers", alternatives: ["Drawings", "Colored tape", "Stamps"], difficulty: 'easy' }
      ],
      steps: [
        "Decorate your box with bright colors and stickers",
        "Find photos of happy times with family and friends",
        "Add small toys or objects that make you smile",
        "Write notes about your favorite memories",
        "Include anything that smells good or feels nice",
        "Use your box whenever you need a happiness boost"
      ],
      emotionalGoal: "This helps you remember that sad feelings are temporary and good memories are always with you.",
      image: "photo-1472396961693-142e6e269027",
      ageRange: "5-10",
      difficulty: "easy",
      estimatedTime: "30-45 minutes",
      category: "creative",
      tags: ["memory", "happiness", "collection", "comfort"]
    },
    {
      id: "sad-004",
      title: "Feelings Journal Comic Strip",
      description: "Draw your feelings as a comic story with a happy ending",
      materials: ["Paper", "Colored pencils", "Markers", "Ruler"],
      materialAlternatives: [
        { original: "Colored pencils", alternatives: ["Crayons", "Markers", "Regular pencils"], difficulty: 'easy' },
        { original: "Ruler", alternatives: ["Straight edge", "Book edge", "Freehand"], difficulty: 'easy' }
      ],
      steps: [
        "Fold your paper into 6 squares like a comic strip",
        "In the first square, draw how you feel right now",
        "In squares 2-4, draw what made you feel sad",
        "In square 5, draw yourself doing something that helps",
        "In the last square, draw yourself feeling better",
        "Add speech bubbles with your thoughts"
      ],
      emotionalGoal: "This helps you see that feelings have a beginning, middle, and end - and that you can influence the ending.",
      image: "photo-1455390582262-044cdead277a",
      ageRange: "8-10",
      difficulty: "medium",
      estimatedTime: "25-40 minutes",
      category: "creative",
      tags: ["storytelling", "drawing", "emotions", "narrative"]
    },
    {
      id: "sad-005",
      title: "Kindness Rock Garden",
      description: "Paint rocks with kind messages for others to find",
      materials: ["Smooth rocks", "Acrylic paint", "Brushes", "Permanent markers"],
      materialAlternatives: [
        { original: "Acrylic paint", alternatives: ["Nail polish", "Markers", "Sharpies"], difficulty: 'easy' },
        { original: "Smooth rocks", alternatives: ["Cardboard pieces", "Wooden blocks", "Shells"], difficulty: 'easy' }
      ],
      steps: [
        "Clean your rocks and let them dry",
        "Paint bright, cheerful colors on each rock",
        "Once dry, write kind messages like 'You are loved'",
        "Add simple drawings like hearts or smiley faces",
        "Place the rocks in your garden or neighborhood",
        "Imagine how happy people will be when they find them"
      ],
      emotionalGoal: "Helping others feel better is one of the best ways to help yourself feel better too.",
      image: "photo-1500673922987-e212871fec22",
      ageRange: "5-10",
      difficulty: "easy",
      estimatedTime: "45-60 minutes",
      category: "creative",
      tags: ["kindness", "painting", "community", "helping"]
    },
    {
      id: "sad-006",
      title: "Cuddle Creature Creation",
      description: "Make a soft friend to hug when you need comfort",
      materials: ["Soft fabric", "Cotton stuffing", "Needle and thread", "Buttons"],
      materialAlternatives: [
        { original: "Soft fabric", alternatives: ["Old t-shirt", "Sock", "Pillowcase"], difficulty: 'easy' },
        { original: "Cotton stuffing", alternatives: ["Old pillow stuffing", "Tissue paper", "Fabric scraps"], difficulty: 'easy' },
        { original: "Needle and thread", alternatives: ["Safety pins", "Fabric glue", "Stapler"], difficulty: 'medium' }
      ],
      steps: [
        "Cut two matching shapes from your fabric (heart, star, animal)",
        "Decorate one side with buttons for eyes and a smile",
        "With adult help, sew or glue around the edges",
        "Leave a small opening to add stuffing",
        "Fill with cotton or soft materials",
        "Close the opening and give your new friend a name"
      ],
      emotionalGoal: "Having a special comfort object helps you feel less alone and more secure.",
      image: "photo-1544947950-fa07a98d237f",
      ageRange: "8-10",
      difficulty: "medium",
      estimatedTime: "60-90 minutes",
      category: "creative",
      tags: ["crafts", "comfort", "sewing", "friendship"]
    }
  ],
  anxious: [
    {
      id: "anxious-001",
      title: "Worry Stone Garden",
      description: "Create special stones that hold your worries so you don't have to",
      materials: ["Smooth rocks", "Paint", "Markers", "Small box"],
      materialAlternatives: [
        { original: "Smooth rocks", alternatives: ["Cardboard circles", "Wooden discs", "Large buttons"], difficulty: 'easy' },
        { original: "Paint", alternatives: ["Markers", "Stickers", "Colored tape"], difficulty: 'easy' }
      ],
      steps: [
        "Find 3-5 smooth rocks outside or from a craft store",
        "Think about what's worrying you",
        "Paint each rock with colors that represent your worries",
        "When you're done, hold each rock and tell it your worry",
        "Put all the worry rocks in a special box",
        "Whenever you feel worried, hold a rock instead of keeping the worry in your head"
      ],
      emotionalGoal: "This helps move worries from your mind to something outside of you, making them feel more manageable.",
      image: "photo-1500673922987-e212871fec22",
      ageRange: "5-10",
      difficulty: "easy",
      estimatedTime: "30-45 minutes",
      category: "mindful",
      tags: ["worry", "mindfulness", "stones", "calming"]
    },
    {
      id: "anxious-002",
      title: "Balloon Breathing Buddy",
      description: "Make a special balloon friend to practice calm breathing",
      materials: ["Balloons", "Markers", "Ribbon", "Cotton balls"],
      materialAlternatives: [
        { original: "Balloons", alternatives: ["Paper bags", "Plastic bags", "Soap bubbles"], difficulty: 'easy' },
        { original: "Cotton balls", alternatives: ["Tissue paper", "Fabric scraps", "Feathers"], difficulty: 'easy' }
      ],
      steps: [
        "Blow up a balloon slowly, practicing deep breaths",
        "Draw a calm, friendly face on your balloon",
        "Tie ribbons to make hair or decorations",
        "Glue cotton balls for a soft, cloud-like texture",
        "Hold your balloon buddy and breathe with it",
        "When you breathe in, imagine filling up like the balloon"
      ],
      emotionalGoal: "Visual breathing aids help children learn to regulate their breathing and calm their nervous system.",
      image: "photo-1534361960057-19889df7cdc7",
      ageRange: "5-7",
      difficulty: "easy",
      estimatedTime: "15-25 minutes",
      category: "mindful",
      tags: ["breathing", "anxiety", "buddy", "calm"]
    },
    {
      id: "anxious-003",
      title: "Calm Down Sensory Bottle",
      description: "Create a magical bottle that helps you feel peaceful",
      materials: ["Clear bottle", "Glitter", "Food coloring", "Corn syrup", "Water"],
      materialAlternatives: [
        { original: "Corn syrup", alternatives: ["Honey", "Shampoo", "Dish soap"], difficulty: 'easy' },
        { original: "Glitter", alternatives: ["Rice", "Small beads", "Sequins"], difficulty: 'easy' },
        { original: "Clear bottle", alternatives: ["Jar", "Plastic container", "Water bottle"], difficulty: 'easy' }
      ],
      steps: [
        "Fill your bottle halfway with warm water",
        "Add a few drops of your favorite food coloring",
        "Pour in corn syrup to make it move slowly",
        "Add glitter or small objects that will float",
        "Seal the bottle tightly with adult help",
        "Shake it up and watch the glitter settle while you breathe"
      ],
      emotionalGoal: "The slow, hypnotic movement helps focus attention and naturally calms the mind.",
      image: "photo-1518709268805-4e9042af2176",
      ageRange: "5-10",
      difficulty: "easy",
      estimatedTime: "20-30 minutes",
      category: "mindful",
      tags: ["sensory", "calming", "focus", "mindfulness"]
    },
    {
      id: "anxious-004",
      title: "Superhero Confidence Cape",
      description: "Design a cape that gives you brave superpowers",
      materials: ["Fabric or old sheet", "Markers", "Velcro", "Scissors"],
      materialAlternatives: [
        { original: "Fabric", alternatives: ["Large towel", "Pillowcase", "Paper"], difficulty: 'easy' },
        { original: "Velcro", alternatives: ["Safety pins", "Ties", "Clips"], difficulty: 'easy' }
      ],
      steps: [
        "Cut your fabric into a cape shape",
        "Draw or write your superpowers on the cape",
        "Add symbols that make you feel strong and brave",
        "Attach velcro or ties to wear around your neck",
        "Put on your cape when you need to feel confident",
        "Strike superhero poses and say brave words"
      ],
      emotionalGoal: "Role-playing as a superhero helps children access their inner strength and confidence.",
      image: "photo-1571019613454-1cb2f99b2d8b",
      ageRange: "5-10",
      difficulty: "medium",
      estimatedTime: "30-45 minutes",
      category: "creative",
      tags: ["confidence", "superhero", "brave", "costume"]
    },
    {
      id: "anxious-005",
      title: "Mindful Nature Scavenger Hunt",
      description: "Go outside and find natural items that help you feel calm",
      materials: ["Small bag", "Paper", "Pencil", "Magnifying glass"],
      materialAlternatives: [
        { original: "Small bag", alternatives: ["Pockets", "Container", "Basket"], difficulty: 'easy' },
        { original: "Magnifying glass", alternatives: ["Phone camera", "Just your eyes", "Binoculars"], difficulty: 'easy' }
      ],
      steps: [
        "Make a list of calm things to find: smooth stone, soft leaf, pretty flower",
        "Go outside and search slowly, breathing deeply",
        "When you find each item, hold it and notice how it feels",
        "Take time to really look at the colors and textures",
        "Collect items that make you feel peaceful",
        "Create a nature display at home with your treasures"
      ],
      emotionalGoal: "Nature connection and mindful observation naturally reduce anxiety and promote calm feelings.",
      image: "photo-1441260038675-7329ab4cc264",
      ageRange: "5-10",
      difficulty: "easy",
      estimatedTime: "30-60 minutes",
      category: "outdoor",
      tags: ["nature", "mindfulness", "outdoors", "scavenger hunt"]
    },
    {
      id: "anxious-006",
      title: "Worry Warrior Shield",
      description: "Build a protective shield decorated with your strengths",
      materials: ["Cardboard", "Aluminum foil", "Markers", "Stickers", "Tape"],
      materialAlternatives: [
        { original: "Cardboard", alternatives: ["Poster board", "Large paper", "Pizza box"], difficulty: 'easy' },
        { original: "Aluminum foil", alternatives: ["Shiny paper", "Mirrors", "Reflective tape"], difficulty: 'easy' }
      ],
      steps: [
        "Cut cardboard into a shield shape",
        "Cover with aluminum foil for armor",
        "Write your strengths and brave qualities on it",
        "Add symbols of things that protect you (family, friends, pets)",
        "Decorate with colors that make you feel strong",
        "Hold your shield when facing something scary"
      ],
      emotionalGoal: "This helps children remember their inner strengths and feel protected when facing fears.",
      image: "photo-1578662996442-48f60103fc96",
      ageRange: "8-10",
      difficulty: "medium",
      estimatedTime: "45-60 minutes",
      category: "creative",
      tags: ["protection", "strength", "warrior", "confidence"]
    }
  ],
  excited: [
    {
      id: "excited-001",
      title: "Energy Dance Sculpture",
      description: "Use your body and materials to create a dance that shows your excitement",
      materials: ["Colorful ribbons", "Upbeat music", "Space to move", "Scarves"],
      materialAlternatives: [
        { original: "Ribbons", alternatives: ["Streamers", "Fabric strips", "Plastic bags"], difficulty: 'easy' },
        { original: "Scarves", alternatives: ["Towels", "Pillowcases", "Sheets"], difficulty: 'easy' }
      ],
      steps: [
        "Put on your favorite energetic music",
        "Tie ribbons to your wrists and ankles",
        "Dance however feels good - jump, spin, wiggle!",
        "Watch how the ribbons move with you",
        "Try making big movements, then small ones",
        "End by taking three deep breaths and feeling proud"
      ],
      emotionalGoal: "This helps you celebrate your excitement while learning to channel that energy in positive ways.",
      image: "photo-1485827404703-89b55fcc595e",
      ageRange: "5-10",
      difficulty: "easy",
      estimatedTime: "15-30 minutes",
      category: "physical",
      tags: ["dance", "energy", "movement", "celebration"]
    },
    {
      id: "excited-002",
      title: "Celebration Confetti Launcher",
      description: "Build a fun launcher to celebrate your excitement",
      materials: ["Toilet paper roll", "Tissue paper", "Rubber band", "Scissors"],
      materialAlternatives: [
        { original: "Toilet paper roll", alternatives: ["Paper cup", "Cardboard tube", "Plastic bottle"], difficulty: 'easy' },
        { original: "Tissue paper", alternatives: ["Regular paper", "Leaves", "Flower petals"], difficulty: 'easy' }
      ],
      steps: [
        "Cut colorful tissue paper into small pieces",
        "Decorate your toilet paper roll with designs",
        "Fill one end with confetti pieces",
        "Stretch a rubber band over the filled end",
        "Aim up and release the rubber band to launch",
        "Dance around in your confetti shower"
      ],
      emotionalGoal: "This gives you a physical way to express and celebrate your happy, excited feelings.",
      image: "photo-1464207687429-7505649dae38",
      ageRange: "5-10",
      difficulty: "easy",
      estimatedTime: "20-30 minutes",
      category: "creative",
      tags: ["celebration", "confetti", "launcher", "joy"]
    },
    {
      id: "excited-003",
      title: "Excitement Energy Jar",
      description: "Capture your excitement in a sparkly jar to save and share",
      materials: ["Mason jar", "Glitter", "Colored water", "Stickers", "LED lights"],
      materialAlternatives: [
        { original: "Mason jar", alternatives: ["Any clear jar", "Plastic bottle", "Container"], difficulty: 'easy' },
        { original: "LED lights", alternatives: ["Glow sticks", "Reflective tape", "Shiny objects"], difficulty: 'easy' }
      ],
      steps: [
        "Fill your jar with water and food coloring",
        "Add lots of colorful glitter and sparkles",
        "Drop in battery-powered LED lights",
        "Seal the jar and shake it up",
        "Watch it sparkle and swirl like your excitement",
        "Show it to family and friends to share your joy"
      ],
      emotionalGoal: "This helps you contain and share your excitement in a beautiful, tangible way.",
      image: "photo-1518709268805-4e9042af2176",
      ageRange: "5-10",
      difficulty: "easy",
      estimatedTime: "25-35 minutes",
      category: "creative",
      tags: ["excitement", "sparkle", "jar", "sharing"]
    },
    {
      id: "excited-004",
      title: "Adventure Treasure Map",
      description: "Create a map of all the exciting places you want to explore",
      materials: ["Large paper", "Markers", "Stickers", "Tea bags", "Tape"],
      materialAlternatives: [
        { original: "Large paper", alternatives: ["Poster board", "Brown paper bag", "Cardboard"], difficulty: 'easy' },
        { original: "Tea bags", alternatives: ["Coffee", "Brown paint", "Dirt"], difficulty: 'medium' }
      ],
      steps: [
        "Rub damp tea bags on paper to make it look old",
        "Draw a map of your neighborhood or dream locations",
        "Mark exciting places with X's and colorful symbols",
        "Add paths and adventures between locations",
        "Create a legend explaining all your symbols",
        "Plan a real adventure to one of your marked spots"
      ],
      emotionalGoal: "This channels excitement into planning and imagination, helping you focus that energy constructively.",
      image: "photo-1441057206919-63d19fac2369",
      ageRange: "8-10",
      difficulty: "medium",
      estimatedTime: "40-60 minutes",
      category: "creative",
      tags: ["adventure", "mapping", "exploration", "planning"]
    },
    {
      id: "excited-005",
      title: "Happiness Explosion Art",
      description: "Create colorful art that bursts with your excited feelings",
      materials: ["Canvas or paper", "Sponges", "Paint", "Straws", "Spray bottles"],
      materialAlternatives: [
        { original: "Canvas", alternatives: ["Cardboard", "Paper", "Fabric"], difficulty: 'easy' },
        { original: "Spray bottles", alternatives: ["Brushes", "Fingers", "Droppers"], difficulty: 'easy' }
      ],
      steps: [
        "Mix bright, happy colors in different containers",
        "Dip sponges in paint and dab all over your canvas",
        "Use straws to blow paint drops into star shapes",
        "Spray diluted paint to create explosive effects",
        "Layer colors to show how big your excitement feels",
        "Let it dry and display your happiness explosion"
      ],
      emotionalGoal: "This provides a healthy outlet for intense positive emotions through creative expression.",
      image: "photo-1465146344425-f00d5f5c8f07",
      ageRange: "5-10",
      difficulty: "medium",
      estimatedTime: "30-45 minutes",
      category: "creative",
      tags: ["art", "explosion", "color", "expression"]
    },
    {
      id: "excited-006",
      title: "Victory Dance Video",
      description: "Create and film your own celebration dance",
      materials: ["Phone or camera", "Costume pieces", "Props", "Music"],
      materialAlternatives: [
        { original: "Phone", alternatives: ["Tablet", "Camera", "Just performing"], difficulty: 'easy' },
        { original: "Costume pieces", alternatives: ["Regular clothes", "Accessories", "Homemade items"], difficulty: 'easy' }
      ],
      steps: [
        "Choose your favorite high-energy song",
        "Put on fun clothes or costumes",
        "Practice your best dance moves",
        "Set up the camera and press record",
        "Dance like nobody's watching - be silly and free",
        "Watch your video and share with people who love you"
      ],
      emotionalGoal: "This helps you celebrate achievements and express joy while building confidence and memories.",
      image: "photo-1493225457124-a3eb161ffa5f",
      ageRange: "8-10",
      difficulty: "easy",
      estimatedTime: "20-40 minutes",
      category: "physical",
      tags: ["dance", "video", "celebration", "performance"]
    }
  ],
  bored: [
    {
      id: "bored-001",
      title: "Mystery Adventure Box",
      description: "Create an adventure using random items from around your house",
      materials: ["Box", "10 random household items", "Paper", "Pencil"],
      materialAlternatives: [
        { original: "Box", alternatives: ["Bag", "Container", "Basket"], difficulty: 'easy' },
        { original: "Random items", alternatives: ["Toys", "Kitchen items", "Craft supplies"], difficulty: 'easy' }
      ],
      steps: [
        "Collect 10 random things without thinking too hard",
        "Put them all in a box and shake it up",
        "Pull out 3 items without looking",
        "Create a story where these 3 things are magical tools",
        "Act out an adventure using your magical tools",
        "Draw a picture of your adventure when you're done"
      ],
      emotionalGoal: "This sparks creativity and shows you that adventure can be found anywhere, even when things seem boring.",
      image: "photo-1441057206919-63d19fac2369",
      ageRange: "5-10",
      difficulty: "easy",
      estimatedTime: "30-45 minutes",
      category: "creative",
      tags: ["adventure", "creativity", "imagination", "storytelling"]
    },
    {
      id: "bored-002",
      title: "Secret Agent Mission",
      description: "Create spy missions around your house or yard",
      materials: ["Paper", "Invisible ink", "Magnifying glass", "Notebook"],
      materialAlternatives: [
        { original: "Invisible ink", alternatives: ["Lemon juice", "White crayon", "Light pencil"], difficulty: 'easy' },
        { original: "Magnifying glass", alternatives: ["Phone camera zoom", "Just your eyes", "Glasses"], difficulty: 'easy' }
      ],
      steps: [
        "Write secret messages with invisible ink",
        "Create a spy identity and badge",
        "Set up a mission to find hidden objects",
        "Use your magnifying glass to look for clues",
        "Sneak around quietly practicing spy moves",
        "Complete your mission and report your findings"
      ],
      emotionalGoal: "This turns ordinary surroundings into an exciting mystery, proving that boredom can be transformed into adventure.",
      image: "photo-1578662996442-48f60103fc96",
      ageRange: "8-10",
      difficulty: "medium",
      estimatedTime: "45-60 minutes",
      category: "creative",
      tags: ["spy", "mystery", "adventure", "investigation"]
    },
    {
      id: "bored-003",
      title: "Indoor Obstacle Course",
      description: "Transform your living space into an exciting challenge course",
      materials: ["Pillows", "Tape", "String", "Cardboard", "Timer"],
      materialAlternatives: [
        { original: "Pillows", alternatives: ["Cushions", "Blankets", "Stuffed animals"], difficulty: 'easy' },
        { original: "String", alternatives: ["Rope", "Yarn", "Ribbon"], difficulty: 'easy' }
      ],
      steps: [
        "Set up pillow stepping stones across the floor",
        "Create a crawling tunnel with chairs and blankets",
        "Use tape to make a zigzag path to follow",
        "Add a string to limbo under or step over",
        "Time yourself completing the whole course",
        "Redesign it to make it more challenging"
      ],
      emotionalGoal: "This transforms boredom into physical activity and problem-solving, showing you can create fun anywhere.",
      image: "photo-1571019613454-1cb2f99b2d8b",
      ageRange: "5-10",
      difficulty: "medium",
      estimatedTime: "30-60 minutes",
      category: "physical",
      tags: ["obstacle course", "physical", "challenge", "indoor"]
    },
    {
      id: "bored-004",
      title: "Invention Workshop",
      description: "Become an inventor and create something new",
      materials: ["Cardboard", "Tape", "Scissors", "Recyclables", "Markers"],
      materialAlternatives: [
        { original: "Cardboard", alternatives: ["Plastic containers", "Boxes", "Paper"], difficulty: 'easy' },
        { original: "Recyclables", alternatives: ["Household items", "Craft supplies", "Natural materials"], difficulty: 'easy' }
      ],
      steps: [
        "Think of a problem you want to solve",
        "Sketch your invention idea on paper",
        "Gather materials to build your invention",
        "Build and test your creation",
        "Make improvements if it doesn't work perfectly",
        "Present your invention to family like a real inventor"
      ],
      emotionalGoal: "This channels boredom into innovative thinking and problem-solving, building confidence in your abilities.",
      image: "photo-1581091226825-a6a2a5aee158",
      ageRange: "8-10",
      difficulty: "medium",
      estimatedTime: "60-90 minutes",
      category: "creative",
      tags: ["invention", "problem-solving", "building", "creativity"]
    },
    {
      id: "bored-005",
      title: "Time Capsule Creation",
      description: "Create a capsule of this moment in time to open later",
      materials: ["Container", "Paper", "Small objects", "Photos", "Tape"],
      materialAlternatives: [
        { original: "Container", alternatives: ["Jar", "Box", "Bag"], difficulty: 'easy' },
        { original: "Photos", alternatives: ["Drawings", "Written descriptions", "Small mementos"], difficulty: 'easy' }
      ],
      steps: [
        "Find a container that seals well",
        "Write a letter to your future self",
        "Include photos or drawings of your current life",
        "Add small objects that are important to you now",
        "Write predictions about the future",
        "Seal it up and decide when to open it"
      ],
      emotionalGoal: "This helps you appreciate the present moment and creates anticipation for the future.",
      image: "photo-1472396961693-142e6e269027",
      ageRange: "8-10",
      difficulty: "easy",
      estimatedTime: "30-45 minutes",
      category: "creative",
      tags: ["time capsule", "future", "memory", "reflection"]
    },
    {
      id: "bored-006",
      title: "Backwards Day Challenge",
      description: "Try doing everything backwards for a fun twist",
      materials: ["Clock", "Mirror", "Paper", "Pencil"],
      materialAlternatives: [
        { original: "Clock", alternatives: ["Phone timer", "Watch", "Counting"], difficulty: 'easy' },
        { original: "Mirror", alternatives: ["Reflection in window", "Phone camera", "Spoon"], difficulty: 'easy' }
      ],
      steps: [
        "Start by walking backwards around your room",
        "Try writing your name backwards",
        "Eat a snack in reverse order (dessert first?)",
        "Put on clothes backwards or inside out",
        "Have a backwards conversation with someone",
        "See what other activities you can do in reverse"
      ],
      emotionalGoal: "This silly challenge shows that changing your perspective can make ordinary things fun again.",
      image: "photo-1517457373958-b7bdd4587205",
      ageRange: "5-10",
      difficulty: "easy",
      estimatedTime: "20-40 minutes",
      category: "creative",
      tags: ["backwards", "silly", "challenge", "perspective"]
    }
  ],
  happy: [
    {
      id: "happy-001",
      title: "Joy Jar Creation",
      description: "Capture your happiness in a beautiful jar to save for later",
      materials: ["Clear jar", "Colorful paper", "Markers", "Ribbon", "Stickers"],
      materialAlternatives: [
        { original: "Clear jar", alternatives: ["Any container", "Box", "Bag"], difficulty: 'easy' },
        { original: "Colorful paper", alternatives: ["Sticky notes", "Napkins", "Magazine pages"], difficulty: 'easy' }
      ],
      steps: [
        "Decorate your jar with ribbons and stickers",
        "Cut small pieces of colorful paper",
        "Write or draw what makes you happy on each piece",
        "Fold the papers and put them in your jar",
        "Shake the jar and listen to the happy sounds",
        "Keep adding to it whenever you feel good!"
      ],
      emotionalGoal: "This helps you remember and appreciate good feelings, and gives you something to look at when you need a happiness boost.",
      image: "photo-1472396961693-142e6e269027",
      ageRange: "5-10",
      difficulty: "easy",
      estimatedTime: "25-35 minutes",
      category: "creative",
      tags: ["joy", "happiness", "jar", "gratitude"]
    },
    {
      id: "happy-002",
      title: "Sunshine Smile Cards",
      description: "Make cards to share your happiness with others",
      materials: ["Cardstock", "Markers", "Stickers", "Glue", "Envelopes"],
      materialAlternatives: [
        { original: "Cardstock", alternatives: ["Regular paper", "Cardboard", "Construction paper"], difficulty: 'easy' },
        { original: "Envelopes", alternatives: ["Folded paper", "Bags", "Just hand deliver"], difficulty: 'easy' }
      ],
      steps: [
        "Fold cardstock in half to make cards",
        "Draw big sunny smiles on the front",
        "Write happy messages inside",
        "Decorate with bright stickers and colors",
        "Make one for everyone you love",
        "Deliver them to spread your joy around"
      ],
      emotionalGoal: "Sharing happiness with others multiplies your own joy and strengthens relationships.",
      image: "photo-1513475382585-d06e58bcb0e0",
      ageRange: "5-10",
      difficulty: "easy",
      estimatedTime: "30-45 minutes",
      category: "creative",
      tags: ["cards", "sharing", "kindness", "happiness"]
    },
    {
      id: "happy-003",
      title: "Gratitude Garden",
      description: "Plant seeds while thinking about things you're grateful for",
      materials: ["Seeds", "Small pots", "Soil", "Water", "Labels"],
      materialAlternatives: [
        { original: "Small pots", alternatives: ["Cups", "Containers", "Egg cartons"], difficulty: 'easy' },
        { original: "Seeds", alternatives: ["Beans", "Herbs", "Flowers"], difficulty: 'easy' }
      ],
      steps: [
        "Fill your pots with soil",
        "Think of something you're grateful for",
        "Plant a seed while saying your gratitude out loud",
        "Water gently and label your pot",
        "Do this for several different things you're thankful for",
        "Watch your gratitude garden grow over time"
      ],
      emotionalGoal: "This connects your happy feelings to growth and life, showing how gratitude can flourish.",
      image: "photo-1416879595882-3373a0480b5b",
      ageRange: "5-10",
      difficulty: "easy",
      estimatedTime: "20-30 minutes",
      category: "outdoor",
      tags: ["gratitude", "gardening", "growth", "nature"]
    },
    {
      id: "happy-004",
      title: "Happiness Dance Party",
      description: "Create the ultimate dance party celebration",
      materials: ["Music", "Colorful scarves", "Balloons", "Streamers"],
      materialAlternatives: [
        { original: "Colorful scarves", alternatives: ["Ribbons", "Towels", "Fabric pieces"], difficulty: 'easy' },
        { original: "Streamers", alternatives: ["Ribbons", "Paper strips", "Tissue paper"], difficulty: 'easy' }
      ],
      steps: [
        "Decorate your space with balloons and streamers",
        "Create a playlist of your favorite happy songs",
        "Dance with scarves flowing in the air",
        "Invite family or friends to join your party",
        "Take turns showing off your best dance moves",
        "End with a group hug and big smiles"
      ],
      emotionalGoal: "This amplifies your happiness through movement, music, and sharing joy with others.",
      image: "photo-1485827404703-89b55fcc595e",
      ageRange: "5-10",
      difficulty: "easy",
      estimatedTime: "30-60 minutes",
      category: "physical",
      tags: ["dance", "party", "celebration", "music"]
    },
    {
      id: "happy-005",
      title: "Rainbow Kindness Chain",
      description: "Create a colorful chain of kind acts you want to do",
      materials: ["Construction paper", "Scissors", "Glue", "Markers"],
      materialAlternatives: [
        { original: "Construction paper", alternatives: ["Regular paper", "Magazines", "Fabric"], difficulty: 'easy' },
        { original: "Glue", alternatives: ["Tape", "Staples", "Paper clips"], difficulty: 'easy' }
      ],
      steps: [
        "Cut paper into strips of different colors",
        "Write one kind act on each strip",
        "Make paper chains by looping and gluing strips",
        "Connect all your chains into one long rainbow",
        "Hang it up where you can see it every day",
        "Do one kind act from your chain each day"
      ],
      emotionalGoal: "This transforms happy feelings into planned actions that spread joy to others.",
      image: "photo-1558618666-fcd25c85cd64",
      ageRange: "5-10",
      difficulty: "easy",
      estimatedTime: "40-60 minutes",
      category: "creative",
      tags: ["kindness", "chain", "rainbow", "helping"]
    },
    {
      id: "happy-006",
      title: "Memory Scrapbook Page",
      description: "Create a beautiful page about this happy moment",
      materials: ["Scrapbook paper", "Photos", "Markers", "Stickers", "Glue"],
      materialAlternatives: [
        { original: "Scrapbook paper", alternatives: ["Regular paper", "Cardboard", "Poster board"], difficulty: 'easy' },
        { original: "Photos", alternatives: ["Drawings", "Printed images", "Magazine cutouts"], difficulty: 'easy' }
      ],
      steps: [
        "Choose your favorite photo from today",
        "Arrange it on your scrapbook page",
        "Write about what made this moment special",
        "Add colorful borders and decorations",
        "Include the date and who was there",
        "Add stickers and drawings that show your emotions"
      ],
      emotionalGoal: "This preserves your happy memories and helps you appreciate positive moments in your life.",
      image: "photo-1506905925346-21bda4d32df4",
      ageRange: "8-10",
      difficulty: "medium",
      estimatedTime: "45-60 minutes",
      category: "creative",
      tags: ["memory", "scrapbook", "happiness", "preservation"]
    }
  ],
  frustrated: [
    {
      id: "frustrated-001",
      title: "Anger Dragon Breathing",
      description: "Transform frustration into dragon power through special breathing",
      materials: ["Your body", "Pillow", "Space to move"],
      materialAlternatives: [
        { original: "Pillow", alternatives: ["Cushion", "Stuffed animal", "Blanket"], difficulty: 'easy' },
        { original: "Space to move", alternatives: ["Bedroom", "Living room", "Outside"], difficulty: 'easy' }
      ],
      steps: [
        "Stand up tall like a powerful dragon",
        "Take a deep breath in through your nose (4 counts)",
        "Hold it in your belly like building dragon fire (4 counts)",
        "Breathe out slowly through your mouth like dragon smoke (6 counts)",
        "Stomp your feet or punch a pillow while breathing",
        "Do this 5 times, feeling your dragon power calm down"
      ],
      emotionalGoal: "This teaches you to use your strong feelings as power and energy, while learning to calm down safely.",
      image: "photo-1501286353178-1ec881214838",
      ageRange: "5-10",
      difficulty: "easy",
      estimatedTime: "10-15 minutes",
      category: "mindful",
      tags: ["breathing", "anger", "dragon", "calming"]
    },
    {
      id: "frustrated-002",
      title: "Frustration Volcano",
      description: "Build a volcano that erupts with your feelings",
      materials: ["Plastic bottle", "Baking soda", "Vinegar", "Food coloring", "Funnel"],
      materialAlternatives: [
        { original: "Plastic bottle", alternatives: ["Cup", "Container", "Jar"], difficulty: 'easy' },
        { original: "Funnel", alternatives: ["Rolled paper", "Spoon", "Pour carefully"], difficulty: 'easy' }
      ],
      steps: [
        "Fill your bottle with baking soda",
        "Add red food coloring for lava",
        "Talk about what's frustrating you",
        "When you're ready, pour in vinegar",
        "Watch your frustration volcano erupt",
        "Clean up together and talk about how you feel now"
      ],
      emotionalGoal: "This gives you a safe way to release intense feelings while learning that emotions are temporary.",
      image: "photo-1518709268805-4e9042af2176",
      ageRange: "5-10",
      difficulty: "medium",
      estimatedTime: "20-30 minutes",
      category: "creative",
      tags: ["volcano", "eruption", "release", "science"]
    },
    {
      id: "frustrated-003",
      title: "Scream Jar",
      description: "Create a special jar to catch all your frustrated screams",
      materials: ["Glass jar", "Lid", "Markers", "Stickers"],
      materialAlternatives: [
        { original: "Glass jar", alternatives: ["Plastic container", "Box", "Bottle"], difficulty: 'easy' },
        { original: "Lid", alternatives: ["Tape", "Cloth", "Hand"], difficulty: 'easy' }
      ],
      steps: [
        "Decorate your jar with angry colors and designs",
        "When you feel frustrated, take your jar outside",
        "Scream as loud as you want into the jar",
        "Quickly put the lid on to trap the scream",
        "Shake the jar and then let the scream go",
        "Take deep breaths and notice how you feel"
      ],
      emotionalGoal: "This provides a healthy outlet for intense emotions while teaching that feelings can be contained and released.",
      image: "photo-1472396961693-142e6e269027",
      ageRange: "5-10",
      difficulty: "easy",
      estimatedTime: "15-25 minutes",
      category: "mindful",
      tags: ["scream", "release", "container", "outlet"]
    },
    {
      id: "frustrated-004",
      title: "Angry Art Attack",
      description: "Use aggressive art techniques to express frustration safely",
      materials: ["Paper", "Paint", "Brushes", "Sponges", "Plastic covering"],
      materialAlternatives: [
        { original: "Paint", alternatives: ["Markers", "Chalk", "Mud"], difficulty: 'easy' },
        { original: "Brushes", alternatives: ["Fingers", "Sticks", "Sponges"], difficulty: 'easy' }
      ],
      steps: [
        "Cover your workspace with plastic or newspaper",
        "Choose dark colors that match your frustration",
        "Paint with big, aggressive strokes",
        "Use sponges to slap paint on the paper",
        "Gradually add brighter colors as you calm down",
        "Talk about your artwork when you're finished"
      ],
      emotionalGoal: "This channels destructive impulses into creative expression, providing relief while creating something meaningful.",
      image: "photo-1465146344425-f00d5f5c8f07",
      ageRange: "5-10",
      difficulty: "medium",
      estimatedTime: "30-45 minutes",
      category: "creative",
      tags: ["art", "expression", "aggressive", "release"]
    },
    {
      id: "frustrated-005",
      title: "Problem-Solving Superhero",
      description: "Become a superhero who solves the problem causing frustration",
      materials: ["Cape or towel", "Mask", "Paper", "Markers"],
      materialAlternatives: [
        { original: "Cape", alternatives: ["Blanket", "Towel", "Shirt"], difficulty: 'easy' },
        { original: "Mask", alternatives: ["Sunglasses", "Hat", "Face paint"], difficulty: 'easy' }
      ],
      steps: [
        "Put on your superhero costume",
        "Identify the problem making you frustrated",
        "Draw the problem as a villain",
        "Think of superhero solutions to defeat it",
        "Act out solving the problem with your powers",
        "Celebrate your victory with a superhero pose"
      ],
      emotionalGoal: "This empowers you to see problems as challenges you can overcome rather than things that defeat you.",
      image: "photo-1571019613454-1cb2f99b2d8b",
      ageRange: "5-10",
      difficulty: "easy",
      estimatedTime: "25-40 minutes",
      category: "creative",
      tags: ["superhero", "problem-solving", "empowerment", "costume"]
    },
    {
      id: "frustrated-006",
      title: "Tough Feelings Workout",
      description: "Use physical exercise to work through frustration",
      materials: ["Space to move", "Timer", "Water bottle", "Towel"],
      materialAlternatives: [
        { original: "Timer", alternatives: ["Count to yourself", "Music", "Adult help"], difficulty: 'easy' },
        { original: "Water bottle", alternatives: ["Cup of water", "Juice", "Any drink"], difficulty: 'easy' }
      ],
      steps: [
        "Do 10 jumping jacks to start moving",
        "Run in place for 30 seconds",
        "Do wall push-ups (push against wall)",
        "March in place lifting knees high",
        "End with deep breathing and stretching",
        "Drink water and notice how your body feels"
      ],
      emotionalGoal: "This teaches you that physical activity can help process difficult emotions and improve your mood.",
      image: "photo-1571019613454-1cb2f99b2d8b",
      ageRange: "5-10",
      difficulty: "easy",
      estimatedTime: "15-20 minutes",
      category: "physical",
      tags: ["exercise", "physical", "workout", "movement"]
    }
  ]
};

export const getActivitiesByMood = (mood: string): ActivityPrompt[] => {
  return expandedActivityDatabase[mood] || [];
};

export const getActivityById = (id: string): ActivityPrompt | undefined => {
  for (const moodActivities of Object.values(expandedActivityDatabase)) {
    const activity = moodActivities.find(activity => activity.id === id);
    if (activity) return activity;
  }
  return undefined;
};

export const getActivitiesByAge = (ageRange: '5-7' | '8-10' | '5-10'): ActivityPrompt[] => {
  const allActivities = Object.values(expandedActivityDatabase).flat();
  return allActivities.filter(activity => 
    activity.ageRange === ageRange || activity.ageRange === '5-10'
  );
};

export const getActivitiesByDifficulty = (difficulty: 'easy' | 'medium' | 'hard'): ActivityPrompt[] => {
  const allActivities = Object.values(expandedActivityDatabase).flat();
  return allActivities.filter(activity => activity.difficulty === difficulty);
};

export const getActivitiesByCategory = (category: 'indoor' | 'outdoor' | 'creative' | 'physical' | 'mindful'): ActivityPrompt[] => {
  const allActivities = Object.values(expandedActivityDatabase).flat();
  return allActivities.filter(activity => activity.category === category);
};

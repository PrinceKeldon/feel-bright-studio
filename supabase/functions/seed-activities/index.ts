
import "https://deno.land/x/xhr@0.1.0/mod.ts";
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.53.0';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

// Create Supabase client with service role key for admin operations
const supabaseAdmin = createClient(
  Deno.env.get('SUPABASE_URL') ?? '',
  Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
);

// Comprehensive activity seeds data - expanded from the original activitySeeder.ts
const COMPREHENSIVE_ACTIVITY_SEEDS = [
  // ANXIOUS MOOD ACTIVITIES - Enhanced collection
  {
    title: "Worry Stone Creation",
    description: "Create a special worry stone that you can hold when feeling anxious",
    mood: "anxious",
    sub_mood: "i can't stop worrying",
    age_min: 5,
    age_max: 10,
    difficulty_level: 1,
    duration_minutes: 20,
    materials: ["smooth rock", "acrylic paint", "paintbrush", "clear varnish"],
    steps: [
      "Find a smooth, palm-sized rock that feels good in your hand",
      "Paint calming colors or patterns on your rock",
      "While painting, think about giving your worries to the stone",
      "Let it dry completely, then apply clear varnish",
      "Hold your worry stone whenever you feel anxious"
    ],
    categories: ["creative", "mindful"],
    tags: ["anxiety", "worry-specific", "craft", "calming", "mindful", "comfort"],
    indoor: true,
    outdoor: false,
    emotional_goal: "Creating a tangible comfort object helps externalize worries and provides a grounding tool for anxiety management.",
    material_alternatives: [
      { original: "smooth rock", alternatives: ["small pillow", "stress ball", "wooden block"], difficulty: "easy" },
      { original: "acrylic paint", alternatives: ["markers", "colored pencils", "stickers"], difficulty: "easy" }
    ],
    supportive_messages: {
      encouragement: "Your worry stone will be your special helper whenever big feelings come up!",
      validation: "It's completely normal to feel worried sometimes. Making something with your hands can really help."
    }
  },
  {
    title: "Worry Stone Garden",
    description: "Create a peaceful garden of painted worry stones with different feelings",
    mood: "anxious",
    sub_mood: "overwhelmed",
    age_min: 6,
    age_max: 10,
    difficulty_level: 2,
    duration_minutes: 35,
    materials: ["multiple smooth stones", "acrylic paints", "brushes", "small box or tray", "sand or rice", "small plants or fake flowers"],
    steps: [
      "Collect 5-7 smooth stones of different sizes",
      "Paint each stone with colors that represent different feelings",
      "Paint simple faces or patterns on each stone",
      "Fill a small box with sand or rice as your garden base",
      "Arrange your worry stones in the garden",
      "Add small plants or flowers around the stones",
      "Use your garden when you need to sort through big feelings"
    ],
    categories: ["creative", "mindful"],
    tags: ["anxiety", "overwhelmed", "creative", "nature", "mindful", "organization"],
    indoor: true,
    outdoor: false,
    emotional_goal: "Creating a collection of comfort objects helps children organize and externalize different emotions.",
    material_alternatives: [
      { original: "small plants", alternatives: ["paper flowers", "twigs", "leaves"], difficulty: "easy" },
      { original: "sand", alternatives: ["rice", "beans", "cotton balls"], difficulty: "easy" }
    ],
    supportive_messages: {
      encouragement: "Your worry stone garden is like having a whole team of helpers for your feelings!",
      validation: "Having lots of different feelings is normal - your garden helps you understand them all."
    }
  },
  {
    title: "Anxiety Release Dance",
    description: "Use movement to shake off anxious energy and feel more grounded",
    mood: "anxious",
    sub_mood: "nervous",
    age_min: 5,
    age_max: 10,
    difficulty_level: 1,
    duration_minutes: 15,
    materials: ["upbeat music", "space to move"],
    steps: [
      "Put on music that makes you feel strong and happy",
      "Start by shaking your hands really fast for 10 seconds",
      "Shake your whole body like you're shaking off invisible worry bugs",
      "Do big arm circles and jump up and down",
      "End with slow, deep breathing and gentle swaying",
      "Notice how your body feels different now"
    ],
    categories: ["physical", "mindful"],
    tags: ["anxiety", "movement", "release", "energy", "physical", "grounding"],
    indoor: true,
    outdoor: true,
    emotional_goal: "Physical movement helps discharge nervous energy and activates the body's natural relaxation response.",
    material_alternatives: [
      { original: "upbeat music", alternatives: ["clapping rhythm", "humming", "nature sounds"], difficulty: "easy" }
    ],
    supportive_messages: {
      encouragement: "Your body is so smart! Moving helps your feelings flow through you instead of getting stuck.",
      validation: "When we feel anxious, our bodies have extra energy - it's perfectly okay to move it out!"
    }
  },
  {
    title: "Calm Down Jar Magic",
    description: "Create a mesmerizing sensory bottle to help focus your mind when anxious",
    mood: "anxious",
    sub_mood: "worried",
    age_min: 6,
    age_max: 10,
    difficulty_level: 2,
    duration_minutes: 25,
    materials: ["clear jar", "warm water", "clear glue", "glitter", "food coloring", "small beads"],
    steps: [
      "Fill jar 1/3 with warm water",
      "Add 2 tablespoons of clear glue and mix",
      "Add 2-3 drops of your favorite calming color",
      "Pour in glitter and small beads",
      "Fill the rest with warm water, leaving small space at top",
      "Seal tightly and test - shake and watch the magic settle",
      "Use by shaking and focusing on the settling glitter when feeling nervous"
    ],
    categories: ["creative", "mindful"],
    tags: ["anxiety", "nervous", "sensory", "focus", "mindful", "craft"],
    indoor: true,
    outdoor: false,
    emotional_goal: "Visual focus activities help interrupt anxiety spirals and provide meditative grounding through sensory engagement.",
    material_alternatives: [
      { original: "clear jar", alternatives: ["plastic bottle", "mason jar", "water bottle"], difficulty: "easy" },
      { original: "glitter", alternatives: ["rice", "small pasta", "confetti"], difficulty: "easy" }
    ],
    supportive_messages: {
      encouragement: "Watching your calm-down jar is like watching your worried feelings settle down too!",
      validation: "Everyone needs special tools to help when feelings get big. Your jar is yours!"
    }
  },
  {
    title: "Breathing Buddy Creation",
    description: "Make a special stuffed friend that helps you practice calm breathing",
    mood: "anxious",
    sub_mood: "about school",
    age_min: 5,
    age_max: 10,
    difficulty_level: 2,
    duration_minutes: 30,
    materials: ["small stuffed animal", "fabric markers", "ribbon", "rice or beans", "small funnel"],
    steps: [
      "Choose a small stuffed animal to be your breathing buddy",
      "Use fabric markers to draw a calm, smiling face",
      "Carefully make a small opening and add rice or beans to make it heavier",
      "Tie a ribbon around its neck with a tag that says 'Breathe with me'",
      "Practice placing your buddy on your belly and breathing so it rises and falls",
      "Take your buddy to school or anywhere you might feel nervous"
    ],
    categories: ["creative", "mindful"],
    tags: ["anxiety", "about school", "breathing", "comfort", "craft", "companion"],
    indoor: true,
    outdoor: false,
    emotional_goal: "Creating a tangible breathing companion helps children practice anxiety management techniques.",
    material_alternatives: [
      { original: "stuffed animal", alternatives: ["small pillow", "sock puppet", "fabric square"], difficulty: "easy" },
      { original: "rice", alternatives: ["beans", "cotton", "small stones"], difficulty: "easy" }
    ],
    supportive_messages: {
      encouragement: "Your breathing buddy will always be there to remind you how to feel calm and safe!",
      validation: "It's normal to feel nervous about school. Having a special helper shows you're taking good care of yourself."
    }
  },

  // SAD MOOD ACTIVITIES - Enhanced collection
  {
    title: "Memory Garden Collage",
    description: "Create a beautiful collage celebrating happy memories and people you love",
    mood: "sad",
    sub_mood: "missing someone",
    age_min: 5,
    age_max: 10,
    difficulty_level: 2,
    duration_minutes: 30,
    materials: ["poster board", "magazines", "photos", "glue stick", "markers", "stickers"],
    steps: [
      "Think about your favorite memories with people you love",
      "Look through magazines and photos for pictures that remind you of these memories",
      "Cut out images of things you love - flowers, animals, happy scenes",
      "Arrange everything on your poster board like a garden",
      "Glue everything down and add drawings of your own",
      "Decorate with stickers and write one happy memory",
      "Put your memory garden somewhere you can see it when sad"
    ],
    categories: ["creative", "mindful"],
    tags: ["sad", "missing someone", "memory", "love", "creative", "art"],
    indoor: true,
    outdoor: false,
    emotional_goal: "Creating visual representations of positive memories helps counteract sadness and reinforces emotional connections.",
    material_alternatives: [
      { original: "magazines", alternatives: ["printed pictures", "drawings", "nature items"], difficulty: "easy" },
      { original: "poster board", alternatives: ["cardboard", "large paper", "notebook"], difficulty: "easy" }
    ],
    supportive_messages: {
      encouragement: "Your memory garden shows all the love in your life - it's always there even when you feel sad!",
      validation: "Missing people we love shows how much they mean to us. Sadness is love with nowhere to go right now."
    }
  },
  {
    title: "Kindness Rock Painting",
    description: "Paint rocks with kind messages to leave for others to find and brighten their day",
    mood: "sad",
    sub_mood: "lonely",
    age_min: 5,
    age_max: 10,
    difficulty_level: 1,
    duration_minutes: 25,
    materials: ["smooth rocks", "paint pens", "acrylic paint", "paintbrushes", "clear sealer"],
    steps: [
      "Collect or choose 3-5 smooth rocks",
      "Think about messages that would make someone smile: 'You matter', 'You're loved', 'Have a great day'",
      "Paint beautiful backgrounds on your rocks with bright colors",
      "Once dry, write or paint your kind messages",
      "Seal with clear coat if going outside",
      "Place your rocks in public places for others to find - parks, library, store entrances",
      "Imagine the smiles you'll create!"
    ],
    categories: ["creative", "outdoor"],
    tags: ["sad", "lonely", "kindness", "connection", "creative", "community"],
    indoor: true,
    outdoor: true,
    emotional_goal: "Acts of kindness create connection and purpose, helping to counteract feelings of loneliness and sadness.",
    material_alternatives: [
      { original: "paint pens", alternatives: ["regular markers", "chalk", "crayons"], difficulty: "easy" },
      { original: "clear sealer", alternatives: ["clear nail polish", "tape", "lamination"], difficulty: "medium" }
    ],
    supportive_messages: {
      encouragement: "Your kindness rocks will make strangers smile and feel less alone - you're spreading sunshine!",
      validation: "When we feel lonely, helping others feel less alone helps us too. Your heart is so caring."
    }
  },
  {
    title: "Comfort Corner Creation",
    description: "Design a special cozy space just for you when you're feeling sad",
    mood: "sad",
    sub_mood: "disappointed",
    age_min: 6,
    age_max: 10,
    difficulty_level: 2,
    duration_minutes: 40,
    materials: ["blankets", "pillows", "string lights", "favorite stuffed animals", "books", "soft music"],
    steps: [
      "Find a quiet corner of your room or a closet",
      "Arrange blankets and pillows to make it super cozy",
      "Add string lights or a small lamp for gentle lighting",
      "Place your favorite stuffed animals and comfort items nearby",
      "Add some books or journals you love",
      "Play soft, calming music",
      "Use this space whenever you need to feel safe and comforted"
    ],
    categories: ["creative", "mindful"],
    tags: ["sad", "disappointed", "comfort", "safe space", "self-care", "cozy"],
    indoor: true,
    outdoor: false,
    emotional_goal: "Creating a dedicated comfort space gives children agency over their environment and emotional regulation.",
    material_alternatives: [
      { original: "string lights", alternatives: ["flashlight", "candles (LED)", "glow sticks"], difficulty: "easy" },
      { original: "blankets", alternatives: ["towels", "sheets", "clothing"], difficulty: "easy" }
    ],
    supportive_messages: {
      encouragement: "Your comfort corner is your special healing space - you deserve to feel safe and cozy!",
      validation: "Everyone needs a safe space to feel their feelings. You're being so smart about taking care of yourself."
    }
  },
  {
    title: "Gratitude Rainbow",
    description: "Create a colorful rainbow listing all the things you're grateful for",
    mood: "sad",
    sub_mood: "feeling left out",
    age_min: 5,
    age_max: 10,
    difficulty_level: 1,
    duration_minutes: 20,
    materials: ["large paper", "crayons or markers", "pencil"],
    steps: [
      "Draw a big rainbow with 7 colored stripes on your paper",
      "In each stripe, write things you're grateful for that match the color",
      "Red: Things you love (family, pets, favorite food)",
      "Orange: Fun activities you enjoy",
      "Yellow: Things that make you happy",
      "Green: Nature things you appreciate",
      "Blue: Peaceful things in your life",
      "Indigo: People who care about you",
      "Violet: Dreams and hopes you have",
      "Add drawings and decorations around your rainbow"
    ],
    categories: ["creative", "mindful"],
    tags: ["sad", "feeling left out", "gratitude", "positive thinking", "art", "reflection"],
    indoor: true,
    outdoor: false,
    emotional_goal: "Focusing on gratitude helps shift perspective from what's missing to what's present and valuable.",
    material_alternatives: [
      { original: "large paper", alternatives: ["cardboard", "sidewalk chalk", "notebook"], difficulty: "easy" },
      { original: "crayons", alternatives: ["colored pencils", "markers", "paint"], difficulty: "easy" }
    ],
    supportive_messages: {
      encouragement: "Look at all the wonderful things in your life! Your rainbow shows how much goodness surrounds you.",
      validation: "It's hard when we feel left out, but remembering what we have helps us feel more connected to the world."
    }
  },

  // HAPPY MOOD ACTIVITIES - Enhanced collection  
  {
    title: "Happiness Time Capsule",
    description: "Create a special box filled with items that capture your happy moment",
    mood: "happy",
    sub_mood: "excited",
    age_min: 6,
    age_max: 10,
    difficulty_level: 2,
    duration_minutes: 35,
    materials: ["shoebox", "decorating supplies", "paper", "pens", "small mementos", "photos"],
    steps: [
      "Decorate your shoebox to look magical and special",
      "Write a letter to your future self about how happy you feel right now",
      "Include a photo of yourself smiling today",
      "Add small items that make you happy - ticket stubs, drawings, favorite quotes",
      "Write down your current favorite song, food, and activity",
      "Include a list of things you're grateful for today",
      "Seal your time capsule and decide when to open it (in 6 months or 1 year)"
    ],
    categories: ["creative", "mindful"],
    tags: ["happy", "excited", "memory", "gratitude", "creative", "reflection"],
    indoor: true,
    outdoor: false,
    emotional_goal: "Preserving positive moments creates lasting joy and provides a resource for future difficult times.",
    material_alternatives: [
      { original: "shoebox", alternatives: ["mason jar", "envelope", "notebook"], difficulty: "easy" },
      { original: "photos", alternatives: ["drawings of yourself", "self-descriptions", "mirror tracings"], difficulty: "easy" }
    ],
    supportive_messages: {
      encouragement: "Your happiness time capsule will be like finding treasure when you open it later!",
      validation: "Happy feelings are precious and worth celebrating and remembering!"
    }
  },
  {
    title: "Joy Dance Party",
    description: "Create and perform your own celebration dance to share your happiness",
    mood: "happy",
    sub_mood: "proud",
    age_min: 5,
    age_max: 10,
    difficulty_level: 1,
    duration_minutes: 20,
    materials: ["upbeat music", "space to dance", "colorful scarves or ribbons", "mirror"],
    steps: [
      "Choose your favorite happy songs",
      "Look in the mirror and smile at yourself",
      "Start with simple moves - clap, stomp, wave your arms",
      "Add jumps, spins, and silly moves that feel good",
      "Use scarves or ribbons to make your moves more magical",
      "Create a special 'victory dance' for when you accomplish something",
      "Perform your dance for family or friends who love you"
    ],
    categories: ["physical", "creative"],
    tags: ["happy", "proud", "celebration", "movement", "self-expression", "confidence"],
    indoor: true,
    outdoor: true,
    emotional_goal: "Physical expression of joy reinforces positive emotions and builds confidence through celebration.",
    material_alternatives: [
      { original: "scarves", alternatives: ["towels", "sheets", "streamers"], difficulty: "easy" },
      { original: "music", alternatives: ["singing", "clapping rhythm", "humming"], difficulty: "easy" }
    ],
    supportive_messages: {
      encouragement: "Your joy dance is uniquely yours - let your happiness shine through every move!",
      validation: "You deserve to celebrate yourself! Dancing shows the world how wonderful you feel inside."
    }
  },
  {
    title: "Sunshine Art Project",
    description: "Create a bright, cheerful artwork that captures your happy energy",
    mood: "happy",
    sub_mood: "grateful",
    age_min: 5,
    age_max: 10,
    difficulty_level: 2,
    duration_minutes: 30,
    materials: ["yellow and orange paint", "large paper", "paintbrushes", "sponges", "glitter", "markers"],
    steps: [
      "Paint a big, bright sun in the center of your paper",
      "Use sponges to create textured rays spreading from the sun",
      "Around the sun, paint or draw things that make you happy",
      "Add glitter to make your sun sparkle",
      "Write words of gratitude in the sun's rays",
      "Use warm colors throughout - yellows, oranges, reds",
      "Display your sunshine art where you can see it every day"
    ],
    categories: ["creative", "mindful"],
    tags: ["happy", "grateful", "art", "sunshine", "positive", "creative expression"],
    indoor: true,
    outdoor: false,
    emotional_goal: "Creating bright, positive artwork helps sustain and amplify feelings of happiness and gratitude.",
    material_alternatives: [
      { original: "paint", alternatives: ["crayons", "colored pencils", "chalk"], difficulty: "easy" },
      { original: "glitter", alternatives: ["yellow sand", "crushed cereal", "small pasta"], difficulty: "easy" }
    ],
    supportive_messages: {
      encouragement: "Your sunshine art radiates the same warmth and brightness as your happy heart!",
      validation: "Happy feelings deserve to be celebrated and shared - your art spreads joy to everyone who sees it!"
    }
  },

  // FRUSTRATED MOOD ACTIVITIES - Enhanced collection
  {
    title: "Frustration Breakthrough Board",
    description: "Create a problem-solving board to work through what's frustrating you",
    mood: "frustrated",
    sub_mood: "stuck",
    age_min: 7,
    age_max: 10,
    difficulty_level: 2,
    duration_minutes: 25,
    materials: ["large paper", "colored markers", "sticky notes", "ruler"],
    steps: [
      "Draw a big circle in the center and write what's frustrating you",
      "Around it, draw 4 smaller circles labeled: 'What I tried', 'What I could try', 'Who can help', 'What I learned'",
      "Fill in 'What I tried' with everything you've attempted",
      "Brainstorm new ideas for 'What I could try' - even silly ones!",
      "Write down people who might help in 'Who can help'",
      "Think about what this frustration is teaching you",
      "Connect ideas with arrows and see new possibilities emerge"
    ],
    categories: ["creative", "mindful"],
    tags: ["frustrated", "stuck", "problem-solving", "creative", "perspective", "planning"],
    indoor: true,
    outdoor: false,
    emotional_goal: "Visual problem-solving externalizes frustration and reveals new pathways forward, reducing feelings of being stuck.",
    material_alternatives: [
      { original: "sticky notes", alternatives: ["small paper pieces", "different colored pens", "cut-out shapes"], difficulty: "easy" },
      { original: "large paper", alternatives: ["whiteboard", "chalkboard", "multiple small papers"], difficulty: "easy" }
    ],
    supportive_messages: {
      encouragement: "Your brain is so good at solving problems! Sometimes we just need to see them in a new way.",
      validation: "Feeling stuck is frustrating, but it usually means you're about to learn something new!"
    }
  },
  {
    title: "Anger Volcano Release",
    description: "Create a safe volcano model to release angry feelings in a controlled way",
    mood: "frustrated",
    sub_mood: "things not going my way",
    age_min: 6,
    age_max: 10,
    difficulty_level: 2,
    duration_minutes: 30,
    materials: ["small plastic bottle", "baking soda", "vinegar", "red food coloring", "dish soap", "clay or play dough"],
    steps: [
      "Use clay to build a volcano shape around your bottle",
      "Decorate your volcano to look realistic",
      "When you feel really frustrated, it's time for an eruption!",
      "Add 2 tablespoons baking soda to the bottle",
      "Add a few drops of red food coloring and dish soap",
      "When ready to release your frustration, pour in vinegar",
      "Watch your anger 'erupt' safely and then settle down"
    ],
    categories: ["creative", "physical"],
    tags: ["frustrated", "things not going my way", "release", "science", "anger management", "control"],
    indoor: false,
    outdoor: true,
    emotional_goal: "Controlled physical release helps children process intense emotions in a safe, structured way.",
    material_alternatives: [
      { original: "clay", alternatives: ["sand", "dirt", "cardboard"], difficulty: "easy" },
      { original: "vinegar", alternatives: ["lemon juice", "citric acid solution"], difficulty: "medium" }
    ],
    supportive_messages: {
      encouragement: "Just like your volcano, big feelings can erupt and then calm down - you're learning to handle them safely!",
      validation: "It's so frustrating when things don't go our way. Your volcano helps you let those feelings out in a healthy way."
    }
  },
  {
    title: "Maze Challenge Creator",
    description: "Design and solve your own maze to work through feeling stuck",
    mood: "frustrated",
    sub_mood: "i can't do something",
    age_min: 7,
    age_max: 10,
    difficulty_level: 3,
    duration_minutes: 35,
    materials: ["graph paper", "pencils", "erasers", "colored pencils", "ruler"],
    steps: [
      "Start by drawing the outline of your maze on graph paper",
      "Create a start point and an end goal",
      "Draw walls and pathways, making some dead ends",
      "Test your maze by tracing different paths",
      "If you get stuck, erase and try a new path",
      "Color the correct path when you solve it",
      "Challenge family or friends to solve your maze",
      "Remember: getting stuck in a maze is part of the fun!"
    ],
    categories: ["creative", "mindful"],
    tags: ["frustrated", "i can't do something", "problem-solving", "persistence", "challenge", "creativity"],
    indoor: true,
    outdoor: false,
    emotional_goal: "Creating and solving mazes teaches persistence and shows that being stuck is temporary with the right approach.",
    material_alternatives: [
      { original: "graph paper", alternatives: ["regular paper", "sidewalk chalk", "cardboard"], difficulty: "easy" },
      { original: "ruler", alternatives: ["straight edge", "book edge", "freehand"], difficulty: "easy" }
    ],
    supportive_messages: {
      encouragement: "You're like a maze master! Every time you solve a puzzle, you're training your brain to find solutions.",
      validation: "Not being able to do something right away is totally normal. Mazes teach us that there's always another path to try."
    }
  },

  // BORED MOOD ACTIVITIES - Enhanced collection
  {
    title: "Mystery Adventure Creator",
    description: "Design and complete your own mystery adventure game in your space",
    mood: "bored",
    sub_mood: "need something new",
    age_min: 6,
    age_max: 10,
    difficulty_level: 3,
    duration_minutes: 40,
    materials: ["index cards", "markers", "small objects", "timer", "notebook"],
    steps: [
      "Create a mystery story: something is missing or a puzzle needs solving",
      "Write clues on index cards that lead from one location to another",
      "Hide objects or clues around your house or yard",
      "Set up challenges at each location - riddles, physical tasks, or puzzles",
      "Create a final treasure or solution to find",
      "Test your adventure by following your own clues",
      "Invite family to try your mystery adventure!"
    ],
    categories: ["creative", "physical"],
    tags: ["bored", "novelty", "adventure", "creative", "problem-solving", "discovery"],
    indoor: true,
    outdoor: true,
    emotional_goal: "Creating novel experiences stimulates engagement and provides accomplishment through creative problem-solving.",
    material_alternatives: [
      { original: "index cards", alternatives: ["paper strips", "napkins", "sticky notes"], difficulty: "easy" },
      { original: "small objects", alternatives: ["drawings", "written messages", "household items"], difficulty: "easy" }
    ],
    supportive_messages: {
      encouragement: "You're like a game designer creating something totally unique and fun!",
      validation: "Feeling bored means your creative brain is ready for something new and exciting!"
    }
  },
  {
    title: "Nature Scavenger Hunt",
    description: "Create an outdoor adventure hunt to discover amazing things in nature",
    mood: "bored",
    sub_mood: "restless",
    age_min: 5,
    age_max: 10,
    difficulty_level: 2,
    duration_minutes: 45,
    materials: ["paper", "pencil", "basket or bag", "magnifying glass", "camera or phone"],
    steps: [
      "Make a list of things to find: smooth rock, feather, interesting leaf, flower petal, etc.",
      "Add challenges: find something red, something tiny, something that smells good",
      "Go outside and start your hunt!",
      "Take photos of things you can't take (like spider webs or bird nests)",
      "Collect items you're allowed to take",
      "Create a nature display with your treasures",
      "Make up stories about what you found"
    ],
    categories: ["outdoor", "physical"],
    tags: ["bored", "restless", "nature", "exploration", "adventure", "discovery"],
    indoor: false,
    outdoor: true,
    emotional_goal: "Outdoor exploration and nature connection helps channel restless energy into discovery and wonder.",
    material_alternatives: [
      { original: "magnifying glass", alternatives: ["clear plastic bottle", "phone camera zoom", "just your eyes"], difficulty: "easy" },
      { original: "camera", alternatives: ["drawings", "written descriptions", "memory"], difficulty: "easy" }
    ],
    supportive_messages: {
      encouragement: "You're like a nature detective discovering amazing secrets hiding all around us!",
      validation: "Feeling restless means your body wants to explore and discover - nature is the perfect place for adventures!"
    }
  },
  {
    title: "Rainbow Art Challenge",
    description: "Find or create something for every color of the rainbow in unique ways",
    mood: "bored",
    sub_mood: "nothing to do",
    age_min: 5,
    age_max: 10,
    difficulty_level: 2,
    duration_minutes: 35,
    materials: ["paper", "art supplies", "camera", "collection containers"],
    steps: [
      "Write down the rainbow colors: red, orange, yellow, green, blue, indigo, violet",
      "Find creative ways to represent each color: paint it, find it in nature, make it with food",
      "Red: Draw something, find a red leaf, or use ketchup as paint",
      "Orange: Use orange peels, carrot pieces, or sunset colors",
      "Yellow: Flower petals, bananas, or sunny drawings",
      "Continue through all colors with creative representations",
      "Arrange your rainbow collection artistically",
      "Take photos of your colorful creativity"
    ],
    categories: ["creative", "outdoor"],
    tags: ["bored", "nothing to do", "creative", "color", "art", "exploration"],
    indoor: true,
    outdoor: true,
    emotional_goal: "Color-focused creativity challenges stimulate visual thinking and encourage resourceful problem-solving.",
    material_alternatives: [
      { original: "art supplies", alternatives: ["natural materials", "food items", "household objects"], difficulty: "easy" },
      { original: "camera", alternatives: ["drawings", "memory", "written descriptions"], difficulty: "easy" }
    ],
    supportive_messages: {
      encouragement: "Your rainbow challenge shows how creative and resourceful you are! Look at all the beautiful colors you found!",
      validation: "When there's 'nothing to do,' your imagination can turn the whole world into an art project!"
    }
  },

  // ANGRY MOOD ACTIVITIES - Enhanced collection
  {
    title: "Anger Dragon Breathing",
    description: "Use powerful dragon breathing to transform anger into calm strength",
    mood: "angry",
    sub_mood: "mad",
    age_min: 5,
    age_max: 10,
    difficulty_level: 1,
    duration_minutes: 10,
    materials: ["comfortable sitting space", "optional: red scarf or fabric"],
    steps: [
      "Sit tall like a powerful, wise dragon on their mountain",
      "Place hands on your belly and imagine a fire inside",
      "Take a deep breath in for 4 counts, feeling your belly fill with air",
      "Hold for 2 counts, like a dragon gathering power",
      "Breathe out slowly for 6 counts through slightly pursed lips, like releasing dragon smoke",
      "Imagine your anger transforming into calm dragon wisdom with each breath",
      "Repeat 5-8 times until you feel your inner dragon is peaceful"
    ],
    categories: ["mindful", "physical"],
    tags: ["angry", "mad", "breathing", "calm", "mindful", "self-regulation"],
    indoor: true,
    outdoor: true,
    emotional_goal: "Controlled breathing activates the parasympathetic nervous system, helping regulate intense anger through focused technique.",
    material_alternatives: [
      { original: "red scarf", alternatives: ["blanket", "towel", "imaginary dragon wings"], difficulty: "easy" }
    ],
    supportive_messages: {
      encouragement: "You have the power of a wise dragon inside you - strong but in control!",
      validation: "Angry feelings are normal and powerful. Learning to breathe through them shows real strength."
    }
  },
  {
    title: "Anger Release Art",
    description: "Create powerful artwork to express and release angry feelings safely",
    mood: "angry",
    sub_mood: "when things are unfair",
    age_min: 6,
    age_max: 10,
    difficulty_level: 2,
    duration_minutes: 25,
    materials: ["large paper", "red and black paint", "thick brushes", "sponges", "old newspaper"],
    steps: [
      "Lay down newspaper to protect your workspace",
      "Choose red and black paints for your angry feelings",
      "Start painting with big, bold strokes - let your anger flow onto the paper",
      "Use sponges to dab and smear if that feels good",
      "Paint until you feel some of the anger leaving your body",
      "If you want, add other colors as your feelings change",
      "When done, look at your powerful artwork and notice how you feel now"
    ],
    categories: ["creative", "physical"],
    tags: ["angry", "when things are unfair", "expression", "release", "art therapy", "emotions"],
    indoor: true,
    outdoor: false,
    emotional_goal: "Artistic expression provides a safe outlet for intense emotions and helps transform anger into creative energy.",
    material_alternatives: [
      { original: "paint", alternatives: ["crayons", "chalk", "finger paints"], difficulty: "easy" },
      { original: "thick brushes", alternatives: ["fingers", "sponges", "cotton swabs"], difficulty: "easy" }
    ],
    supportive_messages: {
      encouragement: "Your anger art shows how powerful your feelings are! You found a safe way to let them out.",
      validation: "It's so frustrating when things aren't fair. Your art helps you express those big feelings in a healthy way."
    }
  },
  {
    title: "Mad Energy Obstacle Course",
    description: "Create a physical obstacle course to burn off angry energy in a fun way",
    mood: "angry",
    sub_mood: "frustrated",
    age_min: 5,
    age_max: 10,
    difficulty_level: 2,
    duration_minutes: 20,
    materials: ["pillows", "chairs", "rope or string", "balls", "timer"],
    steps: [
      "Set up stations around your space using furniture and pillows",
      "Station 1: Army crawl under a table or chairs",
      "Station 2: Jump over pillows like they're lava",
      "Station 3: Throw balls at a target (like a laundry basket)",
      "Station 4: Do jumping jacks or run in place for 30 seconds",
      "Station 5: Balance walk on a rope or imaginary line",
      "Complete your course 3 times, timing yourself each round",
      "Notice how your body and feelings change after moving"
    ],
    categories: ["physical", "creative"],
    tags: ["angry", "frustrated", "physical", "energy release", "movement", "fun"],
    indoor: true,
    outdoor: true,
    emotional_goal: "Intensive physical activity helps metabolize stress hormones and redirect anger into positive energy.",
    material_alternatives: [
      { original: "rope", alternatives: ["tape line", "imaginary line", "chalk line"], difficulty: "easy" },
      { original: "balls", alternatives: ["rolled socks", "pillows", "bean bags"], difficulty: "easy" }
    ],
    supportive_messages: {
      encouragement: "Wow! You turned your angry energy into athlete energy! Your body knows how to help your feelings.",
      validation: "Being angry gives us lots of energy - using it for movement is such a smart and healthy choice!"
    }
  },

  // SCARED MOOD ACTIVITIES - Enhanced collection
  {
    title: "Bravery Badge Collection",
    description: "Create special badges to celebrate every brave thing you do, no matter how small",
    mood: "scared",
    sub_mood: "afraid",
    age_min: 5,
    age_max: 10,
    difficulty_level: 2,
    duration_minutes: 30,
    materials: ["cardstock circles", "markers", "stickers", "safety pins", "ribbon"],
    steps: [
      "Cut out circles from cardstock for your badges",
      "Create your first badge: 'I Tried Something New Today'",
      "Decorate it with brave colors and symbols that make you feel strong",
      "Make more badges: 'I Asked for Help', 'I Kept Going', 'I Was Kind'",
      "Add a safety pin or ribbon to wear your badges",
      "Every time you do something brave (even tiny things), give yourself a badge",
      "Show your collection to people who love you"
    ],
    categories: ["creative", "mindful"],
    tags: ["scared", "afraid", "courage", "confidence", "creative", "achievement"],
    indoor: true,
    outdoor: false,
    emotional_goal: "Recognizing and celebrating small acts of courage builds confidence and reframes fear as an opportunity for bravery.",
    material_alternatives: [
      { original: "safety pins", alternatives: ["tape", "magnets", "string"], difficulty: "easy" },
      { original: "cardstock", alternatives: ["paper", "cardboard", "fabric"], difficulty: "easy" }
    ],
    supportive_messages: {
      encouragement: "Every single brave thing you do matters! You're building your courage muscles every day.",
      validation: "Being scared doesn't mean you're not brave - being brave means doing things even when you feel scared!"
    }
  },
  {
    title: "Superhero Cape Creation",
    description: "Design and create your own superhero cape to feel brave and powerful",
    mood: "scared",
    sub_mood: "frightened",
    age_min: 5,
    age_max: 10,
    difficulty_level: 2,
    duration_minutes: 35,
    materials: ["large piece of fabric or old sheet", "fabric markers", "scissors", "ribbon", "glue", "decorative items"],
    steps: [
      "Cut your fabric into a cape shape (rectangle with rounded bottom)",
      "Design your superhero symbol - what represents your special power?",
      "Use fabric markers to draw your symbol in the center",
      "Add your superhero name around the symbol",
      "Decorate with colors and patterns that make you feel strong",
      "Attach ribbons at the top corners to tie around your neck",
      "Wear your cape whenever you need to feel brave and powerful"
    ],
    categories: ["creative", "physical"],
    tags: ["scared", "frightened", "superhero", "courage", "creativity", "empowerment"],
    indoor: true,
    outdoor: false,
    emotional_goal: "Creating and wearing empowering accessories helps children embody courage and strength when facing fears.",
    material_alternatives: [
      { original: "fabric", alternatives: ["large paper", "garbage bag", "towel"], difficulty: "easy" },
      { original: "fabric markers", alternatives: ["regular markers", "paint", "stickers"], difficulty: "easy" }
    ],
    supportive_messages: {
      encouragement: "Your superhero cape reminds everyone (including you!) of how brave and strong you really are!",
      validation: "Even superheroes feel scared sometimes. What makes them super is that they're brave anyway, just like you!"
    }
  },
  {
    title: "Fear-Busting Flashlight Adventure",
    description: "Use a flashlight to explore dark spaces and turn scary into interesting",
    mood: "scared",
    sub_mood: "dark",
    age_min: 6,
    age_max: 10,
    difficulty_level: 1,
    duration_minutes: 15,
    materials: ["flashlight", "notebook", "pencil", "adult supervision"],
    steps: [
      "Get a flashlight and make sure it has good batteries",
      "With an adult nearby, choose a slightly dark space (closet, under stairs, basement)",
      "Use your flashlight to explore like a scientist or detective",
      "Look for interesting shadows, shapes, and textures",
      "Draw or write about the cool things you discover",
      "Make shadow puppets on the walls with your hands",
      "Practice being the boss of the darkness with your light"
    ],
    categories: ["physical", "mindful"],
    tags: ["scared", "dark", "exploration", "courage", "discovery", "adventure"],
    indoor: true,
    outdoor: false,
    emotional_goal: "Controlled exploration of feared environments with tools and support helps build confidence and reduce anxiety.",
    material_alternatives: [
      { original: "flashlight", alternatives: ["phone light", "glow stick", "small lamp"], difficulty: "easy" },
      { original: "notebook", alternatives: ["mental notes", "telling an adult", "drawings"], difficulty: "easy" }
    ],
    supportive_messages: {
      encouragement: "You're like a brave explorer discovering that darkness is just a place where light hasn't visited yet!",
      validation: "It's completely normal to feel scared of the dark. Using your flashlight shows you're taking charge of your fear!"
    }
  },

  // OUTDOOR-SPECIFIC ACTIVITIES - New additions
  {
    title: "Garden Fairy House Village",
    description: "Build a magical fairy village in your garden using natural materials",
    mood: "bored",
    sub_mood: "need something creative",
    age_min: 5,
    age_max: 10,
    difficulty_level: 2,
    duration_minutes: 60,
    materials: ["sticks", "leaves", "stones", "flower petals", "acorns", "moss", "small containers"],
    steps: [
      "Find a special spot in your garden for your fairy village",
      "Collect natural materials: sticks for walls, leaves for roofs, stones for paths",
      "Build 3-5 tiny houses using different combinations of materials",
      "Create paths between houses using small stones",
      "Add tiny gardens with flower petals and moss",
      "Make fairy furniture from acorns and tiny twigs",
      "Leave a small gift for the fairies and check back tomorrow"
    ],
    categories: ["outdoor", "creative"],
    tags: ["bored", "need something creative", "nature", "imagination", "fairy", "building"],
    indoor: false,
    outdoor: true,
    emotional_goal: "Connecting with nature through imaginative play fosters creativity and environmental appreciation.",
    material_alternatives: [
      { original: "moss", alternatives: ["grass", "flower petals", "small leaves"], difficulty: "easy" },
      { original: "small containers", alternatives: ["walnut shells", "bottle caps", "folded leaves"], difficulty: "easy" }
    ],
    supportive_messages: {
      encouragement: "Your fairy village is magical! The fairies will love the beautiful home you've created for them.",
      validation: "Building with nature materials shows how creative you are at seeing possibilities all around you!"
    }
  },
  {
    title: "Nature Art Mandala",
    description: "Create beautiful circular art patterns using only natural materials found outside",
    mood: "anxious",
    sub_mood: "overwhelmed",
    age_min: 6,
    age_max: 10,
    difficulty_level: 2,
    duration_minutes: 40,
    materials: ["collection basket", "various natural materials", "camera or phone"],
    steps: [
      "Go outside and collect natural materials: leaves, flowers, stones, sticks, seeds",
      "Find a flat outdoor surface like a patio or clear ground",
      "Start with a center point - a special stone or flower",
      "Create circles around your center using different materials",
      "First circle: flower petals in a pattern",
      "Second circle: leaves arranged in a design",
      "Third circle: small stones or shells",
      "Continue adding circles until your mandala feels complete",
      "Take a photo, then let nature reclaim your materials"
    ],
    categories: ["outdoor", "mindful"],
    tags: ["anxious", "overwhelmed", "nature art", "mindful", "circular", "meditation"],
    indoor: false,
    outdoor: true,
    emotional_goal: "Creating meditative patterns with natural materials provides grounding and reduces overwhelming feelings.",
    material_alternatives: [
      { original: "various natural materials", alternatives: ["focus on just leaves", "just stones", "just flowers"], difficulty: "easy" },
      { original: "camera", alternatives: ["drawing it", "just enjoying the moment", "describing it to someone"], difficulty: "easy" }
    ],
    supportive_messages: {
      encouragement: "Your nature mandala is like meditation art! Creating patterns helps calm your mind and heart.",
      validation: "When everything feels overwhelming, focusing on one beautiful thing at a time helps us feel more peaceful."
    }
  },
  {
    title: "Outdoor Emotion Weather Station",
    description: "Create a weather station that connects outdoor weather to your inner emotional weather",
    mood: "frustrated",
    sub_mood: "moody",
    age_min: 7,
    age_max: 10,
    difficulty_level: 3,
    duration_minutes: 45,
    materials: ["notebook", "pencil", "thermometer", "wind sock or ribbon", "rain gauge or container", "mood chart"],
    steps: [
      "Set up your weather station in your yard or balcony",
      "Create a mood weather chart: sunny = happy, cloudy = confused, rainy = sad, windy = restless, stormy = angry",
      "Each day, record the actual weather outside",
      "Record your 'inner weather' - how are your emotions today?",
      "Notice connections: do certain weather patterns match your moods?",
      "Create weather activities: dance in light rain, do yoga in sunshine, deep breathing on windy days",
      "Track patterns over a week and see what you discover"
    ],
    categories: ["outdoor", "mindful"],
    tags: ["frustrated", "moody", "weather", "tracking", "emotions", "patterns"],
    indoor: false,
    outdoor: true,
    emotional_goal: "Connecting internal emotional states to external weather patterns helps children understand and normalize mood changes.",
    material_alternatives: [
      { original: "thermometer", alternatives: ["just feeling warm/cool", "checking weather app", "asking adults"], difficulty: "easy" },
      { original: "rain gauge", alternatives: ["any container", "just observing", "puddle measurements"], difficulty: "easy" }
    ],
    supportive_messages: {
      encouragement: "You're like a scientist studying both outer and inner weather! Understanding patterns helps you feel more in control.",
      validation: "Just like weather changes naturally, our moods change too. There's nothing wrong with having different emotional weather!"
    }
  }
];

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    console.log('Starting comprehensive activity seeding process...');

    // Check if activities already exist
    const { data: existingActivities, error: checkError } = await supabaseAdmin
      .from('activities')
      .select('id', { count: 'exact' });

    if (checkError) {
      console.error('Error checking existing activities:', checkError);
      throw checkError;
    }

    const currentCount = existingActivities?.length || 0;
    console.log(`Current activity count: ${currentCount}`);

    // Clear existing activities if we're reseeding with comprehensive data
    if (currentCount > 0) {
      console.log('Clearing existing activities for comprehensive reseed...');
      const { error: deleteError } = await supabaseAdmin
        .from('activities')
        .delete()
        .neq('id', '00000000-0000-0000-0000-000000000000'); // Delete all
      
      if (deleteError) {
        console.error('Error clearing activities:', deleteError);
        // Continue anyway, maybe some can be inserted
      }
    }

    // Seed comprehensive activities in batches
    const batchSize = 5;
    let successCount = 0;
    let errorCount = 0;

    for (let i = 0; i < COMPREHENSIVE_ACTIVITY_SEEDS.length; i += batchSize) {
      const batch = COMPREHENSIVE_ACTIVITY_SEEDS.slice(i, i + batchSize);
      
      for (const activity of batch) {
        try {
          const { data, error } = await supabaseAdmin
            .from('activities')
            .insert([activity])
            .select();
          
          if (error) {
            console.error(`Error inserting activity "${activity.title}":`, error);
            errorCount++;
          } else {
            console.log(`Successfully inserted: "${activity.title}"`);
            successCount++;
          }
        } catch (err) {
          console.error(`Exception inserting activity "${activity.title}":`, err);
          errorCount++;
        }
      }
      
      // Small delay between batches
      await new Promise(resolve => setTimeout(resolve, 100));
    }

    console.log(`Comprehensive seeding complete: ${successCount} successful, ${errorCount} errors`);
    console.log(`Total activities now in database: ${successCount}`);

    return new Response(
      JSON.stringify({ 
        success: successCount, 
        errors: errorCount,
        message: `Successfully added ${successCount} comprehensive activities to the database`,
        totalActivities: successCount
      }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );

  } catch (error) {
    console.error('Error in comprehensive seed-activities function:', error);
    return new Response(
      JSON.stringify({ 
        error: error.message,
        success: 0,
        errors: 1
      }),
      {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  }
});

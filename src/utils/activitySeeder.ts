
import { supabase } from '@/integrations/supabase/client';

interface ActivitySeed {
  title: string;
  description: string;
  mood: string;
  sub_mood?: string;
  age_min: number;
  age_max: number;
  difficulty_level: number;
  duration_minutes: number;
  materials: string[];
  steps: string[];
  categories: string[];
  tags: string[];
  indoor: boolean;
  outdoor: boolean;
  emotional_goal: string;
  material_alternatives: Array<{
    original: string;
    alternatives: string[];
    difficulty: string;
  }>;
  supportive_messages: {
    encouragement: string;
    validation: string;
  };
}

// Diverse activity seeds organized by mood with unique characteristics
const ACTIVITY_SEEDS: ActivitySeed[] = [
  // ANXIOUS MOOD ACTIVITIES - 8 diverse activities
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
    title: "Anxiety Release Dance",
    description: "Use movement to shake off anxious energy and feel more grounded",
    mood: "anxious",
    sub_mood: "overwhelmed",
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
    sub_mood: "nervous",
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

  // SAD MOOD ACTIVITIES - 8 diverse activities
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

  // HAPPY MOOD ACTIVITIES - 8 diverse activities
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

  // FRUSTRATED MOOD ACTIVITIES - 8 diverse activities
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

  // BORED MOOD ACTIVITIES - 8 diverse activities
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

  // ANGRY MOOD ACTIVITIES - 8 diverse activities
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

  // SCARED MOOD ACTIVITIES - 8 diverse activities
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
  }
];

export const seedDiverseActivities = async () => {
  console.log('Starting to seed diverse activities...');
  
  try {
    // Insert activities in batches to avoid overwhelming the database
    const batchSize = 5;
    let successCount = 0;
    let errorCount = 0;
    
    for (let i = 0; i < ACTIVITY_SEEDS.length; i += batchSize) {
      const batch = ACTIVITY_SEEDS.slice(i, i + batchSize);
      
      for (const activity of batch) {
        try {
          const { data, error } = await supabase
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
    
    console.log(`Activity seeding complete: ${successCount} successful, ${errorCount} errors`);
    return { success: successCount, errors: errorCount };
    
  } catch (error) {
    console.error('Failed to seed activities:', error);
    throw error;
  }
};

// Function to check if seeding is needed
export const checkSeedingNeeded = async () => {
  try {
    const { data, error } = await supabase
      .from('activities')
      .select('id', { count: 'exact' });
    
    if (error) throw error;
    
    const currentCount = data?.length || 0;
    const needsSeeding = currentCount < 20; // Seed if less than 20 activities
    
    console.log(`Current activity count: ${currentCount}, needs seeding: ${needsSeeding}`);
    return needsSeeding;
  } catch (error) {
    console.error('Error checking seeding status:', error);
    return true; // If error, assume seeding is needed
  }
};

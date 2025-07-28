
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowLeft, RefreshCw, Printer, Heart, Sparkles } from "lucide-react";
import FloatingElements from "@/components/FloatingElements";

interface ActivityPrompt {
  title: string;
  description: string;
  materials: string[];
  steps: string[];
  emotionalGoal: string;
  image: string;
}

const ActivityGenerator = () => {
  const navigate = useNavigate();
  const [moodData, setMoodData] = useState<any>(null);
  const [activity, setActivity] = useState<ActivityPrompt | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const activityDatabase: Record<string, ActivityPrompt[]> = {
    sad: [
      {
        title: "Comfort Cloud Fort",
        description: "Build a cozy hideaway where you can feel safe and calm",
        materials: ["Blankets", "Pillows", "Chairs or couch", "Soft toys", "Flashlight"],
        steps: [
          "Find a quiet corner in your room or living room",
          "Use chairs or your couch to make the frame",
          "Drape blankets over the top to make walls",
          "Fill it with soft pillows and your favorite stuffed animals",
          "Bring in a flashlight for gentle lighting",
          "Crawl inside and take deep, slow breaths"
        ],
        emotionalGoal: "This cozy space helps you feel protected and calm when big feelings feel overwhelming.",
        image: "photo-1518495973542-4542c06a5843"
      },
      {
        title: "Feelings Rainbow Painting",
        description: "Paint your emotions using colors and watch them transform",
        materials: ["Paper", "Watercolor paints or food coloring", "Water", "Brushes or cotton swabs"],
        steps: [
          "Start with dark colors for how you feel right now",
          "Paint big, messy strokes - it's okay to be wild!",
          "Slowly add brighter colors on top",
          "Watch how the colors mix and change",
          "End with your favorite happy colors",
          "Tell someone about your color story"
        ],
        emotionalGoal: "Art helps you express feelings that are hard to put into words and shows that emotions can change.",
        image: "photo-1465146344425-f00d5f5c8f07"
      }
    ],
    anxious: [
      {
        title: "Worry Stone Garden",
        description: "Create special stones that hold your worries so you don't have to",
        materials: ["Smooth rocks", "Paint or markers", "A small box or bag"],
        steps: [
          "Find 3-5 smooth rocks outside or from a craft store",
          "Think about what's worrying you",
          "Paint each rock with colors that represent your worries",
          "When you're done, hold each rock and tell it your worry",
          "Put all the worry rocks in a special box",
          "Whenever you feel worried, hold a rock instead of keeping the worry in your head"
        ],
        emotionalGoal: "This helps move worries from your mind to something outside of you, making them feel more manageable.",
        image: "photo-1500673922987-e212871fec22"
      }
    ],
    excited: [
      {
        title: "Energy Dance Sculpture",
        description: "Use your body and materials to create a dance that shows your excitement",
        materials: ["Colorful ribbons or scarves", "Upbeat music", "Space to move"],
        steps: [
          "Put on your favorite energetic music",
          "Tie ribbons to your wrists and ankles",
          "Dance however feels good - jump, spin, wiggle!",
          "Watch how the ribbons move with you",
          "Try making big movements, then small ones",
          "End by taking three deep breaths and feeling proud"
        ],
        emotionalGoal: "This helps you celebrate your excitement while learning to channel that energy in positive ways.",
        image: "photo-1485827404703-89b55fcc595e"
      }
    ],
    bored: [
      {
        title: "Mystery Adventure Box",
        description: "Create an adventure using random items from around your house",
        materials: ["A box or bag", "10 random household items", "Imagination"],
        steps: [
          "Collect 10 random things without thinking too hard (spoon, toy, sock, etc.)",
          "Put them all in a box and shake it up",
          "Pull out 3 items without looking",
          "Create a story where these 3 things are magical tools",
          "Act out an adventure using your magical tools",
          "Draw a picture of your adventure when you're done"
        ],
        emotionalGoal: "This sparks creativity and shows you that adventure can be found anywhere, even when things seem boring.",
        image: "photo-1441057206919-63d19fac2369"
      }
    ],
    happy: [
      {
        title: "Joy Jar Creation",
        description: "Capture your happiness in a beautiful jar to save for later",
        materials: ["A clear jar", "Colorful paper", "Markers", "Ribbon or decorations"],
        steps: [
          "Decorate your jar with ribbons, stickers, or drawings",
          "Cut small pieces of colorful paper",
          "Write or draw what makes you happy on each piece",
          "Fold the papers and put them in your jar",
          "Shake the jar and listen to the happy sounds",
          "Keep adding to it whenever you feel good!"
        ],
        emotionalGoal: "This helps you remember and appreciate good feelings, and gives you something to look at when you need a happiness boost.",
        image: "photo-1472396961693-142e6e269027"
      }
    ],
    frustrated: [
      {
        title: "Anger Dragon Breathing",
        description: "Transform frustration into dragon power through special breathing and movement",
        materials: ["Your body", "A pillow", "Space to move"],
        steps: [
          "Stand up tall like a powerful dragon",
          "Take a deep breath in through your nose (4 counts)",
          "Hold it in your belly like building dragon fire (4 counts)",
          "Breathe out slowly through your mouth like dragon smoke (6 counts)",
          "Stomp your feet or punch a pillow while breathing",
          "Do this 5 times, feeling your dragon power calm down"
        ],
        emotionalGoal: "This teaches you to use your strong feelings as power and energy, while learning to calm down safely.",
        image: "photo-1501286353178-1ec881214838"
      }
    ]
  };

  useEffect(() => {
    const storedMoodData = localStorage.getItem('moodData');
    if (storedMoodData) {
      const data = JSON.parse(storedMoodData);
      setMoodData(data);
      generateActivity(data.primaryMood);
    } else {
      navigate("/mood-selector");
    }
  }, [navigate]);

  const generateActivity = (primaryMood: string) => {
    setIsGenerating(true);
    
    // Simulate AI processing time
    setTimeout(() => {
      const activities = activityDatabase[primaryMood] || activityDatabase.happy;
      const randomActivity = activities[Math.floor(Math.random() * activities.length)];
      setActivity(randomActivity);
      setIsGenerating(false);
    }, 1500);
  };

  const handleRegenerate = () => {
    if (moodData) {
      generateActivity(moodData.primaryMood);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  if (isGenerating) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-baby-blue via-lavender-soft to-mint-soft relative overflow-hidden flex items-center justify-center">
        <FloatingElements />
        <div className="text-center">
          <div className="w-20 h-20 mx-auto bg-sky-blue rounded-full flex items-center justify-center mb-6 animate-gentle-bounce">
            <Sparkles className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-2xl font-baloo font-bold text-gray-800 mb-2">
            Creating your magical activity...
          </h2>
          <p className="font-poppins text-gray-600">
            Just a moment while I find the perfect activity for you!
          </p>
        </div>
      </div>
    );
  }

  if (!activity) return null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-baby-blue via-lavender-soft to-mint-soft relative overflow-hidden">
      <FloatingElements />
      
      {/* Header */}
      <header className="relative z-10 p-6 flex justify-between items-center">
        <Button 
          variant="ghost" 
          onClick={() => navigate("/mood-selector")}
          className="font-poppins hover:bg-white/50"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back
        </Button>
        <h1 className="text-xl font-baloo font-bold text-gray-800">Your Special Activity</h1>
        <div className="flex gap-2">
          <Button variant="outline" onClick={handleRegenerate} className="bg-white/80">
            <RefreshCw className="w-4 h-4 mr-1" />
            New Activity
          </Button>
          <Button variant="outline" onClick={handlePrint} className="bg-white/80">
            <Printer className="w-4 h-4 mr-1" />
            Print
          </Button>
        </div>
      </header>

      <main className="relative z-10 px-6 py-8">
        <div className="max-w-4xl mx-auto">
          <Card className="bg-white/90 backdrop-blur-sm border-0 shadow-2xl overflow-hidden animate-fade-in-up">
            {/* Activity Header */}
            <div className="bg-gradient-to-r from-sky-blue to-purple-400 p-8 text-white text-center">
              <div className="w-24 h-24 mx-auto mb-6 bg-white/20 rounded-full flex items-center justify-center">
                <img 
                  src={`https://images.unsplash.com/${activity.image}?w=400&h=400&fit=crop`}
                  alt="Activity illustration"
                  className="w-16 h-16 rounded-full object-cover"
                />
              </div>
              <h2 className="text-3xl font-baloo font-bold mb-2">{activity.title}</h2>
              <p className="text-lg font-poppins opacity-90">{activity.description}</p>
            </div>

            <div className="p-8">
              {/* Emotional Goal */}
              <Card className="bg-sunshine-yellow/10 border-sunshine-yellow/30 p-6 mb-8">
                <div className="flex items-start gap-4">
                  <Heart className="w-6 h-6 text-coral-warm flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-baloo font-semibold text-lg mb-2">Why this will help:</h3>
                    <p className="font-poppins text-gray-700">{activity.emotionalGoal}</p>
                  </div>
                </div>
              </Card>

              <div className="grid md:grid-cols-2 gap-8">
                {/* Materials */}
                <div>
                  <h3 className="font-baloo font-semibold text-xl mb-4 text-gray-800">
                    What you'll need:
                  </h3>
                  <ul className="space-y-3">
                    {activity.materials.map((material, index) => (
                      <li key={index} className="flex items-center gap-3 font-poppins text-gray-700">
                        <div className="w-2 h-2 bg-sky-blue rounded-full flex-shrink-0"></div>
                        {material}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Steps */}
                <div>
                  <h3 className="font-baloo font-semibold text-xl mb-4 text-gray-800">
                    Let's do it step by step:
                  </h3>
                  <ol className="space-y-4">
                    {activity.steps.map((step, index) => (
                      <li key={index} className="flex gap-4">
                        <span className="flex-shrink-0 w-8 h-8 bg-sky-blue text-white rounded-full flex items-center justify-center font-baloo font-semibold text-sm">
                          {index + 1}
                        </span>
                        <p className="font-poppins text-gray-700 leading-relaxed">{step}</p>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>

              {/* Call to Action */}
              <div className="mt-12 text-center">
                <div className="bg-gradient-to-r from-lavender-soft to-mint-soft p-6 rounded-2xl">
                  <p className="font-baloo text-lg text-gray-800 mb-4">
                    Remember: Take your time, have fun, and ask a grown-up if you need help! 
                  </p>
                  <p className="font-poppins text-sm text-gray-600">
                    You're doing great by taking care of your feelings! 💝
                  </p>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default ActivityGenerator;

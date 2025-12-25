
import { Sparkles, Star, Heart, Zap } from "lucide-react";
import { useState, useEffect } from "react";

const MascotWizard = () => {
  // Define face emojis reflecting all mood categories
  const moodEmojis = [
  // Happy
  "😊", "😄", "🥰",
  // Sad  
  "😢", "😞", "🥺",
  // Worried
  "😰", "😟", "😳",
  // Excited
  "🤩", "😆", "🤗",
  // Bored
  "😑", "😐", "🙄",
  // Frustrated
  "😤", "😠", "😡"];
  
  const [currentEmojiIndex, setCurrentEmojiIndex] = useState(0);
  
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentEmojiIndex(prevIndex => (prevIndex + 1) % moodEmojis.length);
    }, 2000);
    return () => clearInterval(interval);
  }, [moodEmojis.length]);

  return (
    <div className="relative mb-8 rounded-sm">
      {/* Magical background with gradient */}
      <div className="relative w-32 h-32 mx-auto">
        {/* Magical glow background */}
        <div className="absolute inset-0 bg-gradient-to-br from-sunshine-yellow/30 via-coral-warm/20 to-lavender-soft/30 rounded-full animate-pulse-gentle"></div>
        
        {/* Main mascot container */}
        <div className="relative z-10 w-full h-full bg-gradient-to-br from-white to-baby-blue/50 flex items-center justify-center shadow-2xl animate-gentle-bounce rounded-full border-4 border-white/50">
          <div className="w-24 h-24 rounded-full flex items-center justify-center">
            <span className="text-6xl transition-all duration-500 ease-in-out transform hover:scale-110">
              {moodEmojis[currentEmojiIndex]}
            </span>
          </div>
        </div>
        
        {/* Floating magical elements around mascot */}
        <Star className="absolute -top-2 -left-2 w-5 h-5 text-sunshine-yellow animate-sparkle" />
        <Sparkles className="absolute -top-1 -right-3 w-4 h-4 text-coral-warm animate-float" style={{animationDelay: '1s'}} />
        <Heart className="absolute -bottom-1 -left-3 w-4 h-4 text-sage-green animate-float" style={{animationDelay: '2s'}} />
        <Zap className="absolute -bottom-2 -right-2 w-5 h-5 text-sky-blue animate-sparkle" style={{animationDelay: '0.5s'}} />
        
        {/* Additional floating stars */}
        <div className="absolute top-4 left-8 w-2 h-2 bg-sunshine-yellow rounded-full animate-float" style={{animationDelay: '3s'}}></div>
        <div className="absolute top-8 right-6 w-1.5 h-1.5 bg-coral-warm rounded-full animate-float" style={{animationDelay: '1.5s'}}></div>
        <div className="absolute bottom-6 left-10 w-2 h-2 bg-mint-soft rounded-full animate-float" style={{animationDelay: '2.5s'}}></div>
        <div className="absolute bottom-4 right-8 w-1.5 h-1.5 bg-lavender-soft rounded-full animate-float" style={{animationDelay: '0.8s'}}></div>
      </div>
      
      {/* Magical sparkle trail */}
      <div className="absolute -inset-4 pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-sunshine-yellow rounded-full animate-sparkle opacity-60"
            style={{
              top: `${20 + (i * 10)}%`,
              left: `${10 + (i * 15)}%`,
              animationDelay: `${i * 0.3}s`
            }}
          ></div>
        ))}
      </div>
    </div>
  );
};

export default MascotWizard;

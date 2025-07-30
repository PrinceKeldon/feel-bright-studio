
import { Sparkles, Star } from "lucide-react";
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
    "😤", "😠", "😡"
  ];

  const [currentEmojiIndex, setCurrentEmojiIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentEmojiIndex((prevIndex) => (prevIndex + 1) % moodEmojis.length);
    }, 2000);

    return () => clearInterval(interval);
  }, [moodEmojis.length]);

  return (
    <div className="relative mb-8 rounded-sm">
      <div className="w-32 h-32 mx-auto bg-gradient-to-br from-sky-blue to-purple-400 flex items-center justify-center shadow-2xl animate-gentle-bounce rounded-full border-2 border-white">
        <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center">
          <span className="text-6xl transition-all duration-300 ease-in-out">
            {moodEmojis[currentEmojiIndex]}
          </span>
        </div>
      </div>
      
      {/* Floating stars around mascot */}
      <Star className="absolute top-2 left-8 w-4 h-4 text-sunshine-yellow animate-float" />
      <Star className="absolute top-8 right-6 w-3 h-3 text-coral-warm animate-float" style={{
        animationDelay: '1s'
      }} />
      <Star className="absolute bottom-4 left-12 w-3 h-3 text-sage-green animate-float" style={{
        animationDelay: '2s'
      }} />
      <Star className="absolute bottom-8 right-10 w-4 h-4 text-sky-blue animate-float" style={{
        animationDelay: '0.5s'
      }} />
    </div>
  );
};

export default MascotWizard;

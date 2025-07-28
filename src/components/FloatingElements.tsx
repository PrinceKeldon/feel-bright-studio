
import { Heart, Star, Sparkles, Cloud } from "lucide-react";

const FloatingElements = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Floating hearts */}
      <Heart className="absolute top-20 left-10 w-6 h-6 text-coral-warm/30 animate-float" />
      <Heart className="absolute top-40 right-20 w-4 h-4 text-coral-warm/20 animate-float" style={{ animationDelay: '2s' }} />
      
      {/* Floating stars */}
      <Star className="absolute top-32 left-1/4 w-5 h-5 text-sunshine-yellow/40 animate-float" style={{ animationDelay: '1s' }} />
      <Star className="absolute bottom-32 right-1/3 w-4 h-4 text-sunshine-yellow/30 animate-float" style={{ animationDelay: '3s' }} />
      
      {/* Floating sparkles */}
      <Sparkles className="absolute top-60 right-10 w-5 h-5 text-sky-blue/30 animate-float" style={{ animationDelay: '1.5s' }} />
      <Sparkles className="absolute bottom-40 left-1/3 w-6 h-6 text-sky-blue/20 animate-float" style={{ animationDelay: '4s' }} />
      
      {/* Floating clouds */}
      <Cloud className="absolute top-16 right-1/4 w-8 h-8 text-baby-blue/40 animate-float" style={{ animationDelay: '0.5s' }} />
      <Cloud className="absolute bottom-20 left-16 w-6 h-6 text-mint-soft/60 animate-float" style={{ animationDelay: '2.5s' }} />
    </div>
  );
};

export default FloatingElements;

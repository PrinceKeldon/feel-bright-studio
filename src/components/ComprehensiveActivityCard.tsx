import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Heart, 
  Shuffle, 
  CheckCircle, 
  Clock, 
  Users, 
  Lightbulb,
  ListChecks,
  Star,
  ChevronDown,
  ChevronUp,
  HelpCircle,
  Download,
  FileText
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { exportActivityCardToPDF } from "@/utils/pdfExport";
import CaregiverNotes from "./CaregiverNotes";
import { useCaregiverNotes } from "@/hooks/useCaregiverNotes";
import { useAuth } from "@/hooks/useAuth";

interface MaterialAlternative {
  original: string;
  alternatives: string[];
  difficulty: 'easy' | 'medium' | 'hard';
}

interface ActivityPrompt {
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
  supportiveMessages?: {
    encouragement: string;
    validation: string;
  };
}

interface ComprehensiveActivityCardProps {
  activity: ActivityPrompt;
  onFavorite: () => void;
  onShuffle: () => void;
  onComplete: () => void;
  isFavorite: boolean;
  isCompleted: boolean;
  canShuffle: boolean;
}

const ComprehensiveActivityCard = ({
  activity,
  onFavorite,
  onShuffle,
  onComplete,
  isFavorite,
  isCompleted,
  canShuffle,
  childProfileId
}: ComprehensiveActivityCardProps & { childProfileId?: string }) => {
  const [showAlternatives, setShowAlternatives] = useState(false);
  const [showCaregiverNotes, setShowCaregiverNotes] = useState(false);
  const [exportingPDF, setExportingPDF] = useState(false);
  const { toast } = useToast();
  const { user } = useAuth();

  const {
    notes: caregiverNotes,
    createNote,
    updateNote,
    deleteNote
  } = useCaregiverNotes(activity.id, childProfileId);

  const placeholderImages = {
    creative: 'https://images.unsplash.com/photo-1465146344425-f00d5f5c8f07', // Orange flowers
    physical: 'https://images.unsplash.com/photo-1441057206919-63d19fac2369', // Penguins on rock  
    mindful: 'https://images.unsplash.com/photo-1523712999610-f77fbcfc3843', // Forest with sunbeams
    indoor: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e', // White robot
    outdoor: 'https://images.unsplash.com/photo-1501286353178-1ec881214838', // Monkey with banana
    default: 'https://images.unsplash.com/photo-1582562124811-c09040d0a901' // Orange tabby cat
  };

  const getActivityImage = (category: string) => {
    return placeholderImages[category as keyof typeof placeholderImages] || placeholderImages.default;
  };

  const difficultyColors = {
    easy: 'bg-green-100 text-green-800',
    medium: 'bg-yellow-100 text-yellow-800',
    hard: 'bg-red-100 text-red-800'
  };

  const categoryIcons = {
    indoor: '🏠',
    outdoor: '🌳',
    creative: '🎨',
    physical: '🏃',
    mindful: '🧘'
  };

  const handleExportPDF = async () => {
    setExportingPDF(true);
    try {
      await exportActivityCardToPDF(activity.title, `activity-card-${activity.id}`);
      toast({
        title: "PDF exported successfully!",
        description: "Your activity card has been downloaded as a PDF.",
      });
    } catch (error) {
      toast({
        title: "Export failed",
        description: "There was an error exporting the PDF. Please try again.",
        variant: "destructive",
      });
    } finally {
      setExportingPDF(false);
    }
  };

  const handleSaveNote = async (noteText: string, rating: number) => {
    if (!childProfileId) return;
    await createNote({
      activity_id: activity.id,
      child_profile_id: childProfileId,
      note_text: noteText,
      effectiveness_rating: rating
    });
  };

  const handleUpdateNote = async (noteId: string, noteText: string, rating: number) => {
    await updateNote(noteId, {
      note_text: noteText,
      effectiveness_rating: rating
    });
  };

  return (
    <Card className="bg-white/95 backdrop-blur-sm border-0 shadow-2xl overflow-hidden rounded-2xl" id={`activity-card-${activity.id}`}>
      {/* Enhanced Activity Header with Image */}
      <div className="relative">
        {/* Activity Image */}
        <div className="h-48 overflow-hidden">
          <img 
            src={getActivityImage(activity.category)} 
            alt={activity.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
        </div>
        
        {/* Content Overlay */}
        <div className="absolute inset-0 p-6 text-white flex flex-col justify-end">
          <div className="flex justify-between items-end mb-4">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-3">
                <div className="bg-white/20 backdrop-blur-sm rounded-full p-2">
                  <span className="text-2xl">{categoryIcons[activity.category]}</span>
                </div>
                <h2 className="text-3xl font-fredoka font-bold drop-shadow-lg">{activity.title}</h2>
              </div>
              <p className="font-poppins text-white/90 text-lg mb-4 drop-shadow leading-relaxed">{activity.description}</p>
              
              <div className="flex flex-wrap gap-3">
                <Badge className={`${difficultyColors[activity.difficulty]} border-0 shadow-lg font-poppins`}>
                  {activity.difficulty}
                </Badge>
                <Badge className="bg-white/20 backdrop-blur-sm text-white border-white/30 font-poppins">
                  <Clock className="w-3 h-3 mr-1" />
                  {activity.estimatedTime}
                </Badge>
                <Badge className="bg-white/20 backdrop-blur-sm text-white border-white/30 font-poppins">
                  <Users className="w-3 h-3 mr-1" />
                  Ages {activity.ageRange}
                </Badge>
              </div>
            </div>
            
            <div className="flex gap-2" data-export-hide>
              <Button
                onClick={handleExportPDF}
                variant="ghost"
                className="text-white hover:bg-white/20 bg-black/20 backdrop-blur-sm rounded-full"
                disabled={exportingPDF}
              >
                <Download className="w-4 h-4" />
              </Button>
              
              <Button
                onClick={onFavorite}
                variant="ghost"
                className={`text-white hover:bg-white/20 bg-black/20 backdrop-blur-sm rounded-full ${isFavorite ? 'text-red-300' : ''}`}
              >
                <Heart className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} />
              </Button>
              
              <Button
                onClick={onShuffle}
                variant="ghost"
                className="text-white hover:bg-white/20 bg-black/20 backdrop-blur-sm rounded-full"
                disabled={!canShuffle}
              >
                <Shuffle className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Activity Content */}
      <div className="p-8 space-y-8">
        {/* Why This Helps Section - Enhanced */}
        <div className="bg-gradient-to-r from-mint-soft/50 to-sage-green/30 p-6 rounded-2xl border border-sage-green/20 shadow-inner">
          <div className="flex items-start gap-3 mb-3">
            <Lightbulb className="w-6 h-6 text-sage-green mt-1 animate-gentle-bounce" />
            <h3 className="font-fredoka text-2xl text-gray-800">Why this helps:</h3>
          </div>
          <p className="font-poppins text-gray-700 leading-relaxed text-lg">{activity.emotionalGoal}</p>
        </div>

        {/* What You Need Section - Enhanced */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-fredoka text-2xl text-gray-800 flex items-center gap-3">
              <Star className="w-6 h-6 text-amber-500 animate-sparkle" />
              What you'll need:
            </h3>
            {activity.materialAlternatives.length > 0 && (
              <Button
                onClick={() => setShowAlternatives(!showAlternatives)}
                variant="outline"
                size="sm"
                className="text-sky-blue border-sky-blue hover:bg-sky-blue/10 rounded-full font-poppins"
              >
                <HelpCircle className="w-4 h-4 mr-1" />
                Alternatives
                {showAlternatives ? <ChevronUp className="w-4 h-4 ml-1" /> : <ChevronDown className="w-4 h-4 ml-1" />}
              </Button>
            )}
          </div>
          
          <div className="grid grid-cols-2 gap-3 mb-4">
            {activity.materials.map((material, index) => (
              <Badge key={index} variant="outline" className="bg-sage-green/15 text-sage-green border-sage-green/30 justify-start p-3 font-poppins font-medium rounded-xl">
                ✓ {material}
              </Badge>
            ))}
          </div>

          {/* Material Alternatives */}
          {showAlternatives && activity.materialAlternatives.length > 0 && (
            <div className="mt-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
              <h4 className="font-poppins font-semibold text-sm text-blue-800 mb-2">Don't have something? Try these instead:</h4>
              <div className="space-y-2">
                {activity.materialAlternatives.map((alt, index) => (
                  <div key={index} className="text-sm">
                    <span className="font-poppins font-medium text-blue-700">Instead of {alt.original}:</span>
                    <span className="font-poppins text-blue-600 ml-2">{alt.alternatives.join(', ')}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Let's Do This Step by Step Section - Enhanced */}
        <div>
          <div className="flex items-center gap-3 mb-6">
            <ListChecks className="w-6 h-6 text-sky-blue" />
            <h3 className="font-fredoka text-2xl text-gray-800">Let's do this step by step!</h3>
          </div>
          
          <div className="space-y-5">
            {activity.steps.map((step, index) => (
              <div key={index} className="flex gap-4">
                <div className="w-10 h-10 bg-gradient-to-br from-sky-blue to-lavender-soft text-white rounded-full flex items-center justify-center text-lg font-fredoka font-bold flex-shrink-0 shadow-lg">
                  {index + 1}
                </div>
                <div className="flex-1">
                  <p className="font-poppins text-gray-700 leading-relaxed text-lg">{step}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Caregiver Notes Section - Only show for authenticated users */}
        {user && childProfileId && (
          <div data-export-hide>
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-baloo font-semibold text-lg text-gray-800 flex items-center gap-2">
                <FileText className="w-5 h-5 text-blue-600" />
                Caregiver Notes
              </h3>
              <Button
                onClick={() => setShowCaregiverNotes(!showCaregiverNotes)}
                variant="outline"
                size="sm"
                className="text-blue-600 border-blue-600 hover:bg-blue-50"
              >
                {showCaregiverNotes ? 'Hide Notes' : 'Add Notes'}
                {showCaregiverNotes ? <ChevronUp className="w-4 h-4 ml-1" /> : <ChevronDown className="w-4 h-4 ml-1" />}
              </Button>
            </div>
            
            {showCaregiverNotes && (
              <CaregiverNotes
                activityId={activity.id}
                childProfileId={childProfileId}
                existingNotes={caregiverNotes}
                onSaveNote={handleSaveNote}
                onUpdateNote={handleUpdateNote}
                onDeleteNote={deleteNote}
              />
            )}
          </div>
        )}

        {/* Enhanced Encouragement Message */}
        <div className="bg-gradient-to-r from-amber-50 to-orange-50 p-6 rounded-2xl border border-amber-200 shadow-inner">
          <p className="font-poppins text-amber-800 text-center font-medium text-lg leading-relaxed">
            {activity.supportiveMessages?.encouragement || "Remember: Take your time, have fun, and ask a grown-up if you need help!"}
          </p>
        </div>

        {/* Enhanced Completion Section */}
        {!isCompleted ? (
          <div className="text-center pt-6 border-t border-gray-100">
            <Button
              onClick={onComplete}
              size="lg"
              className="bg-gradient-to-r from-sage-green to-mint-soft hover:from-sage-green/90 hover:to-mint-soft/90 text-white font-fredoka text-2xl px-10 py-6 rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
            >
              <CheckCircle className="w-6 h-6 mr-3" />
              I Did It! Mark as Complete
            </Button>
          </div>
        ) : (
          <div className="text-center pt-6 border-t border-gray-100">
            <div className="bg-gradient-to-r from-sage-green/20 to-mint-soft/20 p-8 rounded-2xl mb-6 shadow-inner">
              <CheckCircle className="w-16 h-16 text-sage-green mx-auto mb-4 animate-gentle-bounce" />
              <h3 className="font-fredoka text-3xl text-gray-800 mb-3">Awesome work! 🎉</h3>
              <p className="font-poppins text-gray-600 text-lg leading-relaxed">You completed this activity! You should feel proud!</p>
            </div>
          </div>
        )}

        {/* Enhanced Validation Footer */}
        <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-2xl border border-purple-200 text-center shadow-inner">
          <p className="font-poppins text-purple-800 font-medium text-lg leading-relaxed">
            {activity.supportiveMessages?.validation || "You are doing great by taking care of your feelings!"}
          </p>
        </div>
      </div>
    </Card>
  );
};

export default ComprehensiveActivityCard;

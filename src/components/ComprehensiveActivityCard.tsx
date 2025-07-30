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
    <Card className="bg-white/90 backdrop-blur-sm border-0 shadow-xl overflow-hidden" id={`activity-card-${activity.id}`}>
      {/* Activity Header */}
      <div className="bg-gradient-to-r from-sky-blue to-lavender-soft p-6 text-white relative">
        <div className="flex justify-between items-start mb-4">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-2xl">{categoryIcons[activity.category]}</span>
              <h2 className="text-2xl font-baloo font-bold">{activity.title}</h2>
            </div>
            <p className="font-poppins text-white/90 text-lg mb-4">{activity.description}</p>
            
            <div className="flex flex-wrap gap-2">
              <Badge className={`${difficultyColors[activity.difficulty]} border-0`}>
                {activity.difficulty}
              </Badge>
              <Badge className="bg-white/20 text-white border-white/30">
                <Clock className="w-3 h-3 mr-1" />
                {activity.estimatedTime}
              </Badge>
              <Badge className="bg-white/20 text-white border-white/30">
                <Users className="w-3 h-3 mr-1" />
                Ages {activity.ageRange}
              </Badge>
            </div>
          </div>
          
          <div className="flex gap-2" data-export-hide>
            <Button
              onClick={handleExportPDF}
              variant="ghost"
              className="text-white hover:bg-white/20"
              disabled={exportingPDF}
            >
              <Download className="w-4 h-4" />
            </Button>
            
            <Button
              onClick={onFavorite}
              variant="ghost"
              className={`text-white hover:bg-white/20 ${isFavorite ? 'text-red-300' : ''}`}
            >
              <Heart className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} />
            </Button>
            
            <Button
              onClick={onShuffle}
              variant="ghost"
              className="text-white hover:bg-white/20"
              disabled={!canShuffle}
            >
              <Shuffle className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Activity Content */}
      <div className="p-6 space-y-6">
        {/* Why This Helps Section */}
        <div className="bg-gradient-to-r from-mint-soft to-sage-green/20 p-4 rounded-lg">
          <div className="flex items-start gap-2 mb-2">
            <Lightbulb className="w-5 h-5 text-sage-green mt-0.5" />
            <h3 className="font-baloo font-semibold text-lg text-gray-800">Why this helps:</h3>
          </div>
          <p className="font-poppins text-gray-700 leading-relaxed">{activity.emotionalGoal}</p>
        </div>

        {/* What You Need Section */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-baloo font-semibold text-lg text-gray-800 flex items-center gap-2">
              <Star className="w-5 h-5 text-amber-500" />
              What you'll need:
            </h3>
            {activity.materialAlternatives.length > 0 && (
              <Button
                onClick={() => setShowAlternatives(!showAlternatives)}
                variant="outline"
                size="sm"
                className="text-sky-blue border-sky-blue hover:bg-sky-blue/10"
              >
                <HelpCircle className="w-4 h-4 mr-1" />
                Alternatives
                {showAlternatives ? <ChevronUp className="w-4 h-4 ml-1" /> : <ChevronDown className="w-4 h-4 ml-1" />}
              </Button>
            )}
          </div>
          
          <div className="grid grid-cols-2 gap-2 mb-3">
            {activity.materials.map((material, index) => (
              <Badge key={index} variant="outline" className="bg-sage-green/10 text-sage-green border-sage-green/30 justify-start p-2">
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

        {/* Let's Do This Step by Step Section */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <ListChecks className="w-5 h-5 text-sky-blue" />
            <h3 className="font-baloo font-semibold text-lg text-gray-800">Let's do this step by step!</h3>
          </div>
          
          <div className="space-y-4">
            {activity.steps.map((step, index) => (
              <div key={index} className="flex gap-3">
                <div className="w-8 h-8 bg-gradient-to-r from-sky-blue to-lavender-soft text-white rounded-full flex items-center justify-center text-sm font-poppins font-bold flex-shrink-0">
                  {index + 1}
                </div>
                <div className="flex-1">
                  <p className="font-poppins text-gray-700 leading-relaxed">{step}</p>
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

        {/* Encouragement Message */}
        <div className="bg-gradient-to-r from-amber-50 to-orange-50 p-4 rounded-lg border border-amber-200">
          <p className="font-poppins text-amber-800 text-center font-medium">
            {activity.supportiveMessages?.encouragement || "Remember: Take your time, have fun, and ask a grown-up if you need help!"}
          </p>
        </div>

        {/* Completion Section */}
        {!isCompleted ? (
          <div className="text-center pt-4 border-t">
            <Button
              onClick={onComplete}
              size="lg"
              className="bg-gradient-to-r from-sage-green to-mint-soft hover:from-sage-green/90 hover:to-mint-soft/90 text-white font-baloo text-xl px-8 py-4 rounded-full"
            >
              <CheckCircle className="w-5 h-5 mr-2" />
              I Did It! Mark as Complete
            </Button>
          </div>
        ) : (
          <div className="text-center pt-4 border-t">
            <div className="bg-gradient-to-r from-sage-green/20 to-mint-soft/20 p-6 rounded-lg mb-4">
              <CheckCircle className="w-12 h-12 text-sage-green mx-auto mb-3" />
              <h3 className="font-baloo font-bold text-xl text-gray-800 mb-2">Awesome work! 🎉</h3>
              <p className="font-poppins text-gray-600">You completed this activity! You should feel proud!</p>
            </div>
          </div>
        )}

        {/* Validation Footer */}
        <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-lg border border-purple-200 text-center">
          <p className="font-poppins text-purple-800 font-medium">
            {activity.supportiveMessages?.validation || "You are doing great by taking care of your feelings!"}
          </p>
        </div>
      </div>
    </Card>
  );
};

export default ComprehensiveActivityCard;

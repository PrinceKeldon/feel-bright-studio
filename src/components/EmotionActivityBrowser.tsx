import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Loader2, Clock, Users, Sparkles, ArrowLeft } from 'lucide-react';
import { useEmotions, Emotion } from '@/hooks/useEmotions';
import { useActivitiesByEmotion, Activity } from '@/hooks/useActivitiesFromDB';
import { useNavigate } from 'react-router-dom';

const EmotionActivityBrowser = () => {
  const navigate = useNavigate();
  const [selectedEmotion, setSelectedEmotion] = useState<Emotion | null>(null);
  
  const { data: emotions = [], isLoading: emotionsLoading } = useEmotions();
  const { data: activities = [], isLoading: activitiesLoading } = useActivitiesByEmotion(
    selectedEmotion?.id || null
  );

  // Group emotions by category
  const emotionsByCategory = emotions.reduce((acc, emotion) => {
    const category = emotion.category || 'other';
    if (!acc[category]) acc[category] = [];
    acc[category].push(emotion);
    return acc;
  }, {} as Record<string, Emotion[]>);

  const getCategoryGradient = (category: string) => {
    const gradients: Record<string, string> = {
      happy: 'from-sunshine-yellow/20 to-sage-green/20 border-sunshine-yellow/40',
      sad: 'from-sky-blue/20 to-lavender-soft/20 border-sky-blue/40',
      anxious: 'from-coral-warm/20 to-sunshine-yellow/20 border-coral-warm/40',
      angry: 'from-coral-warm/30 to-coral-warm/10 border-coral-warm/50',
      scared: 'from-lavender-soft/20 to-baby-blue/20 border-lavender-soft/40',
      frustrated: 'from-coral-warm/20 to-lavender-soft/20 border-coral-warm/40',
      bored: 'from-muted/30 to-muted/10 border-muted-foreground/20',
      curious: 'from-sky-blue/20 to-mint-soft/20 border-sky-blue/40',
      calm: 'from-mint-soft/20 to-sage-green/20 border-sage-green/40',
      silly: 'from-lavender-soft/30 to-coral-warm/20 border-lavender-soft/50',
      tired: 'from-muted/20 to-baby-blue/20 border-muted-foreground/30',
    };
    return gradients[category] || 'from-muted/20 to-muted/10 border-border';
  };

  const getDifficultyColor = (difficulty: string | null) => {
    switch (difficulty) {
      case 'easy': return 'bg-sage-green text-white';
      case 'medium': return 'bg-sunshine-yellow text-foreground';
      case 'messy': 
      case 'hard': return 'bg-coral-warm text-white';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  if (emotionsLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-lavender-soft/30 via-baby-blue/20 to-mint-soft/30 flex items-center justify-center">
        <Card className="p-8 text-center bg-card/90 backdrop-blur-sm">
          <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4 text-sky-blue" />
          <p className="font-poppins text-muted-foreground">Loading emotions...</p>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-lavender-soft/30 via-baby-blue/20 to-mint-soft/30">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Button
            onClick={() => navigate(-1)}
            variant="outline"
            size="icon"
            className="border-sky-blue/40 hover:bg-sky-blue/10"
          >
            <ArrowLeft className="w-4 h-4" />
          </Button>
          <div>
            <h1 className="font-fredoka text-3xl text-foreground flex items-center gap-2">
              <Sparkles className="w-8 h-8 text-sunshine-yellow" />
              How are you feeling?
            </h1>
            <p className="font-poppins text-muted-foreground mt-1">
              Choose an emotion to find activities that can help
            </p>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Emotions Panel */}
          <div className="lg:col-span-1 space-y-6">
            {Object.entries(emotionsByCategory).map(([category, categoryEmotions]) => (
              <Card 
                key={category} 
                className={`p-4 bg-gradient-to-br ${getCategoryGradient(category)} backdrop-blur-sm`}
              >
                <h3 className="font-baloo font-semibold text-lg text-foreground mb-3 capitalize">
                  {category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {categoryEmotions.map((emotion) => (
                    <Button
                      key={emotion.id}
                      variant={selectedEmotion?.id === emotion.id ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => setSelectedEmotion(emotion)}
                      className={`font-poppins transition-all duration-200 ${
                        selectedEmotion?.id === emotion.id
                          ? 'bg-sky-blue hover:bg-sky-blue/90 text-white shadow-lg scale-105'
                          : 'bg-card/80 hover:bg-card border-border/50 hover:scale-105'
                      }`}
                    >
                      {emotion.emoji && <span className="mr-1">{emotion.emoji}</span>}
                      {emotion.name}
                    </Button>
                  ))}
                </div>
              </Card>
            ))}
          </div>

          {/* Activities Panel */}
          <div className="lg:col-span-2">
            {!selectedEmotion ? (
              <Card className="p-12 text-center bg-card/80 backdrop-blur-sm border-dashed border-2 border-sky-blue/30">
                <div className="text-6xl mb-4">👆</div>
                <h3 className="font-fredoka text-xl text-foreground mb-2">
                  Select an emotion
                </h3>
                <p className="font-poppins text-muted-foreground">
                  Choose how you're feeling from the options on the left to see matching activities
                </p>
              </Card>
            ) : activitiesLoading ? (
              <Card className="p-8 text-center bg-card/80 backdrop-blur-sm">
                <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4 text-sky-blue" />
                <p className="font-poppins text-muted-foreground">
                  Finding activities for when you feel {selectedEmotion.name.toLowerCase()}...
                </p>
              </Card>
            ) : activities.length === 0 ? (
              <Card className="p-12 text-center bg-card/80 backdrop-blur-sm">
                <div className="text-6xl mb-4">🔍</div>
                <h3 className="font-fredoka text-xl text-foreground mb-2">
                  No activities yet
                </h3>
                <p className="font-poppins text-muted-foreground mb-4">
                  We don't have activities linked to "{selectedEmotion.name}" yet.
                </p>
                <Button 
                  variant="outline" 
                  onClick={() => setSelectedEmotion(null)}
                  className="border-sky-blue/40 hover:bg-sky-blue/10"
                >
                  Try another emotion
                </Button>
              </Card>
            ) : (
              <div className="space-y-6">
                {/* Selected emotion header */}
                <Card className={`p-4 bg-gradient-to-r ${getCategoryGradient(selectedEmotion.category)} backdrop-blur-sm`}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="text-4xl">{selectedEmotion.emoji}</span>
                      <div>
                        <h2 className="font-fredoka text-2xl text-foreground">
                          {selectedEmotion.name}
                        </h2>
                        <p className="font-poppins text-sm text-muted-foreground">
                          {activities.length} activit{activities.length === 1 ? 'y' : 'ies'} to help
                        </p>
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setSelectedEmotion(null)}
                      className="text-muted-foreground hover:text-foreground"
                    >
                      Clear
                    </Button>
                  </div>
                </Card>

                {/* Activity cards */}
                <div className="grid md:grid-cols-2 gap-4">
                  {activities.map((activity) => (
                    <Card
                      key={activity.id}
                      className="bg-card/90 backdrop-blur-sm border-border/50 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden"
                    >
                      <div className="p-5">
                        <div className="flex items-start justify-between mb-3">
                          <h3 className="font-fredoka text-lg text-foreground leading-tight">
                            {activity.title}
                          </h3>
                          {activity.difficulty && (
                            <Badge className={`${getDifficultyColor(activity.difficulty)} text-xs`}>
                              {activity.difficulty}
                            </Badge>
                          )}
                        </div>

                        <p className="font-poppins text-sm text-muted-foreground mb-4 line-clamp-2">
                          {activity.description}
                        </p>

                        <div className="flex flex-wrap gap-2 mb-4">
                          {activity.estimated_time && (
                            <Badge variant="outline" className="bg-baby-blue/30 border-sky-blue/30 text-sky-blue">
                              <Clock className="w-3 h-3 mr-1" />
                              {activity.estimated_time}
                            </Badge>
                          )}
                          {(activity.min_age || activity.max_age) && (
                            <Badge variant="outline" className="bg-lavender-soft/30 border-lavender-soft/50 text-foreground">
                              <Users className="w-3 h-3 mr-1" />
                              Ages {activity.min_age || '5'}-{activity.max_age || '10'}
                            </Badge>
                          )}
                        </div>

                        {activity.goal && (
                          <div className="bg-gradient-to-r from-mint-soft/30 to-sage-green/20 rounded-lg p-3 border border-sage-green/20">
                            <p className="font-poppins text-xs text-muted-foreground">
                              💖 <span className="font-medium">Why this helps:</span>
                            </p>
                            <p className="font-poppins text-sm text-foreground mt-1 line-clamp-2">
                              {activity.goal}
                            </p>
                          </div>
                        )}

                        {activity.materials && activity.materials.length > 0 && (
                          <div className="mt-3">
                            <p className="font-poppins text-xs text-muted-foreground mb-2">
                              ✨ Materials needed:
                            </p>
                            <div className="flex flex-wrap gap-1">
                              {activity.materials.slice(0, 3).map((material, idx) => (
                                <Badge 
                                  key={idx} 
                                  variant="secondary" 
                                  className="text-xs bg-muted/50"
                                >
                                  {material}
                                </Badge>
                              ))}
                              {activity.materials.length > 3 && (
                                <Badge variant="secondary" className="text-xs bg-muted/50">
                                  +{activity.materials.length - 3} more
                                </Badge>
                              )}
                            </div>
                          </div>
                        )}
                      </div>
                    </Card>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmotionActivityBrowser;


import { ArrowLeft, Download, BookOpen, Video, Users, Heart, FileText, ExternalLink } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import FloatingElements from "@/components/FloatingElements";

const Resources = () => {
  const navigate = useNavigate();

  const parentResources = [
    {
      title: "Understanding Child Emotions",
      description: "A comprehensive guide to recognizing and responding to your child's emotional needs",
      type: "PDF Guide",
      icon: FileText,
      downloadable: true
    },
    {
      title: "Screen-Free Activity Ideas",
      description: "100+ creative activities to keep your child engaged without screens",
      type: "Activity Pack",
      icon: BookOpen,
      downloadable: true
    },
    {
      title: "Emotional Regulation Techniques",
      description: "Practical strategies for helping your child manage big emotions",
      type: "Video Series",
      icon: Video,
      downloadable: false
    },
    {
      title: "Building Emotional Vocabulary",
      description: "Tools and techniques to help your child express their feelings",
      type: "Printable Cards",
      icon: Heart,
      downloadable: true
    }
  ];

  const educatorResources = [
    {
      title: "Classroom Implementation Guide",
      description: "How to integrate WonderWizAI into your daily classroom routine",
      type: "Teaching Guide",
      icon: BookOpen,
      downloadable: true
    },
    {
      title: "Group Activity Adaptations",
      description: "Modify activities for different group sizes and classroom settings",
      type: "Activity Modifications",
      icon: Users,
      downloadable: true
    },
    {
      title: "Professional Development Workshop",
      description: "Training materials for educators on emotional intelligence",
      type: "Workshop Materials",
      icon: Video,
      downloadable: false
    },
    {
      title: "Student Progress Tracking",
      description: "Templates and tools for monitoring emotional development",
      type: "Assessment Tools",
      icon: FileText,
      downloadable: true
    }
  ];

  const ResourceCard = ({ resource }: { resource: typeof parentResources[0] }) => (
    <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg p-6 hover:shadow-xl transition-all duration-300">
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 bg-sky-blue/20 rounded-full flex items-center justify-center flex-shrink-0">
          <resource.icon className="w-6 h-6 text-sky-blue" />
        </div>
        <div className="flex-1">
          <h3 className="font-baloo font-semibold text-lg mb-2">{resource.title}</h3>
          <p className="font-poppins text-gray-600 text-sm mb-3">{resource.description}</p>
          <div className="flex items-center justify-between">
            <span className="text-xs bg-sage-green/20 text-sage-green px-2 py-1 rounded-full font-poppins">
              {resource.type}
            </span>
            <Button
              size="sm"
              variant="outline"
              className="font-poppins"
            >
              {resource.downloadable ? (
                <>
                  <Download className="w-4 h-4 mr-2" />
                  Download
                </>
              ) : (
                <>
                  <ExternalLink className="w-4 h-4 mr-2" />
                  View
                </>
              )}
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-baby-blue via-lavender-soft to-mint-soft relative overflow-hidden">
      <FloatingElements />
      
      {/* Header */}
      <header className="relative z-10 p-6 flex justify-between items-center">
        <Button 
          variant="ghost" 
          onClick={() => navigate("/")}
          className="font-poppins hover:bg-white/50"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Home
        </Button>
        <h1 className="text-xl font-baloo font-bold text-gray-800">Resources & Support</h1>
        <div className="w-16" />
      </header>

      <main className="relative z-10 px-6 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-baloo font-bold text-gray-800 mb-4">
              Tools to Support Your Journey
            </h2>
            <p className="font-poppins text-gray-600 max-w-2xl mx-auto">
              Downloadable guides, activity ideas, and professional resources to help you 
              make the most of WonderWizAI in your home or classroom.
            </p>
          </div>

          <Tabs defaultValue="parents" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-8">
              <TabsTrigger value="parents" className="font-poppins">
                <Users className="w-4 h-4 mr-2" />
                For Parents
              </TabsTrigger>
              <TabsTrigger value="educators" className="font-poppins">
                <BookOpen className="w-4 h-4 mr-2" />
                For Educators
              </TabsTrigger>
            </TabsList>

            <TabsContent value="parents">
              <div className="space-y-6">
                {parentResources.map((resource, index) => (
                  <ResourceCard key={index} resource={resource} />
                ))}
              </div>
            </TabsContent>

            <TabsContent value="educators">
              <div className="space-y-6">
                {educatorResources.map((resource, index) => (
                  <ResourceCard key={index} resource={resource} />
                ))}
              </div>
            </TabsContent>
          </Tabs>

          <div className="mt-12 text-center">
            <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg p-8">
              <h3 className="font-baloo font-semibold text-xl mb-4">Need More Support?</h3>
              <p className="font-poppins text-gray-600 mb-6">
                Join our community of caregivers and educators sharing tips, success stories, and support.
              </p>
              <div className="flex flex-wrap gap-4 justify-center">
                <Button className="bg-sky-blue hover:bg-sky-blue/90 text-white font-poppins">
                  Join Community
                </Button>
                <Button variant="outline" className="font-poppins">
                  Contact Support
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Resources;

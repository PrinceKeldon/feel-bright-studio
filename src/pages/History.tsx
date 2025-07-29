
import { useState } from "react";
import { ArrowLeft, Calendar, Heart } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import FloatingElements from "@/components/FloatingElements";
import Navigation from "@/components/Navigation";
import BreadcrumbNav from "@/components/ui/breadcrumb-nav";

const History = () => {
  const navigate = useNavigate();
  const [userRole] = useState<'child' | 'caregiver' | null>('child');
  const [isAuthenticated] = useState(false);

  const breadcrumbItems = [
    { label: "My Journey", path: "/history" }
  ];

  // Mock data for demonstration
  const mockHistory = [
    {
      id: 1,
      date: "Today",
      mood: "excited",
      activity: "Energy Dance Sculpture",
      completed: true
    },
    {
      id: 2,
      date: "Yesterday",
      mood: "sad",
      activity: "Comfort Cloud Fort",
      completed: true
    },
    {
      id: 3,
      date: "2 days ago",
      mood: "bored",
      activity: "Mystery Adventure Box",
      completed: false
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-baby-blue via-lavender-soft to-mint-soft relative overflow-hidden">
      <FloatingElements />
      
      <Navigation userRole={userRole} isAuthenticated={isAuthenticated} />

      <main className="relative z-10 px-6 py-8">
        <div className="max-w-3xl mx-auto">
          <BreadcrumbNav items={breadcrumbItems} />
          
          <div className="text-center mb-8">
            <h2 className="text-3xl font-baloo font-bold text-gray-800 mb-4">
              Look how much you've grown! 🌟
            </h2>
            <p className="font-poppins text-gray-600">
              Here are all the activities that helped you feel better
            </p>
          </div>

          <div className="space-y-6">
            {mockHistory.map((entry) => (
              <Card key={entry.id} className="bg-white/80 backdrop-blur-sm border-0 shadow-lg p-6 hover:shadow-xl transition-all duration-300">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-sky-blue/20 rounded-full flex items-center justify-center">
                      <Calendar className="w-6 h-6 text-sky-blue" />
                    </div>
                    <div>
                      <h3 className="font-baloo font-semibold text-lg">{entry.activity}</h3>
                      <p className="font-poppins text-sm text-gray-600">
                        {entry.date} • Feeling: {entry.mood}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center">
                    {entry.completed && <Heart className="w-5 h-5 text-coral-warm fill-current" />}
                  </div>
                </div>
              </Card>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Button 
              onClick={() => navigate("/mood-selector")}
              size="lg"
              className="bg-sky-blue hover:bg-sky-blue/90 text-white font-baloo text-xl px-8 py-4 rounded-full"
            >
              Try Another Activity!
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default History;

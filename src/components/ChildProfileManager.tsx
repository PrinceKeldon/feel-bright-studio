
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Plus, Users, Sparkles, Crown, Lock } from "lucide-react";
import { useChildProfiles, ChildProfile } from "@/hooks/useChildProfiles";
import { useSubscription } from "@/hooks/useSubscription";
import ChildProfileCard from "./ChildProfileCard";
import ProfileForm from "./ProfileForm";
import { useToast } from "@/components/ui/use-toast";
import { useNavigate } from "react-router-dom";

const ChildProfileManager = () => {
  const { profiles, loading, createProfile, updateProfile, deleteProfile } = useChildProfiles();
  const { subscription, subscriptionLimits, canCreateChildProfile, loading: subscriptionLoading } = useSubscription();
  const [selectedProfile, setSelectedProfile] = useState<ChildProfile | null>(null);
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isCreating, setIsCreating] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    avatar: ""
  });
  const { toast } = useToast();
  const navigate = useNavigate();

  const handleCreateProfile = async () => {
    if (formData.name && formData.age && formData.avatar) {
      if (!canCreateChildProfile(profiles.length)) {
        const maxProfiles = subscriptionLimits.maxChildProfiles === -1 ? 'unlimited' : subscriptionLimits.maxChildProfiles;
        toast({
          title: "Profile limit reached",
          description: `Your current plan allows up to ${maxProfiles} child profile${subscriptionLimits.maxChildProfiles === 1 ? '' : 's'}. Please upgrade to add more.`,
          variant: "destructive",
        });
        return;
      }

      setIsCreating(true);
      const { error } = await createProfile({
        name: formData.name,
        age: parseInt(formData.age),
        avatar: formData.avatar,
        favorite_activities: []
      });
      
      if (!error) {
        setFormData({ name: "", age: "", avatar: "" });
        setIsCreateDialogOpen(false);
        toast({
          title: "Profile created! ✨",
          description: `${formData.name}'s profile has been created successfully.`,
        });
      }
      setIsCreating(false);
    }
  };

  const handleEditProfile = async () => {
    if (selectedProfile && formData.name && formData.age && formData.avatar) {
      setIsUpdating(true);
      const { error } = await updateProfile(selectedProfile.id, {
        name: formData.name,
        age: parseInt(formData.age),
        avatar: formData.avatar
      });

      if (!error) {
        setSelectedProfile(null);
        setFormData({ name: "", age: "", avatar: "" });
        setIsEditDialogOpen(false);
        toast({
          title: "Profile updated! 🎉",
          description: "The profile has been updated successfully.",
        });
      }
      setIsUpdating(false);
    }
  };

  const handleDeleteProfile = async (id: string) => {
    const profileToDelete = profiles.find(p => p.id === id);
    await deleteProfile(id);
    if (profileToDelete) {
      toast({
        title: "Profile removed",
        description: `${profileToDelete.name}'s profile has been deleted.`,
        variant: "destructive",
      });
    }
  };

  const openEditDialog = (profile: ChildProfile) => {
    setSelectedProfile(profile);
    setFormData({
      name: profile.name,
      age: profile.age.toString(),
      avatar: profile.avatar
    });
    setIsEditDialogOpen(true);
  };

  const openCreateDialog = () => {
    if (!canCreateChildProfile(profiles.length)) {
      const maxProfiles = subscriptionLimits.maxChildProfiles === -1 ? 'unlimited' : subscriptionLimits.maxChildProfiles;
      toast({
        title: "Profile limit reached",
        description: `Your current plan allows up to ${maxProfiles} child profile${subscriptionLimits.maxChildProfiles === 1 ? '' : 's'}. Please upgrade to add more.`,
        variant: "destructive",
      });
      return;
    }
    setFormData({ name: "", age: "", avatar: "" });
    setIsCreateDialogOpen(true);
  };

  if (loading || subscriptionLoading) {
    return (
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-48 mb-2"></div>
            <div className="h-4 bg-gray-200 rounded w-64"></div>
          </div>
          <div className="animate-pulse">
            <div className="h-10 bg-gray-200 rounded w-32"></div>
          </div>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="animate-pulse">
              <div className="bg-gray-200 rounded-lg h-80"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  const canAddMore = canCreateChildProfile(profiles.length);
  const tierName = subscription?.tier === 'wonder' ? 'Wonder' : subscription?.tier === 'wonder_plus' ? 'Wonder+' : 'Free';
  const isUnlimited = subscriptionLimits.maxChildProfiles === -1;

  return (
    <div className="space-y-6">
      {/* Enhanced Header with Subscription Info */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <Users className="w-8 h-8 text-sky-blue" />
            <h3 className="text-3xl font-baloo font-bold text-gray-800">
              Child Profiles
            </h3>
            <Sparkles className="w-6 h-6 text-sunshine-yellow" />
            {subscription?.tier !== 'free' && (
              <div className="flex items-center gap-1 bg-gradient-to-r from-coral-warm to-sunshine-yellow text-white px-3 py-1 rounded-full text-sm font-baloo">
                <Crown className="w-4 h-4" />
                {tierName}
              </div>
            )}
          </div>
          <div className="space-y-1">
            <p className="font-poppins text-gray-600">
              {profiles.length === 0 
                ? "Create your first child profile to get started with personalized activities"
                : isUnlimited 
                  ? `Managing ${profiles.length} child profile${profiles.length !== 1 ? 's' : ''} (unlimited)`
                  : `Managing ${profiles.length} of ${subscriptionLimits.maxChildProfiles} child profile${subscriptionLimits.maxChildProfiles !== 1 ? 's' : ''}`
              }
            </p>
            {subscription?.tier === 'free' && profiles.length > 0 && (
              <p className="font-poppins text-sm text-coral-warm flex items-center gap-1">
                <Lock className="w-3 h-3" />
                Upgrade to Wonder to manage up to 5 child profiles, or Wonder+ for unlimited profiles
              </p>
            )}
          </div>
        </div>
        
        <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
          <DialogTrigger asChild>
            <Button 
              onClick={openCreateDialog}
              size="lg"
              disabled={!canAddMore}
              className={`${canAddMore 
                ? 'bg-sky-blue hover:bg-sky-blue/90' 
                : 'bg-gray-300 cursor-not-allowed'
              } shadow-lg hover:shadow-xl transition-all duration-300 font-baloo text-lg px-6 py-3`}
            >
              <Plus className="w-5 h-5 mr-2" />
              {canAddMore ? 'Add New Child' : 'Limit Reached'}
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle className="font-baloo text-2xl text-gray-800 flex items-center gap-2">
                <Sparkles className="w-6 h-6 text-sunshine-yellow" />
                Create New Child Profile
              </DialogTitle>
            </DialogHeader>
            <ProfileForm 
              formData={formData}
              setFormData={setFormData}
              onSubmit={handleCreateProfile} 
              submitLabel={isCreating ? "Creating Profile..." : "Create Profile"} 
            />
          </DialogContent>
        </Dialog>
      </div>

      {/* Profiles Grid */}
      {profiles.length > 0 ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {profiles.map(profile => (
            <ChildProfileCard
              key={profile.id}
              profile={profile}
              onEdit={openEditDialog}
              onDelete={handleDeleteProfile}
            />
          ))}
        </div>
      ) : (
        /* Empty State */
        <div className="text-center py-12">
          <div className="w-32 h-32 mx-auto mb-6 bg-gradient-to-br from-sky-blue/20 to-sunshine-yellow/20 rounded-full flex items-center justify-center">
            <Users className="w-16 h-16 text-gray-400" />
          </div>
          <h4 className="text-2xl font-baloo font-bold text-gray-800 mb-3">
            No child profiles yet
          </h4>
          <p className="font-poppins text-gray-600 mb-6 max-w-md mx-auto">
            Create your first child profile to start tracking moods, saving favorite activities, and getting personalized insights.
          </p>
          <Button 
            onClick={openCreateDialog}
            size="lg"
            className="bg-coral-warm hover:bg-coral-warm/90 text-white font-baloo text-xl px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
          >
            <Plus className="w-6 h-6 mr-2" />
            Create Your First Profile 🎉
          </Button>
        </div>
      )}

      {/* Edit Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="font-baloo text-2xl text-gray-800 flex items-center gap-2">
              <Sparkles className="w-6 h-6 text-sunshine-yellow" />
              Edit Child Profile
            </DialogTitle>
          </DialogHeader>
          <ProfileForm 
            formData={formData}
            setFormData={setFormData}
            onSubmit={handleEditProfile} 
            submitLabel={isUpdating ? "Updating Profile..." : "Update Profile"} 
          />
        </DialogContent>
      </Dialog>

      {/* Subscription Tips & Upgrade Prompt */}
      {profiles.length > 0 && (
        <div className="bg-gradient-to-r from-mint-soft/20 to-lavender-soft/20 p-6 rounded-xl border border-mint-soft/30">
          <h4 className="font-baloo font-semibold text-lg mb-3 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-sunshine-yellow" />
            {subscription?.tier === 'free' ? 'Unlock More Features' : 'Profile Tips'}
          </h4>
          <div className="grid md:grid-cols-2 gap-4 text-sm font-poppins text-gray-700">
            {subscription?.tier === 'free' ? (
              <>
                <div className="flex items-start gap-2">
                  <Lock className="w-4 h-4 text-coral-warm mt-0.5" />
                  <span>Upgrade to Wonder to manage up to 5 child profiles</span>
                </div>
                <div className="flex items-start gap-2">
                  <Lock className="w-4 h-4 text-coral-warm mt-0.5" />
                  <span>Get unlimited daily prompts and activities</span>
                </div>
                <div className="flex items-start gap-2">
                  <Lock className="w-4 h-4 text-coral-warm mt-0.5" />
                  <span>Access advanced analytics and insights</span>
                </div>
                <div className="flex items-start gap-2">
                  <Lock className="w-4 h-4 text-coral-warm mt-0.5" />
                  <span>Export detailed reports and activity cards</span>
                </div>
              </>
            ) : (
              <>
                <div className="flex items-start gap-2">
                  <span className="text-coral-warm">💭</span>
                  <span>Regular mood tracking helps identify patterns and triggers</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-sky-blue">📊</span>
                  <span>View detailed analytics to understand emotional growth</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-sunshine-yellow">⭐</span>
                  <span>Save favorite activities for quick access later</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-sage-green">🎯</span>
                  <span>Age-based filtering ensures appropriate content</span>
                </div>
              </>
            )}
          </div>
          {subscription?.tier === 'free' && (
            <div className="flex gap-3 mt-4">
              <Button 
                onClick={() => navigate('/pricing')}
                className="bg-coral-warm hover:bg-coral-warm/90 text-white font-baloo"
              >
                <Crown className="w-4 h-4 mr-2" />
                Wonder - $4.99/month
              </Button>
              <Button 
                onClick={() => navigate('/pricing')}
                className="bg-sky-blue hover:bg-sky-blue/90 text-white font-baloo"
              >
                <Crown className="w-4 h-4 mr-2" />
                Wonder+ - $9.99/month
              </Button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default ChildProfileManager;


import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Plus } from "lucide-react";
import { useChildProfiles, ChildProfile } from "@/hooks/useChildProfiles";
import ChildProfileCard from "./ChildProfileCard";
import ProfileForm from "./ProfileForm";

const ChildProfileManager = () => {
  const { profiles, loading, createProfile, updateProfile, deleteProfile } = useChildProfiles();
  const [selectedProfile, setSelectedProfile] = useState<ChildProfile | null>(null);
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    avatar: ""
  });

  const handleCreateProfile = async () => {
    if (formData.name && formData.age && formData.avatar) {
      const { error } = await createProfile({
        name: formData.name,
        age: parseInt(formData.age),
        avatar: formData.avatar,
        favorite_activities: []
      });
      
      if (!error) {
        setFormData({ name: "", age: "", avatar: "" });
        setIsCreateDialogOpen(false);
      }
    }
  };

  const handleEditProfile = async () => {
    if (selectedProfile && formData.name && formData.age && formData.avatar) {
      const { error } = await updateProfile(selectedProfile.id, {
        name: formData.name,
        age: parseInt(formData.age),
        avatar: formData.avatar
      });

      if (!error) {
        setSelectedProfile(null);
        setFormData({ name: "", age: "", avatar: "" });
        setIsEditDialogOpen(false);
      }
    }
  };

  const handleDeleteProfile = async (id: string) => {
    await deleteProfile(id);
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

  if (loading) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-sky-blue"></div>
        <span className="ml-2 font-poppins text-gray-600">Loading profiles...</span>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-2xl font-baloo font-bold text-gray-800">Child Profiles</h3>
        <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-sky-blue hover:bg-sky-blue/90">
              <Plus className="w-4 h-4 mr-2" />
              Add Child
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create New Child Profile</DialogTitle>
            </DialogHeader>
            <ProfileForm 
              formData={formData}
              setFormData={setFormData}
              onSubmit={handleCreateProfile} 
              submitLabel="Create Profile" 
            />
          </DialogContent>
        </Dialog>
      </div>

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

      {/* Edit Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Child Profile</DialogTitle>
          </DialogHeader>
          <ProfileForm 
            formData={formData}
            setFormData={setFormData}
            onSubmit={handleEditProfile} 
            submitLabel="Update Profile" 
          />
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default ChildProfileManager;

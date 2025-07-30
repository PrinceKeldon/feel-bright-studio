
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Plus, Edit, Trash2 } from "lucide-react";
import { useChildProfiles, ChildProfile } from "@/hooks/useChildProfiles";

const avatarOptions = [
  { id: "bear", label: "Bear", icon: "🐻" },
  { id: "cat", label: "Cat", icon: "🐱" },
  { id: "dog", label: "Dog", icon: "🐶" },
  { id: "rabbit", label: "Rabbit", icon: "🐰" },
  { id: "fox", label: "Fox", icon: "🦊" },
  { id: "owl", label: "Owl", icon: "🦉" },
  { id: "lion", label: "Lion", icon: "🦁" },
  { id: "panda", label: "Panda", icon: "🐼" },
];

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

  const getAvatarIcon = (avatarId: string) => {
    const avatar = avatarOptions.find(a => a.id === avatarId);
    return avatar ? avatar.icon : "🧸";
  };

  const getAgeGroup = (age: number) => {
    if (age >= 5 && age <= 7) return "Early Elementary";
    if (age >= 8 && age <= 10) return "Late Elementary";
    return "Other";
  };

  const ProfileForm = ({ onSubmit, submitLabel }: { onSubmit: () => void; submitLabel: string }) => (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="name">Child's Name</Label>
        <Input
          id="name"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          placeholder="Enter child's name"
        />
      </div>
      
      <div className="space-y-2">
        <Label htmlFor="age">Age</Label>
        <Select value={formData.age} onValueChange={(value) => setFormData({ ...formData, age: value })}>
          <SelectTrigger>
            <SelectValue placeholder="Select age" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="5">5 years old</SelectItem>
            <SelectItem value="6">6 years old</SelectItem>
            <SelectItem value="7">7 years old</SelectItem>
            <SelectItem value="8">8 years old</SelectItem>
            <SelectItem value="9">9 years old</SelectItem>
            <SelectItem value="10">10 years old</SelectItem>
          </SelectContent>
        </Select>
      </div>
      
      <div className="space-y-2">
        <Label>Choose Avatar</Label>
        <div className="grid grid-cols-4 gap-2">
          {avatarOptions.map(avatar => (
            <Button
              key={avatar.id}
              variant={formData.avatar === avatar.id ? "default" : "outline"}
              className="aspect-square text-2xl"
              onClick={() => setFormData({ ...formData, avatar: avatar.id })}
            >
              {avatar.icon}
            </Button>
          ))}
        </div>
      </div>
      
      <Button onClick={onSubmit} className="w-full bg-sky-blue hover:bg-sky-blue/90">
        {submitLabel}
      </Button>
    </div>
  );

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
            <ProfileForm onSubmit={handleCreateProfile} submitLabel="Create Profile" />
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {profiles.map(profile => (
          <Card key={profile.id} className="bg-white/80 backdrop-blur-sm border-0 shadow-lg p-6">
            <div className="flex items-center gap-4 mb-4">
              <Avatar className="w-16 h-16">
                <AvatarFallback className="text-2xl bg-sky-blue/20">
                  {getAvatarIcon(profile.avatar)}
                </AvatarFallback>
              </Avatar>
              <div>
                <h4 className="font-baloo font-semibold text-lg">{profile.name}</h4>
                <p className="text-sm text-gray-600 font-poppins">{profile.age} years old</p>
                <p className="text-xs text-gray-500 font-poppins">{getAgeGroup(profile.age)}</p>
              </div>
            </div>
            
            <div className="mb-4">
              <p className="text-sm font-poppins text-gray-600">
                Favorite Activities: {profile.favorite_activities?.length || 0}
              </p>
            </div>
            
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => openEditDialog(profile)}
                className="flex-1"
              >
                <Edit className="w-4 h-4 mr-2" />
                Edit
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleDeleteProfile(profile.id)}
                className="text-red-600 hover:text-red-700"
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
          </Card>
        ))}
      </div>

      {/* Edit Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Child Profile</DialogTitle>
          </DialogHeader>
          <ProfileForm onSubmit={handleEditProfile} submitLabel="Update Profile" />
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default ChildProfileManager;

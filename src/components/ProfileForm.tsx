
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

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

interface ProfileFormProps {
  formData: {
    name: string;
    age: string;
    avatar: string;
  };
  setFormData: (data: { name: string; age: string; avatar: string; }) => void;
  onSubmit: () => void;
  submitLabel: string;
}

const ProfileForm = ({ formData, setFormData, onSubmit, submitLabel }: ProfileFormProps) => {
  const [hoveredAvatar, setHoveredAvatar] = useState<string | null>(null);
  
  const isFormValid = formData.name.trim() && formData.age && formData.avatar;

  return (
    <div className="space-y-6">
      {/* Profile Preview */}
      {formData.avatar && (
        <div className="text-center">
          <div className="w-24 h-24 mx-auto bg-gradient-to-br from-sky-blue/20 to-sunshine-yellow/20 rounded-full flex items-center justify-center text-4xl mb-3 shadow-lg">
            {avatarOptions.find(a => a.id === formData.avatar)?.icon || "🧸"}
          </div>
          {formData.name && (
            <p className="font-baloo font-semibold text-lg text-gray-800">
              {formData.name}
            </p>
          )}
          {formData.age && (
            <p className="font-poppins text-sm text-gray-600">
              {formData.age} years old
            </p>
          )}
        </div>
      )}

      <div className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="name" className="font-baloo font-semibold text-gray-700">Child's Name</Label>
          <Input
            id="name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="Enter child's name"
            className="font-poppins border-2 focus:border-sky-blue transition-colors"
          />
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="age" className="font-baloo font-semibold text-gray-700">Age</Label>
          <Select value={formData.age} onValueChange={(value) => setFormData({ ...formData, age: value })}>
            <SelectTrigger className="border-2 focus:border-sky-blue transition-colors">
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
        
        <div className="space-y-3">
          <Label className="font-baloo font-semibold text-gray-700">Choose Avatar</Label>
          <div className="grid grid-cols-4 gap-3">
            {avatarOptions.map(avatar => (
              <Button
                key={avatar.id}
                variant={formData.avatar === avatar.id ? "default" : "outline"}
                className={`aspect-square text-3xl h-auto p-4 transition-all duration-300 transform hover:scale-110 hover:shadow-lg ${
                  formData.avatar === avatar.id 
                    ? 'bg-sky-blue hover:bg-sky-blue/90 border-sky-blue shadow-lg scale-105' 
                    : 'border-2 hover:border-sky-blue/50 bg-white/80'
                } ${
                  hoveredAvatar === avatar.id ? 'animate-pulse' : ''
                }`}
                onClick={() => setFormData({ ...formData, avatar: avatar.id })}
                onMouseEnter={() => setHoveredAvatar(avatar.id)}
                onMouseLeave={() => setHoveredAvatar(null)}
              >
                <div className="flex flex-col items-center space-y-1">
                  <span className="text-2xl">{avatar.icon}</span>
                  <span className="text-xs font-poppins font-medium">
                    {avatar.label}
                  </span>
                </div>
              </Button>
            ))}
          </div>
          {formData.avatar && (
            <p className="text-sm font-poppins text-gray-600 text-center animate-fade-in">
              Great choice! {avatarOptions.find(a => a.id === formData.avatar)?.label} will be {formData.name || "your child"}'s buddy! 🎉
            </p>
          )}
        </div>
        
        <Button 
          onClick={onSubmit} 
          disabled={!isFormValid}
          className={`w-full font-baloo text-lg py-3 transition-all duration-300 ${
            isFormValid 
              ? 'bg-sky-blue hover:bg-sky-blue/90 shadow-lg hover:shadow-xl transform hover:-translate-y-1' 
              : 'bg-gray-300 cursor-not-allowed'
          }`}
        >
          {submitLabel} ✨
        </Button>
      </div>
    </div>
  );
};

export default ProfileForm;

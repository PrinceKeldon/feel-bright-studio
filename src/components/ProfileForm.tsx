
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
  return (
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
};

export default ProfileForm;

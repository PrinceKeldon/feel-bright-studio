
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Star, Save, Edit, Trash2 } from 'lucide-react';

interface CaregiverNote {
  id: string;
  activity_id: string;
  child_profile_id: string;
  note_text: string;
  effectiveness_rating: number;
  created_at: string;
}

interface CaregiverNotesProps {
  activityId: string;
  childProfileId: string;
  existingNotes?: CaregiverNote[];
  onSaveNote: (noteText: string, rating: number) => Promise<void>;
  onUpdateNote: (noteId: string, noteText: string, rating: number) => Promise<void>;
  onDeleteNote: (noteId: string) => Promise<void>;
}

const CaregiverNotes = ({ 
  activityId, 
  childProfileId, 
  existingNotes = [],
  onSaveNote,
  onUpdateNote,
  onDeleteNote 
}: CaregiverNotesProps) => {
  const [newNote, setNewNote] = useState('');
  const [newRating, setNewRating] = useState(3);
  const [editingNote, setEditingNote] = useState<string | null>(null);
  const [editText, setEditText] = useState('');
  const [editRating, setEditRating] = useState(3);
  const [saving, setSaving] = useState(false);

  const handleSaveNewNote = async () => {
    if (!newNote.trim()) return;
    
    setSaving(true);
    try {
      await onSaveNote(newNote, newRating);
      setNewNote('');
      setNewRating(3);
    } finally {
      setSaving(false);
    }
  };

  const handleUpdateNote = async (noteId: string) => {
    if (!editText.trim()) return;
    
    setSaving(true);
    try {
      await onUpdateNote(noteId, editText, editRating);
      setEditingNote(null);
      setEditText('');
      setEditRating(3);
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteNote = async (noteId: string) => {
    try {
      await onDeleteNote(noteId);
    } catch (error) {
      // Error is already handled in the hook
    }
  };

  const startEditing = (note: CaregiverNote) => {
    setEditingNote(note.id);
    setEditText(note.note_text);
    setEditRating(note.effectiveness_rating);
  };

  const renderStarRating = (rating: number, onRatingChange?: (rating: number) => void) => {
    return (
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`w-4 h-4 cursor-pointer ${
              star <= rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'
            }`}
            onClick={() => onRatingChange?.(star)}
          />
        ))}
      </div>
    );
  };

  return (
    <Card className="p-4 bg-blue-50 border-blue-200">
      <h3 className="font-baloo font-semibold text-lg mb-4 text-gray-800">
        📝 Caregiver Notes & Observations
      </h3>

      {/* Add new note */}
      <div className="mb-6 space-y-3">
        <Textarea
          placeholder="How did this activity work for your child? Any observations or adaptations made?"
          value={newNote}
          onChange={(e) => setNewNote(e.target.value)}
          className="min-h-[80px]"
        />
        
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-sm font-poppins text-gray-600">Effectiveness:</span>
            {renderStarRating(newRating, setNewRating)}
          </div>
          
          <Button
            onClick={handleSaveNewNote}
            disabled={!newNote.trim() || saving}
            size="sm"
            className="bg-sky-blue hover:bg-sky-blue/90"
          >
            <Save className="w-4 h-4 mr-1" />
            {saving ? 'Saving...' : 'Save Note'}
          </Button>
        </div>
      </div>

      {/* Existing notes */}
      {existingNotes.length > 0 && (
        <div className="space-y-3">
          <h4 className="font-poppins font-semibold text-gray-700">Previous Notes:</h4>
          
          {existingNotes.map((note) => (
            <div key={note.id} className="bg-white rounded-lg p-3 border border-gray-200">
              {editingNote === note.id ? (
                <div className="space-y-3">
                  <Textarea
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                    className="min-h-[60px]"
                  />
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-sm">Effectiveness:</span>
                      {renderStarRating(editRating, setEditRating)}
                    </div>
                    <div className="flex gap-2">
                      <Button
                        onClick={() => handleUpdateNote(note.id)}
                        size="sm"
                        disabled={saving}
                      >
                        Save
                      </Button>
                      <Button
                        onClick={() => setEditingNote(null)}
                        variant="outline"
                        size="sm"
                      >
                        Cancel
                      </Button>
                    </div>
                  </div>
                </div>
              ) : (
                <div>
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-2">
                      {renderStarRating(note.effectiveness_rating)}
                      <Badge variant="outline" className="text-xs">
                        {new Date(note.created_at).toLocaleDateString()}
                      </Badge>
                    </div>
                    <div className="flex gap-1">
                      <Button
                        onClick={() => startEditing(note)}
                        variant="ghost"
                        size="sm"
                      >
                        <Edit className="w-3 h-3" />
                      </Button>
                      <Button
                        onClick={() => handleDeleteNote(note.id)}
                        variant="ghost"
                        size="sm"
                        className="text-red-600 hover:text-red-700"
                      >
                        <Trash2 className="w-3 h-3" />
                      </Button>
                    </div>
                  </div>
                  <p className="text-sm text-gray-700 font-poppins">{note.note_text}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </Card>
  );
};

export default CaregiverNotes;


import { z } from 'zod';

// Sanitize HTML input to prevent XSS
export const sanitizeInput = (input: string): string => {
  return input
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;')
    .replace(/\//g, '&#x2F;');
};

// Validate and sanitize text input
export const validateAndSanitizeText = (input: string, maxLength: number = 1000): string => {
  const trimmed = input.trim();
  if (trimmed.length > maxLength) {
    throw new Error(`Input exceeds maximum length of ${maxLength} characters`);
  }
  return sanitizeInput(trimmed);
};

// Validation schemas
export const childProfileSchema = z.object({
  name: z.string().min(1, 'Name is required').max(100, 'Name too long'),
  age: z.number().min(1, 'Age must be at least 1').max(18, 'Age must be 18 or less'),
  avatar: z.string().min(1, 'Avatar is required'),
  favorite_activities: z.array(z.string()).optional()
});

export const moodLogSchema = z.object({
  child_profile_id: z.string().uuid('Invalid profile ID'),
  mood: z.string().min(1, 'Mood is required').max(50, 'Mood name too long'),
  sub_mood: z.string().max(100, 'Sub-mood name too long').optional(),
  intensity: z.number().min(1).max(10).optional(),
  notes: z.string().max(1000, 'Notes too long').optional()
});

export const caregiverNoteSchema = z.object({
  activity_id: z.string().min(1, 'Activity ID is required'),
  child_profile_id: z.string().uuid('Invalid profile ID'),
  note_text: z.string().min(1, 'Note text is required').max(2000, 'Note too long'),
  effectiveness_rating: z.number().min(1).max(5)
});

// Rate limiting helper (client-side basic implementation)
export const createRateLimiter = (maxAttempts: number, windowMs: number) => {
  const attempts = new Map<string, { count: number; resetTime: number }>();
  
  return (key: string): boolean => {
    const now = Date.now();
    const record = attempts.get(key);
    
    if (!record || now > record.resetTime) {
      attempts.set(key, { count: 1, resetTime: now + windowMs });
      return true;
    }
    
    if (record.count >= maxAttempts) {
      return false;
    }
    
    record.count++;
    return true;
  };
};

// Email validation
export const isValidEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

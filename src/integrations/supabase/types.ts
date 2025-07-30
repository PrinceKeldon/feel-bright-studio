export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instanciate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "12.2.12 (cd3cf9e)"
  }
  public: {
    Tables: {
      activities: {
        Row: {
          age_max: number
          age_min: number
          categories: Json
          created_at: string
          description: string
          difficulty_level: number
          duration_minutes: number
          emotional_goal: string | null
          id: string
          image: string | null
          indoor: boolean
          material_alternatives: Json | null
          materials: Json
          mood: string
          outdoor: boolean
          steps: Json
          sub_mood: string | null
          supportive_messages: Json | null
          tags: Json
          title: string
          updated_at: string
        }
        Insert: {
          age_max?: number
          age_min?: number
          categories?: Json
          created_at?: string
          description: string
          difficulty_level?: number
          duration_minutes?: number
          emotional_goal?: string | null
          id?: string
          image?: string | null
          indoor?: boolean
          material_alternatives?: Json | null
          materials?: Json
          mood: string
          outdoor?: boolean
          steps?: Json
          sub_mood?: string | null
          supportive_messages?: Json | null
          tags?: Json
          title: string
          updated_at?: string
        }
        Update: {
          age_max?: number
          age_min?: number
          categories?: Json
          created_at?: string
          description?: string
          difficulty_level?: number
          duration_minutes?: number
          emotional_goal?: string | null
          id?: string
          image?: string | null
          indoor?: boolean
          material_alternatives?: Json | null
          materials?: Json
          mood?: string
          outdoor?: boolean
          steps?: Json
          sub_mood?: string | null
          supportive_messages?: Json | null
          tags?: Json
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      activity_history: {
        Row: {
          activity_id: string
          activity_title: string
          child_profile_id: string
          completed: boolean | null
          created_at: string | null
          duration_minutes: number | null
          id: string
          mood_context: string | null
          notes: string | null
          rating: number | null
        }
        Insert: {
          activity_id: string
          activity_title: string
          child_profile_id: string
          completed?: boolean | null
          created_at?: string | null
          duration_minutes?: number | null
          id?: string
          mood_context?: string | null
          notes?: string | null
          rating?: number | null
        }
        Update: {
          activity_id?: string
          activity_title?: string
          child_profile_id?: string
          completed?: boolean | null
          created_at?: string | null
          duration_minutes?: number | null
          id?: string
          mood_context?: string | null
          notes?: string | null
          rating?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "activity_history_child_profile_id_fkey"
            columns: ["child_profile_id"]
            isOneToOne: false
            referencedRelation: "child_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      caregiver_notes: {
        Row: {
          activity_id: string
          caregiver_id: string
          child_profile_id: string
          created_at: string
          effectiveness_rating: number
          id: string
          note_text: string
          updated_at: string
        }
        Insert: {
          activity_id: string
          caregiver_id: string
          child_profile_id: string
          created_at?: string
          effectiveness_rating: number
          id?: string
          note_text: string
          updated_at?: string
        }
        Update: {
          activity_id?: string
          caregiver_id?: string
          child_profile_id?: string
          created_at?: string
          effectiveness_rating?: number
          id?: string
          note_text?: string
          updated_at?: string
        }
        Relationships: []
      }
      child_profiles: {
        Row: {
          age: number
          avatar: string
          caregiver_id: string
          created_at: string | null
          favorite_activities: string[] | null
          id: string
          name: string
          updated_at: string | null
        }
        Insert: {
          age: number
          avatar: string
          caregiver_id: string
          created_at?: string | null
          favorite_activities?: string[] | null
          id?: string
          name: string
          updated_at?: string | null
        }
        Update: {
          age?: number
          avatar?: string
          caregiver_id?: string
          created_at?: string | null
          favorite_activities?: string[] | null
          id?: string
          name?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "child_profiles_caregiver_id_fkey"
            columns: ["caregiver_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      favorites: {
        Row: {
          activity_id: string
          child_profile_id: string
          created_at: string | null
          id: string
        }
        Insert: {
          activity_id: string
          child_profile_id: string
          created_at?: string | null
          id?: string
        }
        Update: {
          activity_id?: string
          child_profile_id?: string
          created_at?: string | null
          id?: string
        }
        Relationships: [
          {
            foreignKeyName: "favorites_child_profile_id_fkey"
            columns: ["child_profile_id"]
            isOneToOne: false
            referencedRelation: "child_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      mood_logs: {
        Row: {
          child_profile_id: string
          created_at: string | null
          id: string
          intensity: number | null
          mood: string
          notes: string | null
          sub_mood: string | null
        }
        Insert: {
          child_profile_id: string
          created_at?: string | null
          id?: string
          intensity?: number | null
          mood: string
          notes?: string | null
          sub_mood?: string | null
        }
        Update: {
          child_profile_id?: string
          created_at?: string | null
          id?: string
          intensity?: number | null
          mood?: string
          notes?: string | null
          sub_mood?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "mood_logs_child_profile_id_fkey"
            columns: ["child_profile_id"]
            isOneToOne: false
            referencedRelation: "child_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          created_at: string | null
          email: string
          full_name: string | null
          id: string
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          email: string
          full_name?: string | null
          id: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          email?: string
          full_name?: string | null
          id?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      usage_tracking: {
        Row: {
          created_at: string
          date: string
          id: string
          mood_logs_created: number
          prompts_used: number
          updated_at: string
          user_id: string
        }
        Insert: {
          created_at?: string
          date?: string
          id?: string
          mood_logs_created?: number
          prompts_used?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          date?: string
          id?: string
          mood_logs_created?: number
          prompts_used?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_subscriptions: {
        Row: {
          created_at: string
          current_period_end: string | null
          current_period_start: string | null
          id: string
          is_trial: boolean
          status: string
          stripe_customer_id: string | null
          stripe_subscription_id: string | null
          tier: Database["public"]["Enums"]["subscription_tier"]
          trial_end: string | null
          trial_start: string | null
          updated_at: string
          user_id: string
        }
        Insert: {
          created_at?: string
          current_period_end?: string | null
          current_period_start?: string | null
          id?: string
          is_trial?: boolean
          status?: string
          stripe_customer_id?: string | null
          stripe_subscription_id?: string | null
          tier?: Database["public"]["Enums"]["subscription_tier"]
          trial_end?: string | null
          trial_start?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          current_period_end?: string | null
          current_period_start?: string | null
          id?: string
          is_trial?: boolean
          status?: string
          stripe_customer_id?: string | null
          stripe_subscription_id?: string | null
          tier?: Database["public"]["Enums"]["subscription_tier"]
          trial_end?: string | null
          trial_start?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      get_or_create_usage: {
        Args: { p_user_id: string }
        Returns: string
      }
      increment_mood_log_usage: {
        Args: { p_user_id: string }
        Returns: boolean
      }
      increment_prompt_usage: {
        Args: { p_user_id: string }
        Returns: boolean
      }
    }
    Enums: {
      subscription_tier: "free" | "wonder" | "wonder_plus"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      subscription_tier: ["free", "wonder", "wonder_plus"],
    },
  },
} as const

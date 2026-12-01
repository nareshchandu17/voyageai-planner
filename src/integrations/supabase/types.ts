export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.4"
  }
  public: {
    Tables: {
      bookings: {
        Row: {
          created_at: string
          email: string
          id: string
          message: string | null
          name: string
          preferred_date: string
          status: string
          tour_duration: string | null
          tour_price: string | null
          tour_title: string
          travelers: number
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          message?: string | null
          name: string
          preferred_date: string
          status?: string
          tour_duration?: string | null
          tour_price?: string | null
          tour_title: string
          travelers?: number
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          message?: string | null
          name?: string
          preferred_date?: string
          status?: string
          tour_duration?: string | null
          tour_price?: string | null
          tour_title?: string
          travelers?: number
          updated_at?: string
          user_id?: string | null
        }
        Relationships: []
      }
      notification_inbox: {
        Row: {
          body: string
          created_at: string
          dedupe_key: string
          href: string | null
          id: string
          kind: string
          read_at: string | null
          title: string
          trip_id: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          body?: string
          created_at?: string
          dedupe_key: string
          href?: string | null
          id?: string
          kind: string
          read_at?: string | null
          title: string
          trip_id?: string | null
          user_id: string
        }
        Update: {
          body?: string
          created_at?: string
          dedupe_key?: string
          href?: string | null
          id?: string
          kind?: string
          read_at?: string | null
          title?: string
          trip_id?: string | null
          user_id?: string
        }
        Relationships: []
      }
      notification_preferences: {
        Row: {
          booking_reminders_enabled: boolean
          last_booking_reminder_date: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          booking_reminders_enabled?: boolean
          last_booking_reminder_date?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          booking_reminders_enabled?: boolean
          last_booking_reminder_date?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      place_image_cache: {
        Row: {
          alt_text: string | null
          created_at: string
          credit: string | null
          credit_link: string | null
          fetched_at: string
          image_url: string
          last_used_at: string
          query_key: string
          relevance_score: number
          search_query: string
          small_url: string | null
          source: string
          thumb_url: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          alt_text?: string | null
          created_at?: string
          credit?: string | null
          credit_link?: string | null
          fetched_at?: string
          image_url: string
          last_used_at?: string
          query_key: string
          relevance_score?: number
          search_query: string
          small_url?: string | null
          source: string
          thumb_url?: string | null
          updated_at?: string
        }
        Update: {
          alt_text?: string | null
          created_at?: string
          credit?: string | null
          credit_link?: string | null
          fetched_at?: string
          image_url?: string
          last_used_at?: string
          query_key?: string
          relevance_score?: number
          search_query?: string
          small_url?: string | null
          source?: string
          thumb_url?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      traveler_profiles: {
        Row: {
          average_rating: number | null
          created_at: string
          cuisine_preferences: string[] | null
          energy_tolerance: number | null
          id: string
          pace_preference: string | null
          past_patterns: Json | null
          travel_style: string[] | null
          trip_count: number | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          average_rating?: number | null
          created_at?: string
          cuisine_preferences?: string[] | null
          energy_tolerance?: number | null
          id?: string
          pace_preference?: string | null
          past_patterns?: Json | null
          travel_style?: string[] | null
          trip_count?: number | null
          updated_at?: string
          user_id: string
        }
        Update: {
          average_rating?: number | null
          created_at?: string
          cuisine_preferences?: string[] | null
          energy_tolerance?: number | null
          id?: string
          pace_preference?: string | null
          past_patterns?: Json | null
          travel_style?: string[] | null
          trip_count?: number | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      trip_memories: {
        Row: {
          content: string | null
          created_at: string
          id: string
          image_url: string | null
          title: string | null
          trip_id: string
          type: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          content?: string | null
          created_at?: string
          id?: string
          image_url?: string | null
          title?: string | null
          trip_id: string
          type?: string
          user_id: string
        }
        Update: {
          content?: string | null
          created_at?: string
          id?: string
          image_url?: string | null
          title?: string | null
          trip_id?: string
          type?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "trip_memories_trip_id_fkey"
            columns: ["trip_id"]
            isOneToOne: false
            referencedRelation: "trips"
            referencedColumns: ["id"]
          },
        ]
      }
      trip_messages: {
        Row: {
          content: string
          created_at: string
          id: string
          sender_name: string
          trip_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string
          id?: string
          sender_name: string
          trip_id: string
          user_id: string
        }
        Update: {
          content?: string
          created_at?: string
          id?: string
          sender_name?: string
          trip_id?: string
          user_id?: string
        }
        Relationships: []
      }
      trip_place_votes: {
        Row: {
          created_at: string
          day_num: number | null
          id: string
          place_key: string
          place_name: string
          trip_id: string
          updated_at: string
          vote: number
          voter_id: string
          voter_name: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          day_num?: number | null
          id?: string
          place_key: string
          place_name: string
          trip_id: string
          updated_at?: string
          vote: number
          voter_id: string
          voter_name: string
        }
        Update: {
          created_at?: string
          day_num?: number | null
          id?: string
          place_key?: string
          place_name?: string
          trip_id?: string
          updated_at?: string
          vote?: number
          voter_id?: string
          voter_name?: string
        }
        Relationships: []
      }
      trip_travelers: {
        Row: {
          compatibility_score: number | null
          created_at: string
          id: string
          name: string
          preferences: Json | null
          trip_id: string
        }
        ComputedFields: never
        Insert: {
          compatibility_score?: number | null
          created_at?: string
          id?: string
          name: string
          preferences?: Json | null
          trip_id: string
        }
        Update: {
          compatibility_score?: number | null
          created_at?: string
          id?: string
          name?: string
          preferences?: Json | null
          trip_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "trip_travelers_trip_id_fkey"
            columns: ["trip_id"]
            isOneToOne: false
            referencedRelation: "trips"
            referencedColumns: ["id"]
          },
        ]
      }
      trips: {
        Row: {
          budget: number | null
          created_at: string
          currency: string | null
          destination: string
          destination_photos: Json | null
          duration: string | null
          end_date: string | null
          group_size: number | null
          id: string
          image_url: string | null
          interests: string[] | null
          itinerary_data: Json | null
          nearby_places: Json | null
          share_token: string | null
          start_date: string | null
          status: string
          styles: string[] | null
          title: string
          travel_story: string | null
          upcoming_events: Json | null
          updated_at: string
          user_id: string
          weather_data: Json | null
        }
        ComputedFields: never
        Insert: {
          budget?: number | null
          created_at?: string
          currency?: string | null
          destination: string
          destination_photos?: Json | null
          duration?: string | null
          end_date?: string | null
          group_size?: number | null
          id?: string
          image_url?: string | null
          interests?: string[] | null
          itinerary_data?: Json | null
          nearby_places?: Json | null
          share_token?: string | null
          start_date?: string | null
          status?: string
          styles?: string[] | null
          title: string
          travel_story?: string | null
          upcoming_events?: Json | null
          updated_at?: string
          user_id: string
          weather_data?: Json | null
        }
        Update: {
          budget?: number | null
          created_at?: string
          currency?: string | null
          destination?: string
          destination_photos?: Json | null
          duration?: string | null
          end_date?: string | null
          group_size?: number | null
          id?: string
          image_url?: string | null
          interests?: string[] | null
          itinerary_data?: Json | null
          nearby_places?: Json | null
          share_token?: string | null
          start_date?: string | null
          status?: string
          styles?: string[] | null
          title?: string
          travel_story?: string | null
          upcoming_events?: Json | null
          updated_at?: string
          user_id?: string
          weather_data?: Json | null
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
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
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const

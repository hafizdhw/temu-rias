export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  public: {
    Tables: {
      bookings: {
        Row: {
          created_at: string
          event_date: string
          id: number
          mua_id: number
          service: string
          status: Database["public"]["Enums"]["booking_status"]
          user_id: string
        }
        Insert: {
          created_at?: string
          event_date: string
          id?: number
          mua_id: number
          service: string
          status?: Database["public"]["Enums"]["booking_status"]
          user_id: string
        }
        Update: {
          created_at?: string
          event_date?: string
          id?: number
          mua_id?: number
          service?: string
          status?: Database["public"]["Enums"]["booking_status"]
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "bookings_mua_id_fkey"
            columns: ["mua_id"]
            isOneToOne: false
            referencedRelation: "muas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bookings_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      client_profiles: {
        Row: {
          address: string | null
          avatar: string | null
          id: number
          phone: string | null
          user_id: string
        }
        Insert: {
          address?: string | null
          avatar?: string | null
          id?: number
          phone?: string | null
          user_id: string
        }
        Update: {
          address?: string | null
          avatar?: string | null
          id?: number
          phone?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "client_profiles_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: true
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      mua_reviews: {
        Row: {
          comment: string
          created_at: string
          id: number
          mua_id: number
          rating: number
          user_name: string
        }
        Insert: {
          comment: string
          created_at?: string
          id?: number
          mua_id: number
          rating: number
          user_name: string
        }
        Update: {
          comment?: string
          created_at?: string
          id?: number
          mua_id?: number
          rating?: number
          user_name?: string
        }
        Relationships: [
          {
            foreignKeyName: "mua_reviews_mua_id_fkey"
            columns: ["mua_id"]
            isOneToOne: false
            referencedRelation: "muas"
            referencedColumns: ["id"]
          },
        ]
      }
      muas: {
        Row: {
          availability: string | null
          avatar: string | null
          bio: string | null
          city: string
          created_at: string
          id: number
          instagram: string | null
          location_url: string | null
          main_services: string[] | null
          name: string
          other_socials: Json | null
          overall_rating: number | null
          portfolio: string[]
          price: number | null
          services: string[]
          services_list: Json | null
          tiktok: string | null
          total_reviews: number | null
          user_id: string | null
          verified: boolean | null
          whatsapp: string | null
        }
        Insert: {
          availability?: string | null
          avatar?: string | null
          bio?: string | null
          city: string
          created_at?: string
          id?: number
          instagram?: string | null
          location_url?: string | null
          main_services?: string[] | null
          name: string
          other_socials?: Json | null
          overall_rating?: number | null
          portfolio?: string[]
          price?: number | null
          services: string[]
          services_list?: Json | null
          tiktok?: string | null
          total_reviews?: number | null
          user_id?: string | null
          verified?: boolean | null
          whatsapp?: string | null
        }
        Update: {
          availability?: string | null
          avatar?: string | null
          bio?: string | null
          city?: string
          created_at?: string
          id?: number
          instagram?: string | null
          location_url?: string | null
          main_services?: string[] | null
          name?: string
          other_socials?: Json | null
          overall_rating?: number | null
          portfolio?: string[]
          price?: number | null
          services?: string[]
          services_list?: Json | null
          tiktok?: string | null
          total_reviews?: number | null
          user_id?: string | null
          verified?: boolean | null
          whatsapp?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "muas_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: true
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      users: {
        Row: {
          created_at: string
          email: string
          id: string
          name: string
          password: string
          role: string
        }
        Insert: {
          created_at?: string
          email: string
          id?: string
          name: string
          password: string
          role: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          name?: string
          password?: string
          role?: string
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
      booking_status: "pending" | "confirmed" | "completed" | "cancelled"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DefaultSchema = Database[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof Database },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof Database
  }
    ? keyof (Database[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        Database[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends { schema: keyof Database }
  ? (Database[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      Database[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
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
    | { schema: keyof Database },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof Database
  }
    ? keyof Database[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends { schema: keyof Database }
  ? Database[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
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
    | { schema: keyof Database },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof Database
  }
    ? keyof Database[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends { schema: keyof Database }
  ? Database[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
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
    | { schema: keyof Database },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof Database
  }
    ? keyof Database[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends { schema: keyof Database }
  ? Database[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof Database },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof Database
  }
    ? keyof Database[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends { schema: keyof Database }
  ? Database[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      booking_status: ["pending", "confirmed", "completed", "cancelled"],
    },
  },
} as const

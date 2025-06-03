export type Json = string | number | boolean | null | { [key: string]: Json } | Json[];

export interface Database {
  public: {
    Tables: {
      muas: {
        Row: {
          id: number;
          name: string;
          city: string;
          services: string[]; // e.g. ['Wedding', 'Party']
          bio: string | null;
          portfolio: string[]; // array of image URLs
          rating: number | null;
          reviews: number | null;
          price: number | null; // in IDR
          created_at: string;
        };
        Insert: {
          id?: number;
          name: string;
          city: string;
          services: string[];
          bio?: string | null;
          portfolio?: string[];
          rating?: number | null;
          reviews?: number | null;
          price?: number | null;
          created_at?: string;
        };
        Update: {
          id?: number;
          name?: string;
          city?: string;
          services?: string[];
          bio?: string | null;
          portfolio?: string[];
          rating?: number | null;
          reviews?: number | null;
          price?: number | null;
          created_at?: string;
        };
      };
      mua_reviews: {
        Row: {
          id: number;
          mua_id: number;
          user_name: string;
          comment: string;
          rating: number;
          created_at: string;
        };
        Insert: {
          id?: number;
          mua_id: number;
          user_name: string;
          comment: string;
          rating: number;
          created_at?: string;
        };
        Update: {
          id?: number;
          mua_id?: number;
          user_name?: string;
          comment?: string;
          rating?: number;
          created_at?: string;
        };
      };
      users: {
        Row: {
          id: string;
          name: string;
          email: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          email: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          email?: string;
          created_at?: string;
        };
      };
      bookings: {
        Row: {
          id: number;
          mua_id: number;
          user_id: string;
          service: string;
          event_date: string;
          status: string; // e.g. 'pending', 'confirmed', 'completed'
          created_at: string;
        };
        Insert: {
          id?: number;
          mua_id: number;
          user_id: string;
          service: string;
          event_date: string;
          status?: string;
          created_at?: string;
        };
        Update: {
          id?: number;
          mua_id?: number;
          user_id?: string;
          service?: string;
          event_date?: string;
          status?: string;
          created_at?: string;
        };
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      [_ in never]: never;
    };
    Enums: {
      booking_status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
    };
  };
}

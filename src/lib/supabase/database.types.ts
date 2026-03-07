export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type Database = {
  public: {
    Tables: {
      users: {
        Row: {
          id: string;
          email: string;
          password_hash: string;
          full_name: string | null;
          phone: string | null;
          role: string | null;
          is_active: boolean | null;
          created_at: string | null;
          updated_at: string | null;
        };
        Insert: {
          id?: string;
          email: string;
          password_hash: string;
          full_name?: string | null;
          phone?: string | null;
          role?: string | null;
          is_active?: boolean | null;
          created_at?: string | null;
          updated_at?: string | null;
        };
        Update: {
          id?: string;
          email?: string;
          password_hash?: string;
          full_name?: string | null;
          phone?: string | null;
          role?: string | null;
          is_active?: boolean | null;
          created_at?: string | null;
          updated_at?: string | null;
        };
      };
      sellers: {
        Row: {
          id: string;
          user_id: string | null;
          national_id: string;
          full_name: string;
          phone: string | null;
          bio: string | null;
          location: string | null;
          profile_picture: string | null;
          shop_name: string | null;
          shop_description: string | null;
          national_id_image: string | null;
          verification_status: string | null;
          verification_note: string | null;
          verified_at: string | null;
          verified_by: string | null;
          years_of_experience: number | null;
          is_verified: boolean | null;
          is_active: boolean | null;
          created_at: string | null;
          updated_at: string | null;
        };
        Insert: {
          id?: string;
          user_id?: string | null;
          national_id: string;
          full_name: string;
          phone?: string | null;
          bio?: string | null;
          location?: string | null;
          profile_picture?: string | null;
          shop_name?: string | null;
          shop_description?: string | null;
          national_id_image?: string | null;
          verification_status?: string | null;
          verification_note?: string | null;
          verified_at?: string | null;
          verified_by?: string | null;
          years_of_experience?: number | null;
          is_verified?: boolean | null;
          is_active?: boolean | null;
          created_at?: string | null;
          updated_at?: string | null;
        };
        Update: {
          id?: string;
          user_id?: string | null;
          national_id?: string;
          full_name?: string;
          phone?: string | null;
          bio?: string | null;
          location?: string | null;
          profile_picture?: string | null;
          shop_name?: string | null;
          shop_description?: string | null;
          national_id_image?: string | null;
          verification_status?: string | null;
          verification_note?: string | null;
          verified_at?: string | null;
          verified_by?: string | null;
          years_of_experience?: number | null;
          is_verified?: boolean | null;
          is_active?: boolean | null;
          created_at?: string | null;
          updated_at?: string | null;
        };
      };
      agents: {
        Row: {
          id: string;
          user_id: string | null;
          national_id: string;
          full_name: string;
          phone: string | null;
          profile_picture: string | null;
          location: string | null;
          bio: string | null;
          commission_rate: number | null;
          total_earnings: number | null;
          national_id_image: string | null;
          verification_status: string | null;
          verification_note: string | null;
          verified_at: string | null;
          verified_by: string | null;
          years_of_experience: number | null;
          operating_area: string | null;
          city: string | null;
          is_verified: boolean | null;
          is_active: boolean | null;
          created_at: string | null;
          updated_at: string | null;
        };
        Insert: {
          id?: string;
          user_id?: string | null;
          national_id: string;
          full_name: string;
          phone?: string | null;
          profile_picture?: string | null;
          location?: string | null;
          bio?: string | null;
          commission_rate?: number | null;
          total_earnings?: number | null;
          national_id_image?: string | null;
          verification_status?: string | null;
          verification_note?: string | null;
          verified_at?: string | null;
          verified_by?: string | null;
          years_of_experience?: number | null;
          operating_area?: string | null;
          city?: string | null;
          is_verified?: boolean | null;
          is_active?: boolean | null;
          created_at?: string | null;
          updated_at?: string | null;
        };
        Update: {
          id?: string;
          user_id?: string | null;
          national_id?: string;
          full_name?: string;
          phone?: string | null;
          profile_picture?: string | null;
          location?: string | null;
          bio?: string | null;
          commission_rate?: number | null;
          total_earnings?: number | null;
          national_id_image?: string | null;
          verification_status?: string | null;
          verification_note?: string | null;
          verified_at?: string | null;
          verified_by?: string | null;
          years_of_experience?: number | null;
          operating_area?: string | null;
          city?: string | null;
          is_verified?: boolean | null;
          is_active?: boolean | null;
          created_at?: string | null;
          updated_at?: string | null;
        };
      };
      agent_sellers: {
        Row: {
          id: string;
          agent_id: string | null;
          seller_id: string | null;
          created_at: string | null;
        };
        Insert: {
          id?: string;
          agent_id?: string | null;
          seller_id?: string | null;
          created_at?: string | null;
        };
        Update: {
          id?: string;
          agent_id?: string | null;
          seller_id?: string | null;
          created_at?: string | null;
        };
      };
      products: {
        Row: {
          id: string;
          seller_id: string | null;
          agent_id: string | null;
          name: string;
          description: string | null;
          price: number;
          quantity: number | null;
          category: string | null;
          images: string[] | null;
          is_active: boolean | null;
          is_featured: boolean | null;
          views_count: number | null;
          average_rating: number | null;
          review_count: number | null;
          created_at: string | null;
          updated_at: string | null;
        };
        Insert: {
          id?: string;
          seller_id?: string | null;
          agent_id?: string | null;
          name: string;
          description?: string | null;
          price: number;
          quantity?: number | null;
          category?: string | null;
          images?: string[] | null;
          is_active?: boolean | null;
          is_featured?: boolean | null;
          views_count?: number | null;
          average_rating?: number | null;
          review_count?: number | null;
          created_at?: string | null;
          updated_at?: string | null;
        };
        Update: {
          id?: string;
          seller_id?: string | null;
          agent_id?: string | null;
          name?: string;
          description?: string | null;
          price?: number;
          quantity?: number | null;
          category?: string | null;
          images?: string[] | null;
          is_active?: boolean | null;
          is_featured?: boolean | null;
          views_count?: number | null;
          average_rating?: number | null;
          review_count?: number | null;
          created_at?: string | null;
          updated_at?: string | null;
        };
      };
      categories: {
        Row: {
          id: string;
          name: string;
          description: string | null;
          image: string | null;
          is_active: boolean | null;
          created_at: string | null;
        };
        Insert: {
          id?: string;
          name: string;
          description?: string | null;
          image?: string | null;
          is_active?: boolean | null;
          created_at?: string | null;
        };
        Update: {
          id?: string;
          name?: string;
          description?: string | null;
          image?: string | null;
          is_active?: boolean | null;
          created_at?: string | null;
        };
      };
      orders: {
        Row: {
          id: string;
          buyer_id: string | null;
          seller_id: string | null;
          product_id: string | null;
          agent_id: string | null;
          quantity: number | null;
          unit_price: number;
          total_amount: number;
          status: string | null;
          delivery_address: string | null;
          delivery_notes: string | null;
          cancelled_reason: string | null;
          created_at: string | null;
          updated_at: string | null;
        };
        Insert: {
          id?: string;
          buyer_id?: string | null;
          seller_id?: string | null;
          product_id?: string | null;
          agent_id?: string | null;
          quantity?: number | null;
          unit_price: number;
          total_amount: number;
          status?: string | null;
          delivery_address?: string | null;
          delivery_notes?: string | null;
          cancelled_reason?: string | null;
          created_at?: string | null;
          updated_at?: string | null;
        };
        Update: {
          id?: string;
          buyer_id?: string | null;
          seller_id?: string | null;
          product_id?: string | null;
          agent_id?: string | null;
          quantity?: number | null;
          unit_price?: number;
          total_amount?: number;
          status?: string | null;
          delivery_address?: string | null;
          delivery_notes?: string | null;
          cancelled_reason?: string | null;
          created_at?: string | null;
          updated_at?: string | null;
        };
      };
      order_status_history: {
        Row: {
          id: string;
          order_id: string | null;
          old_status: string | null;
          new_status: string;
          changed_by: string | null;
          note: string | null;
          created_at: string | null;
        };
        Insert: {
          id?: string;
          order_id?: string | null;
          old_status?: string | null;
          new_status: string;
          changed_by?: string | null;
          note?: string | null;
          created_at?: string | null;
        };
        Update: {
          id?: string;
          order_id?: string | null;
          old_status?: string | null;
          new_status?: string;
          changed_by?: string | null;
          note?: string | null;
          created_at?: string | null;
        };
      };
      payments: {
        Row: {
          id: string;
          order_id: string | null;
          buyer_id: string | null;
          payment_method: string;
          amount: number;
          currency: string | null;
          transaction_id: string | null;
          payment_phone: string | null;
          status: string | null;
          payment_response: Json | null;
          paid_at: string | null;
          refunded_at: string | null;
          refund_reason: string | null;
          created_at: string | null;
          updated_at: string | null;
        };
        Insert: {
          id?: string;
          order_id?: string | null;
          buyer_id?: string | null;
          payment_method: string;
          amount: number;
          currency?: string | null;
          transaction_id?: string | null;
          payment_phone?: string | null;
          status?: string | null;
          payment_response?: Json | null;
          paid_at?: string | null;
          refunded_at?: string | null;
          refund_reason?: string | null;
          created_at?: string | null;
          updated_at?: string | null;
        };
        Update: {
          id?: string;
          order_id?: string | null;
          buyer_id?: string | null;
          payment_method?: string;
          amount?: number;
          currency?: string | null;
          transaction_id?: string | null;
          payment_phone?: string | null;
          status?: string | null;
          payment_response?: Json | null;
          paid_at?: string | null;
          refunded_at?: string | null;
          refund_reason?: string | null;
          created_at?: string | null;
          updated_at?: string | null;
        };
      };
      agent_commissions: {
        Row: {
          id: string;
          agent_id: string | null;
          order_id: string | null;
          payment_id: string | null;
          commission_rate: number;
          commission_amount: number;
          status: string | null;
          paid_at: string | null;
          created_at: string | null;
          updated_at: string | null;
        };
        Insert: {
          id?: string;
          agent_id?: string | null;
          order_id?: string | null;
          payment_id?: string | null;
          commission_rate: number;
          commission_amount: number;
          status?: string | null;
          paid_at?: string | null;
          created_at?: string | null;
          updated_at?: string | null;
        };
        Update: {
          id?: string;
          agent_id?: string | null;
          order_id?: string | null;
          payment_id?: string | null;
          commission_rate?: number;
          commission_amount?: number;
          status?: string | null;
          paid_at?: string | null;
          created_at?: string | null;
          updated_at?: string | null;
        };
      };
      favorites: {
        Row: {
          id: string;
          user_id: string | null;
          product_id: string | null;
          created_at: string | null;
        };
        Insert: {
          id?: string;
          user_id?: string | null;
          product_id?: string | null;
          created_at?: string | null;
        };
        Update: {
          id?: string;
          user_id?: string | null;
          product_id?: string | null;
          created_at?: string | null;
        };
      };
      conversations: {
        Row: {
          id: string;
          buyer_id: string | null;
          seller_id: string | null;
          product_id: string | null;
          last_message: string | null;
          last_message_at: string | null;
          buyer_unread_count: number | null;
          seller_unread_count: number | null;
          created_at: string | null;
          updated_at: string | null;
        };
        Insert: {
          id?: string;
          buyer_id?: string | null;
          seller_id?: string | null;
          product_id?: string | null;
          last_message?: string | null;
          last_message_at?: string | null;
          buyer_unread_count?: number | null;
          seller_unread_count?: number | null;
          created_at?: string | null;
          updated_at?: string | null;
        };
        Update: {
          id?: string;
          buyer_id?: string | null;
          seller_id?: string | null;
          product_id?: string | null;
          last_message?: string | null;
          last_message_at?: string | null;
          buyer_unread_count?: number | null;
          seller_unread_count?: number | null;
          created_at?: string | null;
          updated_at?: string | null;
        };
      };
      messages: {
        Row: {
          id: string;
          conversation_id: string | null;
          sender_id: string | null;
          receiver_id: string | null;
          order_id: string | null;
          message: string;
          message_type: string | null;
          is_read: boolean | null;
          read_at: string | null;
          created_at: string | null;
        };
        Insert: {
          id?: string;
          conversation_id?: string | null;
          sender_id?: string | null;
          receiver_id?: string | null;
          order_id?: string | null;
          message: string;
          message_type?: string | null;
          is_read?: boolean | null;
          read_at?: string | null;
          created_at?: string | null;
        };
        Update: {
          id?: string;
          conversation_id?: string | null;
          sender_id?: string | null;
          receiver_id?: string | null;
          order_id?: string | null;
          message?: string;
          message_type?: string | null;
          is_read?: boolean | null;
          read_at?: string | null;
          created_at?: string | null;
        };
      };
      notifications: {
        Row: {
          id: string;
          user_id: string | null;
          title: string;
          body: string;
          type: string;
          reference_id: string | null;
          reference_type: string | null;
          is_read: boolean | null;
          read_at: string | null;
          created_at: string | null;
        };
        Insert: {
          id?: string;
          user_id?: string | null;
          title: string;
          body: string;
          type: string;
          reference_id?: string | null;
          reference_type?: string | null;
          is_read?: boolean | null;
          read_at?: string | null;
          created_at?: string | null;
        };
        Update: {
          id?: string;
          user_id?: string | null;
          title?: string;
          body?: string;
          type?: string;
          reference_id?: string | null;
          reference_type?: string | null;
          is_read?: boolean | null;
          read_at?: string | null;
          created_at?: string | null;
        };
      };
      ai_interactions: {
        Row: {
          id: string;
          user_id: string | null;
          interaction_type: string | null;
          prompt: string;
          response: string;
          language: string | null;
          product_id: string | null;
          tokens_used: number | null;
          model_used: string | null;
          created_at: string | null;
        };
        Insert: {
          id?: string;
          user_id?: string | null;
          interaction_type?: string | null;
          prompt: string;
          response: string;
          language?: string | null;
          product_id?: string | null;
          tokens_used?: number | null;
          model_used?: string | null;
          created_at?: string | null;
        };
        Update: {
          id?: string;
          user_id?: string | null;
          interaction_type?: string | null;
          prompt?: string;
          response?: string;
          language?: string | null;
          product_id?: string | null;
          tokens_used?: number | null;
          model_used?: string | null;
          created_at?: string | null;
        };
      };
      product_reviews: {
        Row: {
          id: string;
          product_id: string | null;
          buyer_id: string | null;
          order_id: string | null;
          rating: number;
          review_text: string | null;
          is_verified_purchase: boolean | null;
          created_at: string | null;
          updated_at: string | null;
        };
        Insert: {
          id?: string;
          product_id?: string | null;
          buyer_id?: string | null;
          order_id?: string | null;
          rating: number;
          review_text?: string | null;
          is_verified_purchase?: boolean | null;
          created_at?: string | null;
          updated_at?: string | null;
        };
        Update: {
          id?: string;
          product_id?: string | null;
          buyer_id?: string | null;
          order_id?: string | null;
          rating?: number;
          review_text?: string | null;
          is_verified_purchase?: boolean | null;
          created_at?: string | null;
          updated_at?: string | null;
        };
      };
      verification_applications: {
        Row: {
          id: string;
          applicant_id: string | null;
          applicant_type: string;
          national_id: string;
          national_id_image: string;
          profile_picture: string | null;
          full_name: string;
          phone: string | null;
          status: string | null;
          admin_note: string | null;
          reviewed_by: string | null;
          reviewed_at: string | null;
          created_at: string | null;
          updated_at: string | null;
        };
        Insert: {
          id?: string;
          applicant_id?: string | null;
          applicant_type: string;
          national_id: string;
          national_id_image: string;
          profile_picture?: string | null;
          full_name: string;
          phone?: string | null;
          status?: string | null;
          admin_note?: string | null;
          reviewed_by?: string | null;
          reviewed_at?: string | null;
          created_at?: string | null;
          updated_at?: string | null;
        };
        Update: {
          id?: string;
          applicant_id?: string | null;
          applicant_type?: string;
          national_id?: string;
          national_id_image?: string;
          profile_picture?: string | null;
          full_name?: string;
          phone?: string | null;
          status?: string | null;
          admin_note?: string | null;
          reviewed_by?: string | null;
          reviewed_at?: string | null;
          created_at?: string | null;
          updated_at?: string | null;
        };
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};

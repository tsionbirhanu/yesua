import type { Database } from "@/lib/supabase/database.types";

// ================================
// DATABASE TABLE TYPES
// ================================
export type DbUser = Database["public"]["Tables"]["users"]["Row"];
export type DbUserInsert = Database["public"]["Tables"]["users"]["Insert"];
export type DbUserUpdate = Database["public"]["Tables"]["users"]["Update"];

export type Seller = Database["public"]["Tables"]["sellers"]["Row"];
export type SellerInsert = Database["public"]["Tables"]["sellers"]["Insert"];
export type SellerUpdate = Database["public"]["Tables"]["sellers"]["Update"];

export type Agent = Database["public"]["Tables"]["agents"]["Row"];
export type AgentInsert = Database["public"]["Tables"]["agents"]["Insert"];
export type AgentUpdate = Database["public"]["Tables"]["agents"]["Update"];

export type DbProduct = Database["public"]["Tables"]["products"]["Row"];
export type DbProductInsert =
  Database["public"]["Tables"]["products"]["Insert"];
export type DbProductUpdate =
  Database["public"]["Tables"]["products"]["Update"];

export type Category = Database["public"]["Tables"]["categories"]["Row"];

export type DbOrder = Database["public"]["Tables"]["orders"]["Row"];
export type DbOrderInsert = Database["public"]["Tables"]["orders"]["Insert"];
export type DbOrderUpdate = Database["public"]["Tables"]["orders"]["Update"];

export type Payment = Database["public"]["Tables"]["payments"]["Row"];
export type PaymentInsert = Database["public"]["Tables"]["payments"]["Insert"];
export type PaymentUpdate = Database["public"]["Tables"]["payments"]["Update"];

export type Favorite = Database["public"]["Tables"]["favorites"]["Row"];
export type FavoriteInsert =
  Database["public"]["Tables"]["favorites"]["Insert"];

export type Conversation = Database["public"]["Tables"]["conversations"]["Row"];
export type ConversationInsert =
  Database["public"]["Tables"]["conversations"]["Insert"];

export type Message = Database["public"]["Tables"]["messages"]["Row"];
export type MessageInsert = Database["public"]["Tables"]["messages"]["Insert"];

export type DbNotification =
  Database["public"]["Tables"]["notifications"]["Row"];
export type DbNotificationInsert =
  Database["public"]["Tables"]["notifications"]["Insert"];

export type AiInteraction =
  Database["public"]["Tables"]["ai_interactions"]["Row"];
export type AiInteractionInsert =
  Database["public"]["Tables"]["ai_interactions"]["Insert"];

export type ProductReview =
  Database["public"]["Tables"]["product_reviews"]["Row"];
export type ProductReviewInsert =
  Database["public"]["Tables"]["product_reviews"]["Insert"];

export type AgentCommission =
  Database["public"]["Tables"]["agent_commissions"]["Row"];

export type VerificationApplication =
  Database["public"]["Tables"]["verification_applications"]["Row"];
export type VerificationApplicationInsert =
  Database["public"]["Tables"]["verification_applications"]["Insert"];

// ================================
// EXTENDED / JOINED TYPES
// ================================
export type ProductWithSeller = DbProduct & {
  sellers: Pick<
    Seller,
    "id" | "full_name" | "shop_name" | "location" | "profile_picture"
  >;
};

export type OrderWithDetails = DbOrder & {
  products: Pick<DbProduct, "id" | "name" | "images" | "price">;
  sellers: Pick<Seller, "id" | "full_name" | "shop_name" | "phone">;
  users: Pick<DbUser, "id" | "full_name" | "phone" | "email">;
};

export type ConversationWithMessages = Conversation & {
  messages: Message[];
  buyer: Pick<DbUser, "id" | "full_name">;
  seller: Pick<DbUser, "id" | "full_name">;
};

export type ProductWithReviews = DbProduct & {
  product_reviews: ProductReview[];
  sellers: Pick<Seller, "id" | "full_name" | "shop_name" | "profile_picture">;
};

// ================================
// API RESPONSE TYPES
// ================================
export type ApiResponse<T> = {
  data: T | null;
  error: string | null;
  success: boolean;
};

export type PaginatedResponse<T> = {
  data: T[];
  count: number;
  page: number;
  pageSize: number;
  totalPages: number;
  error: string | null;
  success: boolean;
};

// ================================
// REQUEST BODY TYPES
// ================================
export type RegisterRequest = {
  email: string;
  password: string;
  full_name: string;
  phone?: string;
  role: "buyer" | "seller" | "agent";
  national_id?: string;
  location?: string;
  shop_name?: string;
};

export type LoginRequest = {
  email: string;
  password: string;
};

export type CreateProductRequest = {
  name: string;
  description?: string;
  price: number;
  quantity: number;
  category: string;
  images: string[];
  seller_id: string;
  agent_id?: string;
};

// ================================
// HOME PAGE / API RESPONSE TYPES
// ================================
export interface HomeProduct {
  id: string;
  name: string;
  description: string;
  price: number;
  quantity: number;
  category: string;
  images: string[];
  is_featured: boolean;
  views_count: number;
  average_rating: number;
  review_count: number;
  seller_id: string;
  agent_id: string | null;
  created_at: string;
}

export interface HomePaginatedResponse {
  success: boolean;
  data: HomeProduct[];
  count: number;
  page: number;
  pageSize: number;
  totalPages: number;
  error: string | null;
}

export type PlaceOrderRequest = {
  product_id: string;
  seller_id: string;
  quantity: number;
  delivery_address: string;
  delivery_notes?: string;
};

export type CreatePaymentRequest = {
  order_id: string;
  payment_method: "mpesa" | "telebirr" | "card" | "cash";
  payment_phone?: string;
  amount: number;
};

export type SendMessageRequest = {
  conversation_id?: string;
  receiver_id: string;
  product_id?: string;
  message: string;
  order_id?: string;
};

export type AiGenerateRequest = {
  interaction_type:
    | "caption_generation"
    | "price_suggestion"
    | "entrepreneurship_advice"
    | "product_description"
    | "general";
  prompt: string;
  language?: "en" | "am" | "or" | "so";
  product_id?: string;
};

// ================================
// ENUMS / CONSTANTS
// ================================
// ================================
// DOMAIN INTERFACES (AS REQUESTED)
// ================================

export interface User {
  id: string;
  email: string;
  full_name: string;
  phone: string | null;
  role: "buyer" | "seller" | "agent" | "admin";
  is_active: boolean;
  created_at: string;
  profile: SellerProfile | AgentProfile | null;
}

export interface SellerProfile {
  id: string;
  shop_name: string;
  bio: string;
  location: string;
  is_verified: boolean;
  verification_status: "pending" | "approved" | "rejected";
  verification_note: string | null;
  profile_picture: string | null;
  national_id: string;
  years_of_experience?: number;
}

export interface AgentProfile {
  id: string;
  bio: string;
  location: string;
  commission_rate: number;
  total_earnings: number;
  is_verified: boolean;
  verification_status: "pending" | "approved" | "rejected";
  profile_picture: string | null;
  national_id: string;
  city?: string;
  operating_area?: string;
  years_of_experience?: number;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  quantity: number;
  category: string;
  images: string[];
  is_featured: boolean;
  views_count: number;
  average_rating: number;
  review_count: number;
  seller_id: string;
  agent_id: string | null;
  created_at: string;
}

export interface Order {
  id: string;
  buyer_id: string;
  seller_id: string;
  product_id: string;
  agent_id: string | null;
  quantity: number;
  unit_price: number;
  total_amount: number;
  status: "pending" | "confirmed" | "shipped" | "delivered" | "cancelled";
  delivery_address: string;
  delivery_notes: string | null;
  cancelled_reason: string | null;
  created_at: string;
}

export interface Notification {
  id: string;
  user_id: string;
  title: string;
  body: string;
  type: "system" | "order" | "message" | "promo";
  is_read: boolean;
  reference_id: string | null;
  reference_type: string | null;
  created_at: string;
}

export interface AuthUser {
  id: string;
  email: string;
  full_name: string;
  role: "buyer" | "seller" | "agent" | "admin";
  access_token: string;
  refresh_token: string;
}

export type UserRole = "buyer" | "seller" | "agent" | "admin" | "guest";

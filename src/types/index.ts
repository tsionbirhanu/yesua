import type { Database } from "@/lib/supabase/database.types";

// ================================
// DATABASE TABLE TYPES
// ================================
export type User = Database["public"]["Tables"]["users"]["Row"];
export type UserInsert = Database["public"]["Tables"]["users"]["Insert"];
export type UserUpdate = Database["public"]["Tables"]["users"]["Update"];

export type Seller = Database["public"]["Tables"]["sellers"]["Row"];
export type SellerInsert = Database["public"]["Tables"]["sellers"]["Insert"];
export type SellerUpdate = Database["public"]["Tables"]["sellers"]["Update"];

export type Agent = Database["public"]["Tables"]["agents"]["Row"];
export type AgentInsert = Database["public"]["Tables"]["agents"]["Insert"];
export type AgentUpdate = Database["public"]["Tables"]["agents"]["Update"];

export type Product = Database["public"]["Tables"]["products"]["Row"];
export type ProductInsert = Database["public"]["Tables"]["products"]["Insert"];
export type ProductUpdate = Database["public"]["Tables"]["products"]["Update"];

export type Category = Database["public"]["Tables"]["categories"]["Row"];

export type Order = Database["public"]["Tables"]["orders"]["Row"];
export type OrderInsert = Database["public"]["Tables"]["orders"]["Insert"];
export type OrderUpdate = Database["public"]["Tables"]["orders"]["Update"];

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

export type Notification = Database["public"]["Tables"]["notifications"]["Row"];
export type NotificationInsert =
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
export type ProductWithSeller = Product & {
  sellers: Pick<
    Seller,
    "id" | "full_name" | "shop_name" | "location" | "profile_picture"
  >;
};

export type OrderWithDetails = Order & {
  products: Pick<Product, "id" | "name" | "images" | "price">;
  sellers: Pick<Seller, "id" | "full_name" | "shop_name" | "phone">;
  users: Pick<User, "id" | "full_name" | "phone" | "email">;
};

export type ConversationWithMessages = Conversation & {
  messages: Message[];
  buyer: Pick<User, "id" | "full_name">;
  seller: Pick<User, "id" | "full_name">;
};

export type ProductWithReviews = Product & {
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
export type UserRole = "buyer" | "guest" | "seller" | "agent" | "admin";
export type OrderStatus =
  | "pending"
  | "confirmed"
  | "shipped"
  | "delivered"
  | "cancelled";
export type PaymentStatus = "pending" | "success" | "failed" | "refunded";
export type PaymentMethod = "mpesa" | "telebirr" | "card" | "cash";
export type NotificationType =
  | "new_order"
  | "order_update"
  | "payment_success"
  | "payment_failed"
  | "new_message"
  | "ai_suggestion"
  | "system";
export type MessageType = "text" | "image" | "order_ref";
export type AiInteractionType =
  | "caption_generation"
  | "price_suggestion"
  | "entrepreneurship_advice"
  | "product_description"
  | "general";
export type SupportedLanguage = "en" | "am" | "or" | "so";

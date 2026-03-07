export interface AIMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  isLoading?: boolean;
}

export interface CaptionResult {
  facebook?: string;
  instagram?: string;
  telegram?: string;
  twitter?: string;
  tiktok?: string;
}

export interface PriceResult {
  min_price: number;
  recommended_price: number;
  premium_price: number;
  explanation: string;
  tips: string[];
}

export interface AIInteraction {
  id: string;
  interaction_type: string;
  prompt: string;
  response: string;
  language: string;
  tokens_used: number;
  created_at: string;
}

export interface AIRequest {
  prompt: string;
  interaction_type: "caption_generation" | "price_suggestion" | "entrepreneurship_advice" | "product_description" | "general";
  language?: 'en' | 'am';
  product_id?: string;
  context?: string;
}


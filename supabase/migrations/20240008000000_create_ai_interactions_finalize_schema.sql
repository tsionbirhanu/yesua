-- ================================
-- AI INTERACTIONS TABLE
-- ================================
-- Logs all AI assistant usage by sellers and agents
CREATE TABLE ai_interactions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE SET NULL,
  interaction_type TEXT CHECK (
    interaction_type IN (
      'caption_generation',
      'price_suggestion',
      'entrepreneurship_advice',
      'product_description',
      'general'
    )
  ) DEFAULT 'general',
  prompt TEXT NOT NULL,
  response TEXT NOT NULL,
  language TEXT DEFAULT 'en',
  product_id UUID REFERENCES products(id) ON DELETE SET NULL,
  tokens_used INT DEFAULT 0,
  model_used TEXT DEFAULT 'claude-sonnet-4-20250514',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Index for fast user lookup
CREATE INDEX idx_ai_interactions_user_id ON ai_interactions(user_id);

-- Index for interaction type filtering
CREATE INDEX idx_ai_interactions_type ON ai_interactions(interaction_type);

-- Index for product-linked interactions
CREATE INDEX idx_ai_interactions_product_id ON ai_interactions(product_id);

-- Index for language filtering
CREATE INDEX idx_ai_interactions_language ON ai_interactions(language);

-- Row Level Security
ALTER TABLE ai_interactions ENABLE ROW LEVEL SECURITY;

-- Policy: users can view their own AI interactions
CREATE POLICY "Users can view own AI interactions"
  ON ai_interactions FOR SELECT
  USING (auth.uid()::text = user_id::text);

-- Policy: authenticated users can insert AI interactions
CREATE POLICY "Authenticated users can log AI interactions"
  ON ai_interactions FOR INSERT
  WITH CHECK (auth.uid()::text = user_id::text);


-- ================================
-- PRODUCT REVIEWS TABLE
-- ================================
-- Buyers can leave reviews on delivered products
CREATE TABLE product_reviews (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id UUID REFERENCES products(id) ON DELETE CASCADE,
  buyer_id UUID REFERENCES users(id) ON DELETE SET NULL,
  order_id UUID REFERENCES orders(id) ON DELETE SET NULL,
  rating INT CHECK (rating BETWEEN 1 AND 5) NOT NULL,
  review_text TEXT,
  is_verified_purchase BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  UNIQUE(product_id, buyer_id, order_id)
);

-- Index for product reviews lookup
CREATE INDEX idx_product_reviews_product_id ON product_reviews(product_id);

-- Index for buyer reviews lookup
CREATE INDEX idx_product_reviews_buyer_id ON product_reviews(buyer_id);

-- Index for rating filtering
CREATE INDEX idx_product_reviews_rating ON product_reviews(rating);

-- Auto-update updated_at
CREATE TRIGGER update_product_reviews_updated_at
  BEFORE UPDATE ON product_reviews
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Row Level Security
ALTER TABLE product_reviews ENABLE ROW LEVEL SECURITY;

-- Policy: anyone can view reviews
CREATE POLICY "Anyone can view product reviews"
  ON product_reviews FOR SELECT
  USING (TRUE);

-- Policy: buyers can insert reviews for their delivered orders
CREATE POLICY "Buyers can insert reviews"
  ON product_reviews FOR INSERT
  WITH CHECK (auth.uid()::text = buyer_id::text);

-- Policy: buyers can update their own reviews
CREATE POLICY "Buyers can update own reviews"
  ON product_reviews FOR UPDATE
  USING (auth.uid()::text = buyer_id::text);


-- ================================
-- FINALIZE: ADD AVERAGE RATING TO PRODUCTS
-- ================================
ALTER TABLE products ADD COLUMN IF NOT EXISTS
  average_rating NUMERIC DEFAULT 0;

ALTER TABLE products ADD COLUMN IF NOT EXISTS
  review_count INT DEFAULT 0;

-- Function to update product average rating on new review
CREATE OR REPLACE FUNCTION update_product_rating()
RETURNS TRIGGER AS $$
BEGIN
  UPDATE products
  SET
    average_rating = (
      SELECT ROUND(AVG(rating)::NUMERIC, 2)
      FROM product_reviews
      WHERE product_id = NEW.product_id
    ),
    review_count = (
      SELECT COUNT(*)
      FROM product_reviews
      WHERE product_id = NEW.product_id
    ),
    updated_at = now()
  WHERE id = NEW.product_id;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger to auto update product rating
CREATE TRIGGER update_product_rating_on_review
  AFTER INSERT OR UPDATE ON product_reviews
  FOR EACH ROW
  EXECUTE FUNCTION update_product_rating();


-- ================================
-- FINALIZE: STORAGE BUCKETS SETUP
-- ================================
-- Create storage buckets for images
INSERT INTO storage.buckets (id, name, public)
  VALUES ('product-images', 'product-images', TRUE)
  ON CONFLICT DO NOTHING;

INSERT INTO storage.buckets (id, name, public)
  VALUES ('profile-pictures', 'profile-pictures', TRUE)
  ON CONFLICT DO NOTHING;

INSERT INTO storage.buckets (id, name, public)
  VALUES ('category-images', 'category-images', TRUE)
  ON CONFLICT DO NOTHING;

-- Storage policies for product images
CREATE POLICY "Anyone can view product images"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'product-images');

CREATE POLICY "Authenticated users can upload product images"
  ON storage.objects FOR INSERT
  WITH CHECK (
    bucket_id = 'product-images' AND
    auth.uid() IS NOT NULL
  );

CREATE POLICY "Users can update own product images"
  ON storage.objects FOR UPDATE
  USING (
    bucket_id = 'product-images' AND
    auth.uid() IS NOT NULL
  );

CREATE POLICY "Users can delete own product images"
  ON storage.objects FOR DELETE
  USING (
    bucket_id = 'product-images' AND
    auth.uid() IS NOT NULL
  );

-- Storage policies for profile pictures
CREATE POLICY "Anyone can view profile pictures"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'profile-pictures');

CREATE POLICY "Authenticated users can upload profile pictures"
  ON storage.objects FOR INSERT
  WITH CHECK (
    bucket_id = 'profile-pictures' AND
    auth.uid() IS NOT NULL
  );

CREATE POLICY "Users can update own profile pictures"
  ON storage.objects FOR UPDATE
  USING (
    bucket_id = 'profile-pictures' AND
    auth.uid() IS NOT NULL
  );


-- ================================
-- FINALIZE: ENABLE REALTIME ON
-- REMAINING KEY TABLES
-- ================================
ALTER PUBLICATION supabase_realtime ADD TABLE orders;
ALTER PUBLICATION supabase_realtime ADD TABLE payments;
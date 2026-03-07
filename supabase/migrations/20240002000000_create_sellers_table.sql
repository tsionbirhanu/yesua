-- Sellers table (artisan women who sell products)
CREATE TABLE sellers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  national_id TEXT UNIQUE NOT NULL,
  full_name TEXT NOT NULL,
  phone TEXT,
  bio TEXT,
  location TEXT,
  profile_picture TEXT,
  shop_name TEXT,
  shop_description TEXT,
  is_verified BOOLEAN DEFAULT FALSE,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Index for fast user_id lookup
CREATE INDEX idx_sellers_user_id ON sellers(user_id);

-- Index for location-based queries
CREATE INDEX idx_sellers_location ON sellers(location);

-- Index for verified sellers
CREATE INDEX idx_sellers_is_verified ON sellers(is_verified);

-- Reuse the update_updated_at_column function from users migration
CREATE TRIGGER update_sellers_updated_at
  BEFORE UPDATE ON sellers
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Row Level Security
ALTER TABLE sellers ENABLE ROW LEVEL SECURITY;

-- Policy: anyone can view verified active sellers (for marketplace browsing)
CREATE POLICY "Anyone can view active sellers"
  ON sellers FOR SELECT
  USING (is_active = TRUE);

-- Policy: sellers can update their own profile
CREATE POLICY "Sellers can update own profile"
  ON sellers FOR UPDATE
  USING (auth.uid()::text = user_id::text);

-- Policy: sellers can insert their own profile
CREATE POLICY "Sellers can insert own profile"
  ON sellers FOR INSERT
  WITH CHECK (auth.uid()::text = user_id::text);

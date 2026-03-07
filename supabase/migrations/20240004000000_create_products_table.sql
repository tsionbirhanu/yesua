-- Products table (handmade items listed by sellers or agents)
CREATE TABLE products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  seller_id UUID REFERENCES sellers(id) ON DELETE CASCADE,
  agent_id UUID REFERENCES agents(id) ON DELETE SET NULL,
  name TEXT NOT NULL,
  description TEXT,
  price NUMERIC NOT NULL CHECK (price >= 0),
  quantity INT DEFAULT 1 CHECK (quantity >= 0),
  category TEXT,
  images TEXT[], -- Supabase Storage URLs
  is_active BOOLEAN DEFAULT TRUE,
  is_featured BOOLEAN DEFAULT FALSE,
  views_count INT DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Index for fast seller_id lookup
CREATE INDEX idx_products_seller_id ON products(seller_id);

-- Index for fast agent_id lookup
CREATE INDEX idx_products_agent_id ON products(agent_id);

-- Index for category filtering
CREATE INDEX idx_products_category ON products(category);

-- Index for price range filtering
CREATE INDEX idx_products_price ON products(price);

-- Index for active products
CREATE INDEX idx_products_is_active ON products(is_active);

-- Full text search index on name and description
CREATE INDEX idx_products_search ON products
  USING GIN (to_tsvector('english', name || ' ' || COALESCE(description, '')));

-- Auto-update updated_at on row change
CREATE TRIGGER update_products_updated_at
  BEFORE UPDATE ON products
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Row Level Security
ALTER TABLE products ENABLE ROW LEVEL SECURITY;

-- Policy: anyone can view active products (marketplace browsing)
CREATE POLICY "Anyone can view active products"
  ON products FOR SELECT
  USING (is_active = TRUE);

-- Policy: sellers can insert their own products
CREATE POLICY "Sellers can insert own products"
  ON products FOR INSERT
  WITH CHECK (
    auth.uid()::text = (
      SELECT user_id::text FROM sellers WHERE id = seller_id
    )
  );

-- Policy: sellers can update their own products
CREATE POLICY "Sellers can update own products"
  ON products FOR UPDATE
  USING (
    auth.uid()::text = (
      SELECT user_id::text FROM sellers WHERE id = seller_id
    )
  );

-- Policy: sellers can delete their own products
CREATE POLICY "Sellers can delete own products"
  ON products FOR DELETE
  USING (
    auth.uid()::text = (
      SELECT user_id::text FROM sellers WHERE id = seller_id
    )
  );

-- Policy: agents can insert products on behalf of sellers they manage
CREATE POLICY "Agents can insert products for their sellers"
  ON products FOR INSERT
  WITH CHECK (
    auth.uid()::text = (
      SELECT user_id::text FROM agents WHERE id = agent_id
    )
  );

-- Policy: agents can update products they manage
CREATE POLICY "Agents can update products for their sellers"
  ON products FOR UPDATE
  USING (
    auth.uid()::text = (
      SELECT user_id::text FROM agents WHERE id = agent_id
    )
  );

-- Categories reference table for consistent categories
CREATE TABLE categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT UNIQUE NOT NULL,
  description TEXT,
  image TEXT,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Seed default categories for Ethiopian handmade products
INSERT INTO categories (name, description) VALUES
  ('Textiles', 'Handwoven fabrics, scarves, shawls and clothing'),
  ('Jewelry', 'Handcrafted necklaces, bracelets and earrings'),
  ('Pottery', 'Traditional clay pots, cups and decorative items'),
  ('Basketry', 'Woven baskets, trays and storage items'),
  ('Leather Goods', 'Handmade bags, belts and sandals'),
  ('Art & Paintings', 'Traditional Ethiopian paintings and artwork'),
  ('Home Decor', 'Handmade decorative items for the home'),
  ('Food & Spices', 'Traditional Ethiopian spices and food products');

-- Row Level Security for categories
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;

-- Policy: anyone can view active categories
CREATE POLICY "Anyone can view active categories"
  ON categories FOR SELECT
  USING (is_active = TRUE);

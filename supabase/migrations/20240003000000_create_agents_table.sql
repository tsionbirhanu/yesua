-- Agents table (female entrepreneurs who support low-literacy sellers)
CREATE TABLE agents (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  national_id TEXT UNIQUE NOT NULL,
  full_name TEXT NOT NULL,
  phone TEXT,
  profile_picture TEXT,
  location TEXT,
  bio TEXT,
  commission_rate NUMERIC DEFAULT 0.10,
  total_earnings NUMERIC DEFAULT 0.00,
  is_verified BOOLEAN DEFAULT FALSE,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Index for fast user_id lookup
CREATE INDEX idx_agents_user_id ON agents(user_id);

-- Index for location-based queries
CREATE INDEX idx_agents_location ON agents(location);

-- Index for verified agents
CREATE INDEX idx_agents_is_verified ON agents(is_verified);

-- Auto-update updated_at on row change
CREATE TRIGGER update_agents_updated_at
  BEFORE UPDATE ON agents
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Row Level Security
ALTER TABLE agents ENABLE ROW LEVEL SECURITY;

-- Policy: anyone can view active verified agents
CREATE POLICY "Anyone can view active agents"
  ON agents FOR SELECT
  USING (is_active = TRUE);

-- Policy: agents can update their own profile
CREATE POLICY "Agents can update own profile"
  ON agents FOR UPDATE
  USING (auth.uid()::text = user_id::text);

-- Policy: agents can insert their own profile
CREATE POLICY "Agents can insert own profile"
  ON agents FOR INSERT
  WITH CHECK (auth.uid()::text = user_id::text);

-- Agent-Seller relationship table
-- Tracks which agent manages which seller
CREATE TABLE agent_sellers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  agent_id UUID REFERENCES agents(id) ON DELETE CASCADE,
  seller_id UUID REFERENCES sellers(id) ON DELETE CASCADE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  UNIQUE(agent_id, seller_id)
);

-- Index for fast agent_id lookup
CREATE INDEX idx_agent_sellers_agent_id ON agent_sellers(agent_id);

-- Index for fast seller_id lookup
CREATE INDEX idx_agent_sellers_seller_id ON agent_sellers(seller_id);

-- Row Level Security for agent_sellers
ALTER TABLE agent_sellers ENABLE ROW LEVEL SECURITY;

-- Policy: agents can view their own seller relationships
CREATE POLICY "Agents can view own sellers"
  ON agent_sellers FOR SELECT
  USING (
    auth.uid()::text = (
      SELECT user_id::text FROM agents WHERE id = agent_id
    )
  );

-- Policy: agents can insert seller relationships
CREATE POLICY "Agents can insert seller relationships"
  ON agent_sellers FOR INSERT
  WITH CHECK (
    auth.uid()::text = (
      SELECT user_id::text FROM agents WHERE id = agent_id
    )
  );

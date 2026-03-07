-- Orders table (tracks buyer purchases)
CREATE TABLE orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  buyer_id UUID REFERENCES users(id) ON DELETE SET NULL,
  seller_id UUID REFERENCES sellers(id) ON DELETE SET NULL,
  product_id UUID REFERENCES products(id) ON DELETE SET NULL,
  agent_id UUID REFERENCES agents(id) ON DELETE SET NULL,
  quantity INT DEFAULT 1 CHECK (quantity > 0),
  unit_price NUMERIC NOT NULL CHECK (unit_price >= 0),
  total_amount NUMERIC NOT NULL CHECK (total_amount >= 0),
  status TEXT CHECK (
    status IN ('pending','confirmed','shipped','delivered','cancelled')
  ) DEFAULT 'pending',
  delivery_address TEXT,
  delivery_notes TEXT,
  cancelled_reason TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Index for buyer order history
CREATE INDEX idx_orders_buyer_id ON orders(buyer_id);

-- Index for seller order management
CREATE INDEX idx_orders_seller_id ON orders(seller_id);

-- Index for product order tracking
CREATE INDEX idx_orders_product_id ON orders(product_id);

-- Index for agent order tracking
CREATE INDEX idx_orders_agent_id ON orders(agent_id);

-- Index for order status filtering
CREATE INDEX idx_orders_status ON orders(status);

-- Index for date-based queries
CREATE INDEX idx_orders_created_at ON orders(created_at);

-- Auto-update updated_at on row change
CREATE TRIGGER update_orders_updated_at
  BEFORE UPDATE ON orders
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Row Level Security
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

-- Policy: buyers can view their own orders
CREATE POLICY "Buyers can view own orders"
  ON orders FOR SELECT
  USING (auth.uid()::text = buyer_id::text);

-- Policy: sellers can view orders for their products
CREATE POLICY "Sellers can view their product orders"
  ON orders FOR SELECT
  USING (
    auth.uid()::text = (
      SELECT user_id::text FROM sellers WHERE id = seller_id
    )
  );

-- Policy: agents can view orders they are involved in
CREATE POLICY "Agents can view their orders"
  ON orders FOR SELECT
  USING (
    auth.uid()::text = (
      SELECT user_id::text FROM agents WHERE id = agent_id
    )
  );

-- Policy: buyers can insert their own orders
CREATE POLICY "Buyers can place orders"
  ON orders FOR INSERT
  WITH CHECK (auth.uid()::text = buyer_id::text);

-- Policy: sellers can update order status
CREATE POLICY "Sellers can update order status"
  ON orders FOR UPDATE
  USING (
    auth.uid()::text = (
      SELECT user_id::text FROM sellers WHERE id = seller_id
    )
  );

-- Policy: buyers can cancel their own pending orders
CREATE POLICY "Buyers can cancel own orders"
  ON orders FOR UPDATE
  USING (
    auth.uid()::text = buyer_id::text
    AND status = 'pending'
  );

-- Order status history table to track all status changes
CREATE TABLE order_status_history (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID REFERENCES orders(id) ON DELETE CASCADE,
  old_status TEXT,
  new_status TEXT NOT NULL,
  changed_by UUID REFERENCES users(id) ON DELETE SET NULL,
  note TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Index for fast order history lookup
CREATE INDEX idx_order_status_history_order_id
  ON order_status_history(order_id);

-- Row Level Security for order_status_history
ALTER TABLE order_status_history ENABLE ROW LEVEL SECURITY;

-- Policy: buyers can view status history of their orders
CREATE POLICY "Buyers can view own order history"
  ON order_status_history FOR SELECT
  USING (
    auth.uid()::text = (
      SELECT buyer_id::text FROM orders WHERE id = order_id
    )
  );

-- Policy: sellers can view status history of their orders
CREATE POLICY "Sellers can view their order history"
  ON order_status_history FOR SELECT
  USING (
    auth.uid()::text = (
      SELECT user_id::text FROM sellers
      WHERE id = (SELECT seller_id FROM orders WHERE id = order_id)
    )
  );

-- Function to automatically log order status changes
CREATE OR REPLACE FUNCTION log_order_status_change()
RETURNS TRIGGER AS $$
BEGIN
  IF OLD.status IS DISTINCT FROM NEW.status THEN
    INSERT INTO order_status_history (
      order_id, old_status, new_status, changed_by
    ) VALUES (
      NEW.id, OLD.status, NEW.status, auth.uid()
    );
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger to auto log status changes
CREATE TRIGGER log_order_status_changes
  AFTER UPDATE ON orders
  FOR EACH ROW
  EXECUTE FUNCTION log_order_status_change();

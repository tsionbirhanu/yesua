-- Payments table (tracks all payment transactions)
CREATE TABLE payments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID REFERENCES orders(id) ON DELETE SET NULL,
  buyer_id UUID REFERENCES users(id) ON DELETE SET NULL,
  payment_method TEXT CHECK (
    payment_method IN ('mpesa', 'telebirr', 'card', 'cash')
  ) NOT NULL,
  amount NUMERIC NOT NULL CHECK (amount > 0),
  currency TEXT DEFAULT 'ETB',
  transaction_id TEXT UNIQUE,
  payment_phone TEXT,
  status TEXT CHECK (
    status IN ('pending', 'success', 'failed', 'refunded')
  ) DEFAULT 'pending',
  payment_response JSONB,
  paid_at TIMESTAMP WITH TIME ZONE,
  refunded_at TIMESTAMP WITH TIME ZONE,
  refund_reason TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Index for fast order_id lookup
CREATE INDEX idx_payments_order_id ON payments(order_id);

-- Index for fast buyer_id lookup
CREATE INDEX idx_payments_buyer_id ON payments(buyer_id);

-- Index for transaction_id lookup
CREATE INDEX idx_payments_transaction_id ON payments(transaction_id);

-- Index for payment status filtering
CREATE INDEX idx_payments_status ON payments(status);

-- Index for payment method filtering
CREATE INDEX idx_payments_method ON payments(payment_method);

-- Auto-update updated_at on row change
CREATE TRIGGER update_payments_updated_at
  BEFORE UPDATE ON payments
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Function to auto update order status when payment succeeds
CREATE OR REPLACE FUNCTION update_order_on_payment()
RETURNS TRIGGER AS $$
BEGIN
  -- When payment succeeds update the linked order to confirmed
  IF NEW.status = 'success' AND OLD.status != 'success' THEN
    UPDATE orders
    SET status = 'confirmed', updated_at = now()
    WHERE id = NEW.order_id;
  END IF;

  -- When payment fails update the linked order to cancelled
  IF NEW.status = 'failed' AND OLD.status != 'failed' THEN
    UPDATE orders
    SET
      status = 'cancelled',
      cancelled_reason = 'Payment failed',
      updated_at = now()
    WHERE id = NEW.order_id AND status = 'pending';
  END IF;

  -- Set paid_at timestamp when payment succeeds
  IF NEW.status = 'success' AND OLD.status != 'success' THEN
    NEW.paid_at = now();
  END IF;

  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger to auto update order on payment status change
CREATE TRIGGER update_order_on_payment_change
  BEFORE UPDATE ON payments
  FOR EACH ROW
  EXECUTE FUNCTION update_order_on_payment();

-- Row Level Security
ALTER TABLE payments ENABLE ROW LEVEL SECURITY;

-- Policy: buyers can view their own payments
CREATE POLICY "Buyers can view own payments"
  ON payments FOR SELECT
  USING (auth.uid()::text = buyer_id::text);

-- Policy: sellers can view payments for their orders
CREATE POLICY "Sellers can view payments for their orders"
  ON payments FOR SELECT
  USING (
    auth.uid()::text = (
      SELECT user_id::text FROM sellers
      WHERE id = (SELECT seller_id FROM orders WHERE id = order_id)
    )
  );

-- Policy: buyers can insert payments for their own orders
CREATE POLICY "Buyers can create payments"
  ON payments FOR INSERT
  WITH CHECK (auth.uid()::text = buyer_id::text);

-- Policy: system can update payment status (via service role)
CREATE POLICY "Service role can update payments"
  ON payments FOR UPDATE
  USING (auth.uid() IS NOT NULL);

-- Agent commissions table to track agent earnings per order
CREATE TABLE agent_commissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  agent_id UUID REFERENCES agents(id) ON DELETE SET NULL,
  order_id UUID REFERENCES orders(id) ON DELETE SET NULL,
  payment_id UUID REFERENCES payments(id) ON DELETE SET NULL,
  commission_rate NUMERIC NOT NULL,
  commission_amount NUMERIC NOT NULL CHECK (commission_amount >= 0),
  status TEXT CHECK (
    status IN ('pending', 'paid', 'cancelled')
  ) DEFAULT 'pending',
  paid_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Index for fast agent_id lookup
CREATE INDEX idx_agent_commissions_agent_id ON agent_commissions(agent_id);

-- Index for fast order_id lookup
CREATE INDEX idx_agent_commissions_order_id ON agent_commissions(order_id);

-- Index for commission status
CREATE INDEX idx_agent_commissions_status ON agent_commissions(status);

-- Auto-update updated_at
CREATE TRIGGER update_agent_commissions_updated_at
  BEFORE UPDATE ON agent_commissions
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Row Level Security for agent_commissions
ALTER TABLE agent_commissions ENABLE ROW LEVEL SECURITY;

-- Policy: agents can view their own commissions
CREATE POLICY "Agents can view own commissions"
  ON agent_commissions FOR SELECT
  USING (
    auth.uid()::text = (
      SELECT user_id::text FROM agents WHERE id = agent_id
    )
  );

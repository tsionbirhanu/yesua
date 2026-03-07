-- ================================
-- FAVORITES TABLE
-- ================================
-- Tracks products saved/liked by buyers
CREATE TABLE favorites (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  product_id UUID REFERENCES products(id) ON DELETE CASCADE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  UNIQUE(user_id, product_id)
);

-- Index for fast user favorites lookup
CREATE INDEX idx_favorites_user_id ON favorites(user_id);

-- Index for fast product favorites count
CREATE INDEX idx_favorites_product_id ON favorites(product_id);

-- Row Level Security
ALTER TABLE favorites ENABLE ROW LEVEL SECURITY;

-- Policy: buyers can view their own favorites
CREATE POLICY "Users can view own favorites"
  ON favorites FOR SELECT
  USING (auth.uid()::text = user_id::text);

-- Policy: buyers can add favorites
CREATE POLICY "Users can add favorites"
  ON favorites FOR INSERT
  WITH CHECK (auth.uid()::text = user_id::text);

-- Policy: buyers can remove their own favorites
CREATE POLICY "Users can remove own favorites"
  ON favorites FOR DELETE
  USING (auth.uid()::text = user_id::text);


-- ================================
-- CONVERSATIONS TABLE
-- ================================
-- Groups messages between two users
CREATE TABLE conversations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  buyer_id UUID REFERENCES users(id) ON DELETE SET NULL,
  seller_id UUID REFERENCES users(id) ON DELETE SET NULL,
  product_id UUID REFERENCES products(id) ON DELETE SET NULL,
  last_message TEXT,
  last_message_at TIMESTAMP WITH TIME ZONE,
  buyer_unread_count INT DEFAULT 0,
  seller_unread_count INT DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  UNIQUE(buyer_id, seller_id, product_id)
);

-- Index for buyer conversations
CREATE INDEX idx_conversations_buyer_id ON conversations(buyer_id);

-- Index for seller conversations
CREATE INDEX idx_conversations_seller_id ON conversations(seller_id);

-- Index for product conversations
CREATE INDEX idx_conversations_product_id ON conversations(product_id);

-- Auto-update updated_at
CREATE TRIGGER update_conversations_updated_at
  BEFORE UPDATE ON conversations
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Row Level Security
ALTER TABLE conversations ENABLE ROW LEVEL SECURITY;

-- Policy: participants can view their own conversations
CREATE POLICY "Users can view own conversations"
  ON conversations FOR SELECT
  USING (
    auth.uid()::text = buyer_id::text OR
    auth.uid()::text = seller_id::text
  );

-- Policy: buyers can create conversations
CREATE POLICY "Buyers can create conversations"
  ON conversations FOR INSERT
  WITH CHECK (auth.uid()::text = buyer_id::text);

-- Policy: participants can update conversation (mark read etc)
CREATE POLICY "Participants can update conversations"
  ON conversations FOR UPDATE
  USING (
    auth.uid()::text = buyer_id::text OR
    auth.uid()::text = seller_id::text
  );


-- ================================
-- MESSAGES TABLE
-- ================================
-- Stores individual chat messages
CREATE TABLE messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  conversation_id UUID REFERENCES conversations(id) ON DELETE CASCADE,
  sender_id UUID REFERENCES users(id) ON DELETE SET NULL,
  receiver_id UUID REFERENCES users(id) ON DELETE SET NULL,
  order_id UUID REFERENCES orders(id) ON DELETE SET NULL,
  message TEXT NOT NULL,
  message_type TEXT CHECK (
    message_type IN ('text', 'image', 'order_ref')
  ) DEFAULT 'text',
  is_read BOOLEAN DEFAULT FALSE,
  read_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Index for conversation messages
CREATE INDEX idx_messages_conversation_id ON messages(conversation_id);

-- Index for sender lookup
CREATE INDEX idx_messages_sender_id ON messages(sender_id);

-- Index for receiver lookup
CREATE INDEX idx_messages_receiver_id ON messages(receiver_id);

-- Index for unread messages
CREATE INDEX idx_messages_is_read ON messages(is_read);

-- Function to update conversation on new message
CREATE OR REPLACE FUNCTION update_conversation_on_message()
RETURNS TRIGGER AS $$
BEGIN
  UPDATE conversations
  SET
    last_message = NEW.message,
    last_message_at = NEW.created_at,
    updated_at = now(),
    buyer_unread_count = CASE
      WHEN NEW.receiver_id = buyer_id THEN buyer_unread_count + 1
      ELSE buyer_unread_count
    END,
    seller_unread_count = CASE
      WHEN NEW.receiver_id = seller_id THEN seller_unread_count + 1
      ELSE seller_unread_count
    END
  WHERE id = NEW.conversation_id;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger to update conversation on new message
CREATE TRIGGER update_conversation_after_message
  AFTER INSERT ON messages
  FOR EACH ROW
  EXECUTE FUNCTION update_conversation_on_message();

-- Row Level Security
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;

-- Policy: participants can view messages in their conversations
CREATE POLICY "Participants can view messages"
  ON messages FOR SELECT
  USING (
    auth.uid()::text = sender_id::text OR
    auth.uid()::text = receiver_id::text
  );

-- Policy: authenticated users can send messages
CREATE POLICY "Authenticated users can send messages"
  ON messages FOR INSERT
  WITH CHECK (auth.uid()::text = sender_id::text);

-- Policy: receivers can mark messages as read
CREATE POLICY "Receivers can mark messages read"
  ON messages FOR UPDATE
  USING (auth.uid()::text = receiver_id::text);


-- ================================
-- NOTIFICATIONS TABLE
-- ================================
CREATE TABLE notifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  body TEXT NOT NULL,
  type TEXT CHECK (
    type IN (
      'new_order',
      'order_update',
      'payment_success',
      'payment_failed',
      'new_message',
      'ai_suggestion',
      'system'
    )
  ) NOT NULL,
  reference_id UUID,
  reference_type TEXT,
  is_read BOOLEAN DEFAULT FALSE,
  read_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Index for fast user notifications lookup
CREATE INDEX idx_notifications_user_id ON notifications(user_id);

-- Index for unread notifications
CREATE INDEX idx_notifications_is_read ON notifications(is_read);

-- Index for notification type
CREATE INDEX idx_notifications_type ON notifications(type);

-- Row Level Security
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;

-- Policy: users can view their own notifications
CREATE POLICY "Users can view own notifications"
  ON notifications FOR SELECT
  USING (auth.uid()::text = user_id::text);

-- Policy: users can mark their own notifications as read
CREATE POLICY "Users can update own notifications"
  ON notifications FOR UPDATE
  USING (auth.uid()::text = user_id::text);

-- Enable Supabase Realtime on messages and notifications
ALTER PUBLICATION supabase_realtime ADD TABLE messages;
ALTER PUBLICATION supabase_realtime ADD TABLE notifications;
ALTER PUBLICATION supabase_realtime ADD TABLE conversations;

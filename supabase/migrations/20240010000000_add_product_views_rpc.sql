-- RPC function to safely increment product views_count atomically
CREATE OR REPLACE FUNCTION increment_product_views(product_id UUID)
RETURNS void AS $$
BEGIN
  UPDATE products
  SET views_count = COALESCE(views_count, 0) + 1
  WHERE id = product_id AND is_active = TRUE;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

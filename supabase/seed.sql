-- ============================================================
-- YESUA MARKETPLACE — DATABASE SEED FILE
-- ============================================================
-- Description : Realistic development & testing data.
-- Covers      : Auth users · Public user profiles
--               Seller & agent profiles · Agent-seller links
--               40 products across all 8 categories
--               5 sample orders · 7 product reviews
--               10 buyer favorites
-- Password    : Every seeded account uses  →  Seed@Yesua2024!
-- Run via     : Supabase SQL Editor (local or cloud)
--               or:  supabase db seed  (CLI)
-- Requires    : All 10 migrations applied before running.
-- ============================================================

-- ============================================================
-- UUID KEY
-- ============================================================
-- Admin user          : 00000000-0000-0000-0000-000000000001
-- Buyers    01-03     : 00000000-0000-0000-0000-00000000000{2-4}
-- Seller users  11-14 : 00000000-0000-0000-0000-0000000000{11-14}
-- Agent users   21-22 : 00000000-0000-0000-0000-0000000000{21-22}
-- Seller profiles 31-34: 00000000-0000-0000-0000-0000000000{31-34}
-- Agent profiles  41-42: 00000000-0000-0000-0000-0000000000{41-42}
-- Products  1001-1075  : 00000000-0000-0000-0000-0000000010{01-75}
-- Orders    2001-2005  : 00000000-0000-0000-0000-0000000020{01-05}
-- Reviews   3001-3007  : 00000000-0000-0000-0000-0000000030{01-07}
-- ============================================================


-- ============================================================
-- OPTIONAL RESET — uncomment for a full clean re-seed
-- ============================================================
-- TRUNCATE TABLE
--   product_reviews, favorites, orders,
--   products, agent_sellers, agents, sellers
--   RESTART IDENTITY CASCADE;
-- DELETE FROM public.users
--   WHERE id::text LIKE '00000000-0000-0000-0000-0000000000%';
-- DELETE FROM auth.users
--   WHERE email LIKE '%@yesua.et' OR email IN (
--     'amira.tadesse@gmail.com','kofi.mensah@gmail.com','liya.bekele@gmail.com'
--   );
-- ============================================================


-- ============================================================
-- SECTION 1 — AUTH USERS
-- Creates Supabase Auth accounts. Passwords hashed via
-- pgcrypto crypt() — the extension is loaded in migration 1.
-- ============================================================

INSERT INTO auth.users (
  id,
  instance_id,
  aud,
  role,
  email,
  encrypted_password,
  email_confirmed_at,
  raw_app_meta_data,
  raw_user_meta_data,
  created_at,
  updated_at
)
VALUES
  -- ── Admin ───────────────────────────────────────────────
  (
    '00000000-0000-0000-0000-000000000001',
    '00000000-0000-0000-0000-000000000000',
    'authenticated', 'authenticated',
    'admin@yesua.et',
    crypt('Seed@Yesua2024!', gen_salt('bf', 10)),
    now(),
    '{"provider":"email","providers":["email"]}'::jsonb,
    '{"full_name":"Yesua Admin"}'::jsonb,
    now(), now()
  ),

  -- ── Buyers ──────────────────────────────────────────────
  (
    '00000000-0000-0000-0000-000000000002',
    '00000000-0000-0000-0000-000000000000',
    'authenticated', 'authenticated',
    'amira.tadesse@gmail.com',
    crypt('Seed@Yesua2024!', gen_salt('bf', 10)),
    now(),
    '{"provider":"email","providers":["email"]}'::jsonb,
    '{"full_name":"Amira Tadesse"}'::jsonb,
    now(), now()
  ),
  (
    '00000000-0000-0000-0000-000000000003',
    '00000000-0000-0000-0000-000000000000',
    'authenticated', 'authenticated',
    'kofi.mensah@gmail.com',
    crypt('Seed@Yesua2024!', gen_salt('bf', 10)),
    now(),
    '{"provider":"email","providers":["email"]}'::jsonb,
    '{"full_name":"Kofi Mensah"}'::jsonb,
    now(), now()
  ),
  (
    '00000000-0000-0000-0000-000000000004',
    '00000000-0000-0000-0000-000000000000',
    'authenticated', 'authenticated',
    'liya.bekele@gmail.com',
    crypt('Seed@Yesua2024!', gen_salt('bf', 10)),
    now(),
    '{"provider":"email","providers":["email"]}'::jsonb,
    '{"full_name":"Liya Bekele"}'::jsonb,
    now(), now()
  ),

  -- ── Sellers ─────────────────────────────────────────────
  (
    '00000000-0000-0000-0000-000000000011',
    '00000000-0000-0000-0000-000000000000',
    'authenticated', 'authenticated',
    'fatima.ali@yesua.et',
    crypt('Seed@Yesua2024!', gen_salt('bf', 10)),
    now(),
    '{"provider":"email","providers":["email"]}'::jsonb,
    '{"full_name":"Fatima Ali"}'::jsonb,
    now(), now()
  ),
  (
    '00000000-0000-0000-0000-000000000012',
    '00000000-0000-0000-0000-000000000000',
    'authenticated', 'authenticated',
    'tigist.haile@yesua.et',
    crypt('Seed@Yesua2024!', gen_salt('bf', 10)),
    now(),
    '{"provider":"email","providers":["email"]}'::jsonb,
    '{"full_name":"Tigist Haile"}'::jsonb,
    now(), now()
  ),
  (
    '00000000-0000-0000-0000-000000000013',
    '00000000-0000-0000-0000-000000000000',
    'authenticated', 'authenticated',
    'mekdes.worku@yesua.et',
    crypt('Seed@Yesua2024!', gen_salt('bf', 10)),
    now(),
    '{"provider":"email","providers":["email"]}'::jsonb,
    '{"full_name":"Mekdes Worku"}'::jsonb,
    now(), now()
  ),
  (
    '00000000-0000-0000-0000-000000000014',
    '00000000-0000-0000-0000-000000000000',
    'authenticated', 'authenticated',
    'hana.solomon@yesua.et',
    crypt('Seed@Yesua2024!', gen_salt('bf', 10)),
    now(),
    '{"provider":"email","providers":["email"]}'::jsonb,
    '{"full_name":"Hana Solomon"}'::jsonb,
    now(), now()
  ),

  -- ── Agents ──────────────────────────────────────────────
  (
    '00000000-0000-0000-0000-000000000021',
    '00000000-0000-0000-0000-000000000000',
    'authenticated', 'authenticated',
    'selam.girma@yesua.et',
    crypt('Seed@Yesua2024!', gen_salt('bf', 10)),
    now(),
    '{"provider":"email","providers":["email"]}'::jsonb,
    '{"full_name":"Selam Girma"}'::jsonb,
    now(), now()
  ),
  (
    '00000000-0000-0000-0000-000000000022',
    '00000000-0000-0000-0000-000000000000',
    'authenticated', 'authenticated',
    'beza.negash@yesua.et',
    crypt('Seed@Yesua2024!', gen_salt('bf', 10)),
    now(),
    '{"provider":"email","providers":["email"]}'::jsonb,
    '{"full_name":"Beza Negash"}'::jsonb,
    now(), now()
  )
ON CONFLICT (id) DO NOTHING;


-- ============================================================
-- SECTION 2 — PUBLIC USER PROFILES
-- ============================================================

INSERT INTO public.users
  (id, email, password_hash, full_name, phone, role, is_active)
VALUES
  -- Admin
  ('00000000-0000-0000-0000-000000000001',
   'admin@yesua.et', 'managed_by_supabase_auth',
   'Yesua Admin', '+251911000001', 'admin', TRUE),

  -- Buyers
  ('00000000-0000-0000-0000-000000000002',
   'amira.tadesse@gmail.com', 'managed_by_supabase_auth',
   'Amira Tadesse', '+251911000002', 'buyer', TRUE),
  ('00000000-0000-0000-0000-000000000003',
   'kofi.mensah@gmail.com', 'managed_by_supabase_auth',
   'Kofi Mensah', '+251922000003', 'buyer', TRUE),
  ('00000000-0000-0000-0000-000000000004',
   'liya.bekele@gmail.com', 'managed_by_supabase_auth',
   'Liya Bekele', '+251933000004', 'buyer', TRUE),

  -- Sellers
  ('00000000-0000-0000-0000-000000000011',
   'fatima.ali@yesua.et', 'managed_by_supabase_auth',
   'Fatima Ali', '+251911100011', 'seller', TRUE),
  ('00000000-0000-0000-0000-000000000012',
   'tigist.haile@yesua.et', 'managed_by_supabase_auth',
   'Tigist Haile', '+251922100012', 'seller', TRUE),
  ('00000000-0000-0000-0000-000000000013',
   'mekdes.worku@yesua.et', 'managed_by_supabase_auth',
   'Mekdes Worku', '+251933100013', 'seller', TRUE),
  ('00000000-0000-0000-0000-000000000014',
   'hana.solomon@yesua.et', 'managed_by_supabase_auth',
   'Hana Solomon', '+251944100014', 'seller', TRUE),

  -- Agents
  ('00000000-0000-0000-0000-000000000021',
   'selam.girma@yesua.et', 'managed_by_supabase_auth',
   'Selam Girma', '+251911200021', 'agent', TRUE),
  ('00000000-0000-0000-0000-000000000022',
   'beza.negash@yesua.et', 'managed_by_supabase_auth',
   'Beza Negash', '+251922200022', 'agent', TRUE)
ON CONFLICT (id) DO NOTHING;


-- ============================================================
-- SECTION 3 — SELLER PROFILES
-- Seller 1  Fatima  (Addis Ababa) — Textiles + Jewelry
-- Seller 2  Tigist  (Bahir Dar)   — Pottery  + Basketry
-- Seller 3  Mekdes  (Gondar)      — Leather  + Art
-- Seller 4  Hana    (Dire Dawa)   — Home Dec + Food & Spices
-- ============================================================

INSERT INTO public.sellers (
  id, user_id, national_id, full_name, phone,
  bio, location, shop_name, shop_description,
  profile_picture,
  is_verified, is_active, verification_status,
  verified_at, years_of_experience
)
VALUES
  -- ── Seller 1: Fatima Ali ────────────────────────────────
  (
    '00000000-0000-0000-0000-000000000031',
    '00000000-0000-0000-0000-000000000011',
    'ETH-NAT-S001', 'Fatima Ali', '+251911100011',
    'Master weaver from Addis Ababa with over 12 years of experience creating traditional Ethiopian textiles and hand-crafted silver jewelry. Each piece tells a story of our heritage.',
    'Addis Ababa, Bole Sub-city',
    'Fatima Handcraft Studio',
    'Traditional Ethiopian textiles, handwoven fabrics, and silver jewelry crafted with love and precision. Every item is made by hand using techniques passed down through generations.',
    'profile-pictures/sellers/fatima-ali.jpg',
    TRUE, TRUE, 'approved',
    now() - INTERVAL '30 days', 12
  ),
  -- ── Seller 2: Tigist Haile ──────────────────────────────
  (
    '00000000-0000-0000-0000-000000000032',
    '00000000-0000-0000-0000-000000000012',
    'ETH-NAT-S002', 'Tigist Haile', '+251922100012',
    'Pottery artist and basketry weaver from Bahir Dar. My clay work is inspired by traditional Amhara pottery styles. I also weave colorful Ethiopian gift baskets for ceremonies and export.',
    'Bahir Dar, Amhara Region',
    'Tigist Clay & Weave',
    'Handmade ceramics and traditional woven baskets. Specializing in functional art — beautiful jebenas for coffee ceremonies and decorative mesob baskets.',
    'profile-pictures/sellers/tigist-haile.jpg',
    TRUE, TRUE, 'approved',
    now() - INTERVAL '25 days', 8
  ),
  -- ── Seller 3: Mekdes Worku ──────────────────────────────
  (
    '00000000-0000-0000-0000-000000000033',
    '00000000-0000-0000-0000-000000000013',
    'ETH-NAT-S003', 'Mekdes Worku', '+251933100013',
    'Leather artisan and visual artist from Gondar. I produce premium hand-stitched leather goods and traditional Ethiopian paintings sold locally and internationally.',
    'Gondar, Amhara Region',
    'Mekdes Leather & Art',
    'Premium handmade leather bags, belts, and sandals alongside authentic Ethiopian paintings. All leather is locally sourced and tanned using traditional methods.',
    'profile-pictures/sellers/mekdes-worku.jpg',
    TRUE, TRUE, 'approved',
    now() - INTERVAL '20 days', 15
  ),
  -- ── Seller 4: Hana Solomon ──────────────────────────────
  (
    '00000000-0000-0000-0000-000000000034',
    '00000000-0000-0000-0000-000000000014',
    'ETH-NAT-S004', 'Hana Solomon', '+251944100014',
    'Home decor artisan and organic spice producer from Dire Dawa. I create beautiful handmade home accessories and package the finest Ethiopian spices and honey for local and export markets.',
    'Dire Dawa, Eastern Ethiopia',
    'Hana Home & Spice',
    'Handmade home decoration pieces paired with premium organic Ethiopian spices and honey. Bringing the warmth and flavors of Ethiopian homes to the world.',
    'profile-pictures/sellers/hana-solomon.jpg',
    FALSE, TRUE, 'pending',
    NULL, 5
  )
ON CONFLICT (id) DO NOTHING;


-- ============================================================
-- SECTION 4 — AGENT PROFILES
-- Agent 1  Selam Girma  (Addis Ababa) — manages Fatima + Tigist
-- Agent 2  Beza Negash  (Gondar)      — manages Mekdes + Hana
-- ============================================================

INSERT INTO public.agents (
  id, user_id, national_id, full_name, phone,
  bio, location, profile_picture,
  commission_rate, total_earnings,
  is_verified, is_active, verification_status,
  verified_at, years_of_experience,
  operating_area, city
)
VALUES
  -- ── Agent 1: Selam Girma ────────────────────────────────
  (
    '00000000-0000-0000-0000-000000000041',
    '00000000-0000-0000-0000-000000000021',
    'ETH-NAT-A001', 'Selam Girma', '+251911200021',
    'Digital entrepreneur supporting artisan women in Addis Ababa and Bahir Dar. I help low-literacy sellers list their products, manage orders, and grow their online businesses.',
    'Addis Ababa, Kirkos Sub-city',
    'profile-pictures/agents/selam-girma.jpg',
    0.10, 4850.00,
    TRUE, TRUE, 'approved',
    now() - INTERVAL '45 days', 3,
    'Addis Ababa & Bahir Dar Region', 'Addis Ababa'
  ),
  -- ── Agent 2: Beza Negash ────────────────────────────────
  (
    '00000000-0000-0000-0000-000000000042',
    '00000000-0000-0000-0000-000000000022',
    'ETH-NAT-A002', 'Beza Negash', '+251922200022',
    'Female entrepreneur from Gondar supporting artisan sellers across Northern Ethiopia. Specializing in leather and traditional arts. Fluent in Amharic, Tigrinya, and English.',
    'Gondar, Amhara Region',
    'profile-pictures/agents/beza-negash.jpg',
    0.12, 7200.00,
    TRUE, TRUE, 'approved',
    now() - INTERVAL '40 days', 5,
    'Gondar, Axum & Dire Dawa', 'Gondar'
  )
ON CONFLICT (id) DO NOTHING;


-- ============================================================
-- SECTION 5 — AGENT-SELLER RELATIONSHIPS
-- ============================================================

INSERT INTO public.agent_sellers (agent_id, seller_id)
VALUES
  -- Selam manages Fatima (textiles/jewelry) and Tigist (pottery/basketry)
  ('00000000-0000-0000-0000-000000000041', '00000000-0000-0000-0000-000000000031'),
  ('00000000-0000-0000-0000-000000000041', '00000000-0000-0000-0000-000000000032'),
  -- Beza manages Mekdes (leather/art) and Hana (home/food)
  ('00000000-0000-0000-0000-000000000042', '00000000-0000-0000-0000-000000000033'),
  ('00000000-0000-0000-0000-000000000042', '00000000-0000-0000-0000-000000000034')
ON CONFLICT (agent_id, seller_id) DO NOTHING;


-- ============================================================
-- SECTION 6 — PRODUCTS  (40 items · 8 categories × 5)
-- agent_id = NULL means the seller listed the product directly
-- ============================================================

INSERT INTO public.products (
  id, seller_id, agent_id,
  name, description,
  price, quantity, category, images,
  is_active, is_featured, views_count
)
VALUES

-- ════════════════════════════════════════════════════════════
-- TEXTILES  (Fatima / seller 0031)
-- ════════════════════════════════════════════════════════════
  (
    '00000000-0000-0000-0000-000000001001',
    '00000000-0000-0000-0000-000000000031',
    '00000000-0000-0000-0000-000000000041',     -- listed by Selam
    'Ethiopian Handwoven Gabi',
    'A premium handwoven Ethiopian Gabi (blanket/shawl) made from 100% organic cotton. The traditional white weave features subtle geometric pattern borders in blue and gold. Warm, lightweight, and perfect for cool evenings. Each piece takes 3–4 days to weave on a traditional hand loom.',
    850.00, 12, 'Textiles',
    ARRAY['product-images/textiles/gabi-white-001.jpg','product-images/textiles/gabi-white-002.jpg'],
    TRUE, TRUE, 243
  ),
  (
    '00000000-0000-0000-0000-000000001002',
    '00000000-0000-0000-0000-000000000031',
    NULL,
    'Traditional Habesha Kemis',
    'Elegant traditional Ethiopian Habesha Kemis (dress) hand-embroidered at the collar and cuffs with fine Tibeb patterns in red, gold, and green. Made from high-quality cotton fabric woven on traditional hand looms. Available in sizes S, M, L, XL.',
    1200.00, 7, 'Textiles',
    ARRAY['product-images/textiles/habesha-kemis-001.jpg','product-images/textiles/habesha-kemis-002.jpg'],
    TRUE, TRUE, 389
  ),
  (
    '00000000-0000-0000-0000-000000001003',
    '00000000-0000-0000-0000-000000000031',
    NULL,
    'Handwoven Cotton Scarf',
    'Lightweight cotton scarf handwoven in a diamond pattern with colorful striped borders. Versatile accessory perfect for any season. Available in indigo blue, terracotta red, and forest green. Dimensions: 180 cm × 60 cm.',
    350.00, 25, 'Textiles',
    ARRAY['product-images/textiles/cotton-scarf-001.jpg'],
    TRUE, FALSE, 112
  ),
  (
    '00000000-0000-0000-0000-000000001004',
    '00000000-0000-0000-0000-000000000031',
    '00000000-0000-0000-0000-000000000041',     -- listed by Selam
    'Netela Shawl — White & Gold',
    'Traditional Ethiopian Netela — a fine, semi-transparent white cotton shawl with a handwoven golden Tibeb border. Worn daily by Ethiopian Orthodox Christian women. Measures 250 cm × 90 cm. Suitable for church, ceremonies, and casual draping.',
    450.00, 18, 'Textiles',
    ARRAY['product-images/textiles/netela-gold-001.jpg','product-images/textiles/netela-gold-002.jpg'],
    TRUE, FALSE, 178
  ),
  (
    '00000000-0000-0000-0000-000000001005',
    '00000000-0000-0000-0000-000000000031',
    NULL,
    'Hand-Embroidered Table Runner',
    'Beautiful hand-embroidered table runner featuring traditional Ethiopian cross motifs and geometric patterns in vibrant colors on white cotton. Perfect for dining tables or as a decorative dresser runner. Size: 180 cm × 35 cm.',
    280.00, 30, 'Textiles',
    ARRAY['product-images/textiles/table-runner-001.jpg'],
    TRUE, FALSE, 67
  ),

-- ════════════════════════════════════════════════════════════
-- JEWELRY  (Fatima / seller 0031)
-- ════════════════════════════════════════════════════════════
  (
    '00000000-0000-0000-0000-000000001011',
    '00000000-0000-0000-0000-000000000031',
    '00000000-0000-0000-0000-000000000041',     -- listed by Selam
    'Silver Coptic Cross Necklace',
    'Handcrafted sterling silver Coptic cross pendant on an 18-inch silver chain. The cross features intricate filigree work inspired by ancient Ethiopian Orthodox church art. Each piece is unique — no two are identical. Comes in a handmade fabric gift pouch.',
    1500.00, 6, 'Jewelry',
    ARRAY['product-images/jewelry/coptic-cross-001.jpg','product-images/jewelry/coptic-cross-002.jpg'],
    TRUE, TRUE, 521
  ),
  (
    '00000000-0000-0000-0000-000000001012',
    '00000000-0000-0000-0000-000000000031',
    NULL,
    'Amber Bead Drop Earrings',
    'Elegant drop earrings featuring natural Ethiopian amber beads hand-knotted on sterling silver hooks. The warm honey-gold tones of the amber complement both traditional and modern outfits. Bead size: 12 mm. Drop length: 4 cm.',
    320.00, 15, 'Jewelry',
    ARRAY['product-images/jewelry/amber-earrings-001.jpg'],
    TRUE, FALSE, 204
  ),
  (
    '00000000-0000-0000-0000-000000001013',
    '00000000-0000-0000-0000-000000000031',
    NULL,
    'Handmade Beaded Necklace Set',
    'Vibrant statement necklace set made with hand-rolled clay beads painted in traditional Ethiopian colors — red, yellow, green, and black. Comes as a matching set: one long strand (60 cm) and stud earrings. Lightweight and comfortable for all-day wear.',
    480.00, 20, 'Jewelry',
    ARRAY['product-images/jewelry/beaded-necklace-001.jpg','product-images/jewelry/beaded-necklace-002.jpg'],
    TRUE, FALSE, 156
  ),
  (
    '00000000-0000-0000-0000-000000001014',
    '00000000-0000-0000-0000-000000000031',
    NULL,
    'Gold-Plated Ethiopian Anklet',
    'Traditional Ethiopian ankle bracelet (kefit) made from hand-beaten copper with 18 k gold plating. Features dangling small bells that produce a gentle chime. Adjustable chain fits ankle sizes 20–24 cm. Popular for weddings and cultural ceremonies.',
    650.00, 9, 'Jewelry',
    ARRAY['product-images/jewelry/anklet-gold-001.jpg'],
    TRUE, FALSE, 98
  ),
  (
    '00000000-0000-0000-0000-000000001015',
    '00000000-0000-0000-0000-000000000031',
    '00000000-0000-0000-0000-000000000041',     -- listed by Selam
    'Handmade Silver Cuff Bracelet',
    'Wide cuff bracelet hand-hammered from pure silver with engraved traditional Ethiopian geometric patterns. Each bracelet is 3 cm wide and sized to fit most adult wrists (17–19 cm circumference). The organic hammer marks give each piece a one-of-a-kind finish.',
    720.00, 11, 'Jewelry',
    ARRAY['product-images/jewelry/silver-bracelet-001.jpg','product-images/jewelry/silver-bracelet-002.jpg'],
    TRUE, TRUE, 317
  ),

-- ════════════════════════════════════════════════════════════
-- POTTERY  (Tigist / seller 0032)
-- ════════════════════════════════════════════════════════════
  (
    '00000000-0000-0000-0000-000000001021',
    '00000000-0000-0000-0000-000000000032',
    '00000000-0000-0000-0000-000000000041',     -- listed by Selam
    'Traditional Jebena (Coffee Pot)',
    'Hand-thrown clay jebena (Ethiopian coffee pot) in the traditional Amhara style. The round base, long narrow neck, and flat spout allow for perfect coffee brewing. Comes with a clay lid. Fired to high temperature for food safety. Capacity: 1 liter. Height: 22 cm.',
    380.00, 20, 'Pottery',
    ARRAY['product-images/pottery/jebena-001.jpg','product-images/pottery/jebena-002.jpg'],
    TRUE, TRUE, 412
  ),
  (
    '00000000-0000-0000-0000-000000001022',
    '00000000-0000-0000-0000-000000000032',
    NULL,
    'Hand-Painted Clay Vase',
    'Elegant clay vase hand-painted with colorful traditional Ethiopian motifs — birds, plants, and geometric patterns. Each vase is one-of-a-kind. Suitable for dried or artificial flowers. Height: 28 cm, base diameter: 10 cm. Sealed inside with food-safe glaze.',
    560.00, 14, 'Pottery',
    ARRAY['product-images/pottery/clay-vase-001.jpg','product-images/pottery/clay-vase-002.jpg'],
    TRUE, TRUE, 287
  ),
  (
    '00000000-0000-0000-0000-000000001023',
    '00000000-0000-0000-0000-000000000032',
    NULL,
    'Decorative Clay Bowl Set (3 pieces)',
    'Set of 3 nested hand-thrown clay bowls in graduated sizes. Each bowl is decorated with incised geometric patterns and finished with a natural red-ochre clay slip. Food-safe. Ideal for serving wot and ayib alongside injera, or as decorative display pieces.',
    750.00, 10, 'Pottery',
    ARRAY['product-images/pottery/clay-bowl-set-001.jpg'],
    TRUE, FALSE, 145
  ),
  (
    '00000000-0000-0000-0000-000000001024',
    '00000000-0000-0000-0000-000000000032',
    NULL,
    'Earthen Coffee Cup Set (6 pieces)',
    'Set of 6 small hand-thrown clay drinking cups (finjan style) used in traditional Ethiopian coffee ceremonies. Each cup has a slightly different shape — a natural variation from hand-throwing. Glazed inside for easy cleaning. Height: 6 cm, capacity: 80 ml each.',
    420.00, 16, 'Pottery',
    ARRAY['product-images/pottery/clay-cups-set-001.jpg','product-images/pottery/clay-cups-set-002.jpg'],
    TRUE, FALSE, 210
  ),
  (
    '00000000-0000-0000-0000-000000001025',
    '00000000-0000-0000-0000-000000000032',
    '00000000-0000-0000-0000-000000000041',     -- listed by Selam
    'Clay Incense Burner (Meketera)',
    'Traditional Ethiopian clay incense burner (Meketera) hand-formed and fired. The perforated lid allows fragrant smoke from frankincense or myrrh to waft freely. Used in homes and churches. Height: 12 cm. Includes a small pouch of mixed incense.',
    240.00, 22, 'Pottery',
    ARRAY['product-images/pottery/meketera-001.jpg'],
    TRUE, FALSE, 89
  ),

-- ════════════════════════════════════════════════════════════
-- BASKETRY  (Tigist / seller 0032)
-- ════════════════════════════════════════════════════════════
  (
    '00000000-0000-0000-0000-000000001031',
    '00000000-0000-0000-0000-000000000032',
    '00000000-0000-0000-0000-000000000041',     -- listed by Selam
    'Large Mesob Dining Basket',
    'Traditional Ethiopian Mesob — a large, hourglass-shaped woven basket used as a communal dining table for injera and wot. Hand-woven from qocho and bamboo fibers, decorated with bright red and black geometric patterns. Height: 45 cm, top diameter: 55 cm.',
    650.00, 8, 'Basketry',
    ARRAY['product-images/basketry/mesob-large-001.jpg','product-images/basketry/mesob-large-002.jpg'],
    TRUE, TRUE, 356
  ),
  (
    '00000000-0000-0000-0000-000000001032',
    '00000000-0000-0000-0000-000000000032',
    NULL,
    'Colorful Injera Basket (Gena)',
    'Flat round woven basket (Gena) used to cover injera during serving. Vibrant multicolor patterns woven from natural grass fibers dyed with organic plant dyes. Diameter: 50 cm. Also makes a beautiful wall decoration.',
    280.00, 35, 'Basketry',
    ARRAY['product-images/basketry/injera-basket-001.jpg'],
    TRUE, FALSE, 167
  ),
  (
    '00000000-0000-0000-0000-000000001033',
    '00000000-0000-0000-0000-000000000032',
    NULL,
    'Wall Hanging Woven Basket',
    'Decorative flat wall basket woven in a sunburst pattern with natural brown, gold, and green plant fibers. Traditional Harari style. Three small hanging loops at the back. Diameter: 38 cm. Perfect as a living room wall art piece.',
    420.00, 18, 'Basketry',
    ARRAY['product-images/basketry/wall-basket-001.jpg','product-images/basketry/wall-basket-002.jpg'],
    TRUE, FALSE, 203
  ),
  (
    '00000000-0000-0000-0000-000000001034',
    '00000000-0000-0000-0000-000000000032',
    NULL,
    'Small Storage Basket Set (3 pieces)',
    'Set of 3 lidded storage baskets in graduating sizes — ideal for organizing jewelry, cosmetics, or small accessories. Woven from dried grass with simple geometric patterns. Sizes: 8 cm, 12 cm, and 16 cm diameter. Lids fit snugly.',
    360.00, 24, 'Basketry',
    ARRAY['product-images/basketry/storage-baskets-001.jpg'],
    TRUE, FALSE, 134
  ),
  (
    '00000000-0000-0000-0000-000000001035',
    '00000000-0000-0000-0000-000000000032',
    NULL,
    'Hand-Woven Serving Tray',
    'Oval hand-woven serving tray made from water hyacinth and natural grass. Sturdy enough to carry glasses or plates. The tightly woven base is flat and smooth. Dimensions: 40 cm × 28 cm. Natural golden-brown color with a simple border pattern.',
    190.00, 40, 'Basketry',
    ARRAY['product-images/basketry/serving-tray-001.jpg'],
    TRUE, FALSE, 88
  ),

-- ════════════════════════════════════════════════════════════
-- LEATHER GOODS  (Mekdes / seller 0033)
-- ════════════════════════════════════════════════════════════
  (
    '00000000-0000-0000-0000-000000001041',
    '00000000-0000-0000-0000-000000000033',
    '00000000-0000-0000-0000-000000000042',     -- listed by Beza
    'Handmade Full-Grain Leather Handbag',
    'Premium handmade tote bag crafted from full-grain Ethiopian cowhide, hand-stitched with waxed thread. Features two interior pockets, a magnetic snap closure, and adjustable shoulder strap. Hand-burned artisan mark on the base. Dimensions: 35 cm × 28 cm × 12 cm.',
    1800.00, 5, 'Leather Goods',
    ARRAY['product-images/leather/handbag-brown-001.jpg','product-images/leather/handbag-brown-002.jpg'],
    TRUE, TRUE, 634
  ),
  (
    '00000000-0000-0000-0000-000000001042',
    '00000000-0000-0000-0000-000000000033',
    NULL,
    'Traditional Hand-Stitched Leather Belt',
    'Full-grain vegetable-tanned leather belt hand-stitched with traditional Ethiopian decorative stitching along the edges. Width: 3.5 cm. Available in lengths 90 cm, 100 cm, 110 cm. Includes a solid brass buckle. Natural dark brown color that ages beautifully.',
    480.00, 20, 'Leather Goods',
    ARRAY['product-images/leather/belt-001.jpg'],
    TRUE, FALSE, 178
  ),
  (
    '00000000-0000-0000-0000-000000001043',
    '00000000-0000-0000-0000-000000000033',
    '00000000-0000-0000-0000-000000000042',     -- listed by Beza
    'Handmade Leather Sandals (Women)',
    'Comfortable women''s sandals hand-crafted from thick natural cattle leather. The sole is triple-layered for durability. Adjustable ankle strap with burnished copper buckle. Available in sizes 36–41. Slight embossing on the strap with a traditional Ethiopian pattern.',
    920.00, 15, 'Leather Goods',
    ARRAY['product-images/leather/sandals-001.jpg','product-images/leather/sandals-002.jpg'],
    TRUE, TRUE, 445
  ),
  (
    '00000000-0000-0000-0000-000000001044',
    '00000000-0000-0000-0000-000000000033',
    NULL,
    'Hand-Stitched Leather Wallet',
    'Slim bifold wallet hand-stitched from genuine Ethiopian leather. Holds 6–8 cards, has 2 cash compartments, and a coin pocket. Hand-burned geometric pattern on the cover. Dimensions: 11 cm × 9.5 cm (folded). Available in brown and black.',
    650.00, 22, 'Leather Goods',
    ARRAY['product-images/leather/wallet-001.jpg'],
    TRUE, FALSE, 267
  ),
  (
    '00000000-0000-0000-0000-000000001045',
    '00000000-0000-0000-0000-000000000033',
    NULL,
    'Leather Document Portfolio',
    'Professional A4 document portfolio crafted from full-grain Ethiopian cowhide. Zippered closure, inside features 4 document sleeves, a notepad pocket, and 6 business card slots. Hand-burnished edges. A sophisticated everyday carry for professionals.',
    1100.00, 8, 'Leather Goods',
    ARRAY['product-images/leather/portfolio-001.jpg','product-images/leather/portfolio-002.jpg'],
    TRUE, FALSE, 190
  ),

-- ════════════════════════════════════════════════════════════
-- ART & PAINTINGS  (Mekdes / seller 0033)
-- ════════════════════════════════════════════════════════════
  (
    '00000000-0000-0000-0000-000000001051',
    '00000000-0000-0000-0000-000000000033',
    '00000000-0000-0000-0000-000000000042',     -- listed by Beza
    'Traditional Painting — St. George & the Dragon',
    'Original hand-painted traditional Ethiopian painting on cotton canvas depicting St. George (Kidus Giorgis) slaying the dragon. Painted using mineral- and plant-based pigments in the classic Gondar school style. Canvas size: 50 cm × 70 cm. Unframed (framing available on request).',
    2500.00, 3, 'Art & Paintings',
    ARRAY['product-images/art/st-george-001.jpg','product-images/art/st-george-002.jpg'],
    TRUE, TRUE, 789
  ),
  (
    '00000000-0000-0000-0000-000000001052',
    '00000000-0000-0000-0000-000000000033',
    NULL,
    'Coffee Ceremony Scene — Original Painting',
    'Large original oil painting on canvas depicting a traditional Ethiopian coffee ceremony — three women in white Habesha robes around a clay jebena with incense rising. Painted in warm, earthy tones. Canvas: 60 cm × 80 cm. Ready to hang (wood-stretcher framed).',
    3200.00, 2, 'Art & Paintings',
    ARRAY['product-images/art/coffee-ceremony-001.jpg','product-images/art/coffee-ceremony-002.jpg'],
    TRUE, TRUE, 902
  ),
  (
    '00000000-0000-0000-0000-000000001053',
    '00000000-0000-0000-0000-000000000033',
    '00000000-0000-0000-0000-000000000042',     -- listed by Beza
    'Abstract Addis Abeba Cityscape',
    'Contemporary abstract painting capturing the energy of Addis Ababa — LED-lit towers, injera vendors, Orthodox churches, and modern high-rises merging in vivid color. Acrylic on canvas. 50 cm × 50 cm. Signed by the artist.',
    1800.00, 4, 'Art & Paintings',
    ARRAY['product-images/art/addis-cityscape-001.jpg'],
    TRUE, FALSE, 345
  ),
  (
    '00000000-0000-0000-0000-000000001054',
    '00000000-0000-0000-0000-000000000033',
    NULL,
    'Ethiopian Icon Miniatures Set (4 pieces)',
    'Set of 4 small traditional Ethiopian icon paintings on wood panels (15 cm × 10 cm each). Subjects: Virgin Mary (Kidane Mehret), St. Michael, St. Gabriel, and the Holy Family. Gold leaf accents. Ideal for a home altar or as a gift.',
    1400.00, 6, 'Art & Paintings',
    ARRAY['product-images/art/icons-set-001.jpg','product-images/art/icons-set-002.jpg'],
    TRUE, FALSE, 421
  ),
  (
    '00000000-0000-0000-0000-000000001055',
    '00000000-0000-0000-0000-000000000033',
    NULL,
    'Merkato Market Scene — Original Painting',
    'Vivid acrylic painting capturing the bustle of Addis Merkato — colorful fabric stalls, women carrying grain, and the iconic blue minibuses. Canvas: 70 cm × 50 cm. Signed by the artist. Unframed.',
    2100.00, 3, 'Art & Paintings',
    ARRAY['product-images/art/merkato-001.jpg'],
    TRUE, FALSE, 278
  ),

-- ════════════════════════════════════════════════════════════
-- HOME DECOR  (Hana / seller 0034)
-- ════════════════════════════════════════════════════════════
  (
    '00000000-0000-0000-0000-000000001061',
    '00000000-0000-0000-0000-000000000034',
    '00000000-0000-0000-0000-000000000042',     -- listed by Beza
    'Hand-Woven Wool Wall Tapestry',
    'Large hand-woven wall tapestry featuring a traditional Ethiopian landscape — acacia trees, mountains, and geometric tribal patterns. Made from natural wool and cotton on a wooden dowel rod. Dimensions: 80 cm × 120 cm. Ready to hang.',
    950.00, 6, 'Home Decor',
    ARRAY['product-images/home/tapestry-001.jpg','product-images/home/tapestry-002.jpg'],
    TRUE, TRUE, 308
  ),
  (
    '00000000-0000-0000-0000-000000001062',
    '00000000-0000-0000-0000-000000000034',
    NULL,
    'Hand-Embroidered Throw Pillow Covers (Pair)',
    'Pair of decorative cotton pillow covers hand-embroidered with colorful Ethiopian cross and floral motifs. Size: 45 cm × 45 cm each. Envelope closure (no zipper). Inserts not included. Machine-washable. Available in white with red/green embroidery or blue with gold embroidery.',
    680.00, 18, 'Home Decor',
    ARRAY['product-images/home/pillow-covers-001.jpg'],
    TRUE, FALSE, 197
  ),
  (
    '00000000-0000-0000-0000-000000001063',
    '00000000-0000-0000-0000-000000000034',
    NULL,
    'Hand-Carved Olive Wood Candle Holder Set',
    'Set of 3 hand-carved candle holders made from Ethiopian olive wood (Wanza). Heights: 10 cm, 15 cm, and 20 cm. Each features carved geometric patterns around the base. Finished with beeswax polish. Suitable for pillar candles.',
    420.00, 15, 'Home Decor',
    ARRAY['product-images/home/candle-holder-set-001.jpg','product-images/home/candle-holder-set-002.jpg'],
    TRUE, FALSE, 143
  ),
  (
    '00000000-0000-0000-0000-000000001064',
    '00000000-0000-0000-0000-000000000034',
    '00000000-0000-0000-0000-000000000042',     -- listed by Beza
    'Batik Cotton Tablecloth',
    'Large handmade batik tablecloth in earthy tones — rust, ochre, and ivory. Traditional wax-resist dyeing technique. Size: 140 cm × 220 cm, seats 6–8 people. Machine washable. Each piece is unique due to the handmade process.',
    550.00, 12, 'Home Decor',
    ARRAY['product-images/home/batik-tablecloth-001.jpg'],
    TRUE, FALSE, 89
  ),
  (
    '00000000-0000-0000-0000-000000001065',
    '00000000-0000-0000-0000-000000000034',
    NULL,
    'Natural Cotton Macrame Wall Hanging',
    'Bohemian-style macrame wall hanging hand-knotted from natural cotton rope dyed with organic plant dyes. Features fringe, wooden beads, and a driftwood hanging rod. Dimensions: 50 cm wide × 90 cm long. Perfect above a bed or sofa.',
    380.00, 14, 'Home Decor',
    ARRAY['product-images/home/macrame-001.jpg'],
    TRUE, FALSE, 154
  ),

-- ════════════════════════════════════════════════════════════
-- FOOD & SPICES  (Hana / seller 0034)
-- ════════════════════════════════════════════════════════════
  (
    '00000000-0000-0000-0000-000000001071',
    '00000000-0000-0000-0000-000000000034',
    '00000000-0000-0000-0000-000000000042',     -- listed by Beza
    'Organic Berbere Spice Blend (500 g)',
    'Premium hand-ground Berbere spice mix — the cornerstone of Ethiopian cuisine. Made from 17+ fresh spices including red chili peppers, fenugreek, coriander, black pepper, korarima (Ethiopian cardamom), and rue. Stone-ground in small batches for maximum aroma. No preservatives. 500 g resealable bag.',
    180.00, 50, 'Food & Spices',
    ARRAY['product-images/food/berbere-001.jpg'],
    TRUE, TRUE, 687
  ),
  (
    '00000000-0000-0000-0000-000000001072',
    '00000000-0000-0000-0000-000000000034',
    NULL,
    'Mitmita Hot Spice Blend (200 g)',
    'Fiery Ethiopian Mitmita — a bright orange-red spice blend with intense heat from bird''s eye chilies combined with cardamom, cloves, and cinnamon. Used to season kitfo and raw meat dishes. Authentic recipe from Dire Dawa. 200 g resealable pouch.',
    120.00, 60, 'Food & Spices',
    ARRAY['product-images/food/mitmita-001.jpg'],
    TRUE, FALSE, 312
  ),
  (
    '00000000-0000-0000-0000-000000001073',
    '00000000-0000-0000-0000-000000000034',
    NULL,
    'Wild Ethiopian Forest Honey (1 kg)',
    'Pure, unprocessed wild honey collected from beehives in the Harenna forest of southern Ethiopia. Rich dark amber color with complex floral and mildly smoky flavor. Cold-extracted, never heated — retains all natural enzymes and antioxidants. 1 kg glass jar with wax seal.',
    650.00, 30, 'Food & Spices',
    ARRAY['product-images/food/honey-001.jpg','product-images/food/honey-002.jpg'],
    TRUE, TRUE, 543
  ),
  (
    '00000000-0000-0000-0000-000000001074',
    '00000000-0000-0000-0000-000000000034',
    '00000000-0000-0000-0000-000000000042',     -- listed by Beza
    'Yirgacheffe Single-Origin Coffee (500 g)',
    'Premium Grade 1 washed Yirgacheffe coffee beans from small-scale women farmers in the Gedeo Zone. Flavor notes: jasmine, bergamot, lemon zest, dark chocolate. Medium roast. 500 g heat-sealed bag with one-way degassing valve. Whole bean or ground on request.',
    480.00, 40, 'Food & Spices',
    ARRAY['product-images/food/yirgacheffe-coffee-001.jpg','product-images/food/yirgacheffe-coffee-002.jpg'],
    TRUE, TRUE, 921
  ),
  (
    '00000000-0000-0000-0000-000000001075',
    '00000000-0000-0000-0000-000000000034',
    NULL,
    'Niter Kibbeh — Spiced Clarified Butter (400 g)',
    'Authentic Ethiopian Niter Kibbeh — slow-simmered clarified butter infused with over 10 spices: onion, garlic, ginger, turmeric, fenugreek, coriander, korarima, and more. The foundation of almost all Ethiopian stews. Made in small batches. 400 g sealed jar. Refrigerate after opening.',
    220.00, 35, 'Food & Spices',
    ARRAY['product-images/food/niter-kibbeh-001.jpg'],
    TRUE, FALSE, 298
  )

ON CONFLICT (id) DO NOTHING;


-- ============================================================
-- SECTION 7 — SAMPLE ORDERS (5 orders)
-- ============================================================

INSERT INTO public.orders (
  id, buyer_id, seller_id, product_id, agent_id,
  quantity, unit_price, total_amount,
  status, delivery_address, delivery_notes
)
VALUES
  -- Order 1: Amira buys the Gabi through Selam (delivered)
  (
    '00000000-0000-0000-0000-000000002001',
    '00000000-0000-0000-0000-000000000002',  -- Amira
    '00000000-0000-0000-0000-000000000031',  -- Fatima
    '00000000-0000-0000-0000-000000001001',  -- Gabi
    '00000000-0000-0000-0000-000000000041',  -- Selam
    1, 850.00, 850.00,
    'delivered',
    'Bole, Addis Ababa, near Edna Mall, House No. 4567',
    'Please call before delivery'
  ),
  -- Order 2: Kofi buys 2 Jebenas through Selam (delivered)
  (
    '00000000-0000-0000-0000-000000002002',
    '00000000-0000-0000-0000-000000000003',  -- Kofi
    '00000000-0000-0000-0000-000000000032',  -- Tigist
    '00000000-0000-0000-0000-000000001021',  -- Jebena
    '00000000-0000-0000-0000-000000000041',  -- Selam
    2, 380.00, 760.00,
    'delivered',
    'Kazanchis, Addis Ababa, Apartment Block C, Floor 3',
    NULL
  ),
  -- Order 3: Liya buys the Leather Handbag through Beza (confirmed)
  (
    '00000000-0000-0000-0000-000000002003',
    '00000000-0000-0000-0000-000000000004',  -- Liya
    '00000000-0000-0000-0000-000000000033',  -- Mekdes
    '00000000-0000-0000-0000-000000001041',  -- Handbag
    '00000000-0000-0000-0000-000000000042',  -- Beza
    1, 1800.00, 1800.00,
    'confirmed',
    'Piassa, Addis Ababa, Near National Theatre, Red Gate',
    'Knock on the red gate'
  ),
  -- Order 4: Amira buys 3 bags of Berbere through Beza (pending)
  (
    '00000000-0000-0000-0000-000000002004',
    '00000000-0000-0000-0000-000000000002',  -- Amira
    '00000000-0000-0000-0000-000000000034',  -- Hana
    '00000000-0000-0000-0000-000000001071',  -- Berbere
    '00000000-0000-0000-0000-000000000042',  -- Beza
    3, 180.00, 540.00,
    'pending',
    'Bole, Addis Ababa, near Edna Mall, House No. 4567',
    NULL
  ),
  -- Order 5: Kofi buys Coptic Cross Necklace directly (shipped)
  (
    '00000000-0000-0000-0000-000000002005',
    '00000000-0000-0000-0000-000000000003',  -- Kofi
    '00000000-0000-0000-0000-000000000031',  -- Fatima
    '00000000-0000-0000-0000-000000001011',  -- Necklace
    NULL,                                    -- direct (no agent)
    1, 1500.00, 1500.00,
    'shipped',
    'Kazanchis, Addis Ababa, Apartment Block C, Floor 3',
    NULL
  )
ON CONFLICT (id) DO NOTHING;


-- ============================================================
-- SECTION 8 — PRODUCT REVIEWS (7 reviews)
-- is_verified_purchase = TRUE only when linked to a real order
-- ============================================================

INSERT INTO public.product_reviews (
  id, product_id, buyer_id, order_id,
  rating, review_text, is_verified_purchase
)
VALUES
  -- Amira reviews the Gabi (verified purchase — order 2001)
  (
    '00000000-0000-0000-0000-000000003001',
    '00000000-0000-0000-0000-000000001001',  -- Gabi
    '00000000-0000-0000-0000-000000000002',  -- Amira
    '00000000-0000-0000-0000-000000002001',
    5,
    'Absolutely beautiful quality! The weave is tight and the cotton is very soft. I use it as a sofa throw and get compliments every time anyone visits. Shipping was fast and packed carefully. Will order again.',
    TRUE
  ),
  -- Kofi reviews the Jebena (verified purchase — order 2002)
  (
    '00000000-0000-0000-0000-000000003002',
    '00000000-0000-0000-0000-000000001021',  -- Jebena
    '00000000-0000-0000-0000-000000000003',  -- Kofi
    '00000000-0000-0000-0000-000000002002',
    5,
    'Perfect traditional jebena. Makes the best coffee. I bought 2 and gave one as a gift — my family was thrilled. Tigist packed them very well with bubble wrap and they arrived safe. Highly recommend!',
    TRUE
  ),
  -- Liya reviews Berbere (browsing — no order)
  (
    '00000000-0000-0000-0000-000000003003',
    '00000000-0000-0000-0000-000000001071',  -- Berbere
    '00000000-0000-0000-0000-000000000004',  -- Liya
    NULL,
    4,
    'Good spice blend, authentic taste. The aroma when you open the bag is incredible. Slightly less hot than I prefer but perfect for guests. Would buy again.',
    FALSE
  ),
  -- Amira reviews the Coptic Cross Necklace (browsing)
  (
    '00000000-0000-0000-0000-000000003004',
    '00000000-0000-0000-0000-000000001011',  -- Necklace
    '00000000-0000-0000-0000-000000000002',  -- Amira
    NULL,
    5,
    'Stunning craftsmanship. I wore it to a wedding and many people asked where I got it. The silver is solid and heavy — not cheap plated metal. Worth every birr.',
    FALSE
  ),
  -- Kofi reviews the Leather Handbag (browsing)
  (
    '00000000-0000-0000-0000-000000003005',
    '00000000-0000-0000-0000-000000001041',  -- Handbag
    '00000000-0000-0000-0000-000000000003',  -- Kofi
    NULL,
    4,
    'Bought this for my wife as a birthday gift. She loves it! The leather is thick and high quality. The stitching is very neat. Only reason not 5 stars is that it came slightly smaller than I imagined. Still great.',
    FALSE
  ),
  -- Liya reviews Yirgacheffe Coffee (browsing)
  (
    '00000000-0000-0000-0000-000000003006',
    '00000000-0000-0000-0000-000000001074',  -- Yirgacheffe coffee
    '00000000-0000-0000-0000-000000000004',  -- Liya
    NULL,
    5,
    'Life-changing coffee. I usually drink imported brands but this Yirgacheffe is on another level. The jasmine floral notes are real — you can actually smell them in the dry grounds. Freshly roasted too. I ordered 3 bags.',
    FALSE
  ),
  -- Amira reviews the Wild Honey (browsing)
  (
    '00000000-0000-0000-0000-000000003007',
    '00000000-0000-0000-0000-000000001073',  -- Honey
    '00000000-0000-0000-0000-000000000002',  -- Amira
    NULL,
    5,
    'Dark forest honey with a smoky edge — unlike anything from a supermarket. Solid at room temperature (no added sugar — a great sign). Perfect on injera or mixed into tej. Highly recommended.',
    FALSE
  )
ON CONFLICT (id) DO NOTHING;


-- ============================================================
-- SECTION 9 — FAVORITES
-- ============================================================

INSERT INTO public.favorites (user_id, product_id)
VALUES
  -- Amira saves: Gabi, Necklace, St-George painting, Honey
  ('00000000-0000-0000-0000-000000000002', '00000000-0000-0000-0000-000000001001'),
  ('00000000-0000-0000-0000-000000000002', '00000000-0000-0000-0000-000000001011'),
  ('00000000-0000-0000-0000-000000000002', '00000000-0000-0000-0000-000000001051'),
  ('00000000-0000-0000-0000-000000000002', '00000000-0000-0000-0000-000000001073'),

  -- Kofi saves: Jebena, Handbag, Yirgacheffe Coffee
  ('00000000-0000-0000-0000-000000000003', '00000000-0000-0000-0000-000000001021'),
  ('00000000-0000-0000-0000-000000000003', '00000000-0000-0000-0000-000000001041'),
  ('00000000-0000-0000-0000-000000000003', '00000000-0000-0000-0000-000000001074'),

  -- Liya saves: Habesha Kemis, Coffee Ceremony painting, Berbere
  ('00000000-0000-0000-0000-000000000004', '00000000-0000-0000-0000-000000001002'),
  ('00000000-0000-0000-0000-000000000004', '00000000-0000-0000-0000-000000001052'),
  ('00000000-0000-0000-0000-000000000004', '00000000-0000-0000-0000-000000001071')
ON CONFLICT (user_id, product_id) DO NOTHING;


-- ============================================================
-- SEED COMPLETE
-- ============================================================
-- Summary of seeded records:
--   auth.users   → 10 rows  (1 admin · 3 buyers · 4 sellers · 2 agents)
--   public.users → 10 rows
--   sellers      →  4 rows  (3 approved · 1 pending)
--   agents       →  2 rows  (both approved)
--   agent_sellers→  4 rows
--   products     → 40 rows  (8 categories × 5 products)
--   orders       →  5 rows
--   reviews      →  7 rows
--   favorites    → 10 rows
--
-- Login credentials (all accounts):
--   Password: Seed@Yesua2024!
--
-- Featured products by category:
--   Textiles      : Gabi (1001), Habesha Kemis (1002)
--   Jewelry       : Coptic Cross Necklace (1011), Silver Bracelet (1015)
--   Pottery       : Jebena (1021), Hand-Painted Vase (1022)
--   Basketry      : Mesob Dining Basket (1031)
--   Leather Goods : Handbag (1041), Sandals (1043)
--   Art           : St. George Painting (1051), Coffee Ceremony (1052)
--   Home Decor    : Wall Tapestry (1061)
--   Food & Spices : Berbere (1071), Wild Honey (1073), Coffee (1074)
-- ============================================================

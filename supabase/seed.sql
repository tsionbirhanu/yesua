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
    'Master weaver from Addis Ababa with 5 years of experience creating traditional Ethiopian textiles and hand-crafted silver jewelry. Each piece tells a story of our heritage.',
    'Addis Ababa, Bole Sub-city',
    'Fatima Handcraft Studio',
    'Traditional Ethiopian textiles, handwoven fabrics, and silver jewelry crafted with love and precision. Every item is made by hand using techniques passed down through generations.',
    'profile-pictures/sellers/fatima-ali.jpg',
    TRUE, TRUE, 'approved',
    now() - INTERVAL '30 days', 5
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
    0.10, 850.00,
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
    0.12, 0.00,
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
-- SECTION 6 -- PRODUCTS  (8 items -- Ethiopian crafts)
-- agent_id = NULL means the seller listed the product directly
-- ============================================================

INSERT INTO public.products (
  id, seller_id, agent_id,
  name, description,
  price, quantity, category, images,
  is_active, is_featured, views_count
)
VALUES

-- ====================================================
-- GABI  (Fatima / seller 0031)
-- ====================================================
  (
    '00000000-0000-0000-0000-000000001001',
    '00000000-0000-0000-0000-000000000031',
    '00000000-0000-0000-0000-000000000041',
    'Handwoven Gabi Blanket',
    'A premium handwoven Ethiopian Gabi (blanket/shawl) made from 100% organic cotton. The traditional white weave features subtle geometric pattern borders. Warm, lightweight, and perfect for cool evenings. Each piece takes 3-4 days to weave on a traditional hand loom.',
    1200.00, 30, 'Gabi',
    ARRAY['https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=800&q=80',
          'https://images.unsplash.com/photo-1584515933487-779824d29309?w=800&q=80'],
    TRUE, TRUE, 243
  ),

-- ====================================================
-- HANDMADE JEWELRY  (Fatima / seller 0031)
-- ====================================================
  (
    '00000000-0000-0000-0000-000000001002',
    '00000000-0000-0000-0000-000000000031',
    '00000000-0000-0000-0000-000000000041',
    'Ethiopian Silver Necklace',
    'Handcrafted sterling silver Ethiopian necklace featuring intricate filigree work inspired by ancient Ethiopian Orthodox church art. Each piece is unique and comes in a handmade fabric gift pouch.',
    650.00, 20, 'Handmade Jewelry',
    ARRAY['https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&q=80',
          'https://images.unsplash.com/photo-1611085583191-a3b181a88401?w=800&q=80'],
    TRUE, TRUE, 389
  ),

-- ====================================================
-- TRADITIONAL DRESS - WOMEN  (Fatima / seller 0031)
-- ====================================================
  (
    '00000000-0000-0000-0000-000000001003',
    '00000000-0000-0000-0000-000000000031',
    NULL,
    'Traditional Habesha Kemis',
    'Elegant traditional Ethiopian Habesha Kemis (dress) hand-embroidered at the collar and cuffs with fine Tibeb patterns in red, gold, and green. Made from high-quality cotton fabric woven on traditional hand looms. Available in sizes S, M, L, XL.',
    2500.00, 15, 'Traditional Dress - Women',
    ARRAY['https://images.unsplash.com/photo-1594938298603-c8148c4b4571?w=800&q=80',
          'https://images.unsplash.com/photo-1603217192634-61068e4d4bf9?w=800&q=80'],
    TRUE, TRUE, 521
  ),

-- ====================================================
-- CROCHET  (Tigist / seller 0032)
-- ====================================================
  (
    '00000000-0000-0000-0000-000000001004',
    '00000000-0000-0000-0000-000000000032',
    NULL,
    'Handmade Crochet Table Runner',
    'Beautiful hand-crocheted table runner featuring traditional Ethiopian cross motifs and geometric patterns in vibrant colors. Perfect for dining tables or as a decorative dresser runner. Size: 180 cm x 35 cm.',
    380.00, 40, 'Crochet',
    ARRAY['https://images.unsplash.com/photo-1612198273689-8c4cd1f4d2ed?w=800&q=80',
          'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80'],
    TRUE, FALSE, 112
  ),

-- ====================================================
-- ETHIOPIAN COFFEE SETS  (Tigist / seller 0032)
-- ====================================================
  (
    '00000000-0000-0000-0000-000000001005',
    '00000000-0000-0000-0000-000000000032',
    '00000000-0000-0000-0000-000000000041',
    'Ethiopian Clay Coffee Pot Set',
    'Complete traditional Ethiopian coffee ceremony set -- hand-thrown clay jebena (coffee pot), 6 clay finjan cups, and a clay incense burner. Fired to high temperature for food safety. The perfect gift for coffee lovers.',
    890.00, 25, 'Ethiopian Coffee Sets',
    ARRAY['https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&q=80',
          'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800&q=80'],
    TRUE, FALSE, 178
  ),

-- ====================================================
-- GABI (MEN)  (Fatima / seller 0031)
-- ====================================================
  (
    '00000000-0000-0000-0000-000000001006',
    '00000000-0000-0000-0000-000000000031',
    NULL,
    'Men''s Traditional Netela Gabi',
    'Traditional Ethiopian Netela Gabi for men -- a fine white cotton shawl with a handwoven border. Worn daily and for Orthodox Christian ceremonies. Measures 250 cm x 90 cm.',
    950.00, 20, 'Gabi',
    ARRAY['https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=800&q=80'],
    TRUE, FALSE, 67
  ),

-- ====================================================
-- WOVEN BASKETS  (Tigist / seller 0032)
-- ====================================================
  (
    '00000000-0000-0000-0000-000000001007',
    '00000000-0000-0000-0000-000000000032',
    NULL,
    'Woven Injera Basket',
    'Traditional flat round woven basket (Gena) used to cover injera during serving. Vibrant multicolor patterns woven from natural grass fibers dyed with organic plant dyes. Diameter: 50 cm. Also makes a beautiful wall decoration.',
    420.00, 50, 'Woven Baskets',
    ARRAY['https://images.unsplash.com/photo-1606722590583-6951b5ea92ad?w=800&q=80',
          'https://images.unsplash.com/photo-1590736969955-71cc94901144?w=800&q=80'],
    TRUE, FALSE, 203
  ),

-- ====================================================
-- TRADITIONAL DRESS - MEN  (Fatima / seller 0031)
-- ====================================================
  (
    '00000000-0000-0000-0000-000000001008',
    '00000000-0000-0000-0000-000000000031',
    '00000000-0000-0000-0000-000000000041',
    'Traditional Men''s Kuta Dress',
    'Complete traditional Ethiopian men''s outfit featuring a hand-embroidered white cotton kuta shirt and matching trousers with gold Tibeb border trim. Perfect for weddings, holidays, and cultural ceremonies. Available in sizes M, L, XL.',
    1800.00, 12, 'Traditional Dress - Men',
    ARRAY['https://images.unsplash.com/photo-1617137968427-85924c800a22?w=800&q=80'],
    TRUE, FALSE, 156
  )

ON CONFLICT (id) DO NOTHING;


-- ============================================================
-- SECTION 7 -- SAMPLE ORDERS (2 orders)
-- ============================================================

INSERT INTO public.orders (
  id, buyer_id, seller_id, product_id, agent_id,
  quantity, unit_price, total_amount,
  status, delivery_address, delivery_notes
)
VALUES
  -- Order 1: Amira buys 1 Gabi Blanket through Selam (delivered)
  (
    '00000000-0000-0000-0000-000000002001',
    '00000000-0000-0000-0000-000000000002',  -- Amira
    '00000000-0000-0000-0000-000000000031',  -- Fatima
    '00000000-0000-0000-0000-000000001001',  -- Gabi Blanket
    '00000000-0000-0000-0000-000000000041',  -- Selam
    1, 1200.00, 1200.00,
    'delivered',
    'Bole, Addis Ababa, near Edna Mall, House No. 4567',
    'Please call before delivery'
  ),
  -- Order 2: Kofi buys 2 Crochet Table Runners directly (delivered)
  (
    '00000000-0000-0000-0000-000000002002',
    '00000000-0000-0000-0000-000000000003',  -- Kofi
    '00000000-0000-0000-0000-000000000032',  -- Tigist
    '00000000-0000-0000-0000-000000001004',  -- Crochet Table Runner
    NULL,
    2, 380.00, 760.00,
    'delivered',
    'Kazanchis, Addis Ababa, Apartment Block C, Floor 3',
    NULL
  )
ON CONFLICT (id) DO NOTHING;


-- ============================================================
-- SECTION 8 -- PRODUCT REVIEWS (2 reviews)
-- is_verified_purchase = TRUE only when linked to a real order
-- ============================================================

INSERT INTO public.product_reviews (
  id, product_id, buyer_id, order_id,
  rating, review_text, is_verified_purchase
)
VALUES
  -- Amira reviews the Gabi Blanket (verified purchase -- order 2001)
  (
    '00000000-0000-0000-0000-000000003001',
    '00000000-0000-0000-0000-000000001001',  -- Gabi Blanket
    '00000000-0000-0000-0000-000000000002',  -- Amira
    '00000000-0000-0000-0000-000000002001',
    5,
    'Absolutely beautiful quality! The weave is tight and the cotton is very soft. I use it as a sofa throw and get compliments every time. Shipping was fast and packed carefully. Will order again.',
    TRUE
  ),
  -- Kofi reviews the Crochet Table Runner (verified purchase -- order 2002)
  (
    '00000000-0000-0000-0000-000000003002',
    '00000000-0000-0000-0000-000000001004',  -- Crochet Table Runner
    '00000000-0000-0000-0000-000000000003',  -- Kofi
    '00000000-0000-0000-0000-000000002002',
    5,
    'Lovely handmade table runner! The crochet work is very fine and the colors are vibrant. I bought 2 and gave one as a gift -- my family was thrilled. Packed well and arrived safely. Highly recommend!',
    TRUE
  )
ON CONFLICT (id) DO NOTHING;


-- ============================================================
-- SECTION 9 -- FAVORITES
-- ============================================================

INSERT INTO public.favorites (user_id, product_id)
VALUES
  -- Amira saves: Gabi Blanket, Silver Necklace, Habesha Kemis
  ('00000000-0000-0000-0000-000000000002', '00000000-0000-0000-0000-000000001001'),
  ('00000000-0000-0000-0000-000000000002', '00000000-0000-0000-0000-000000001002'),
  ('00000000-0000-0000-0000-000000000002', '00000000-0000-0000-0000-000000001003'),

  -- Kofi saves: Crochet Table Runner, Coffee Pot Set, Injera Basket
  ('00000000-0000-0000-0000-000000000003', '00000000-0000-0000-0000-000000001004'),
  ('00000000-0000-0000-0000-000000000003', '00000000-0000-0000-0000-000000001005'),
  ('00000000-0000-0000-0000-000000000003', '00000000-0000-0000-0000-000000001007'),

  -- Liya saves: Habesha Kemis, Netela Gabi, Kuta Dress
  ('00000000-0000-0000-0000-000000000004', '00000000-0000-0000-0000-000000001003'),
  ('00000000-0000-0000-0000-000000000004', '00000000-0000-0000-0000-000000001006'),
  ('00000000-0000-0000-0000-000000000004', '00000000-0000-0000-0000-000000001008')
ON CONFLICT (user_id, product_id) DO NOTHING;


-- ============================================================
-- SECTION 10 -- PAYMENTS
-- ============================================================

INSERT INTO public.payments (
  id, order_id, buyer_id,
  payment_method, amount, currency,
  transaction_id, status, paid_at
)
VALUES
  (
    '00000000-0000-0000-0000-000000004001',
    '00000000-0000-0000-0000-000000002001',  -- Order: Amira Gabi Blanket
    '00000000-0000-0000-0000-000000000002',  -- Amira
    'telebirr', 1200.00, 'ETB',
    'TXN-2001-GABI', 'success', now()
  ),
  (
    '00000000-0000-0000-0000-000000004002',
    '00000000-0000-0000-0000-000000002002',  -- Order: Kofi Crochet Runners
    '00000000-0000-0000-0000-000000000003',  -- Kofi
    'mpesa', 760.00, 'ETB',
    'TXN-2002-CROCHET', 'success', now()
  )
ON CONFLICT (id) DO NOTHING;


-- ============================================================
-- SEED COMPLETE
-- ============================================================
-- Summary of seeded records:
--   auth.users   -> 10 rows  (1 admin . 3 buyers . 4 sellers . 2 agents)
--   public.users -> 10 rows
--   sellers      ->  4 rows  (3 approved . 1 pending)
--   agents       ->  2 rows  (both approved)
--   agent_sellers->  4 rows
--   products     ->  8 rows  (Ethiopian crafts across 6 categories)
--   orders       ->  2 rows  (both delivered)
--   reviews      ->  2 rows  (both verified purchases)
--   favorites    ->  9 rows
--   payments     ->  2 rows  (both successful)
--
-- Login credentials (all accounts):
--   Password: Seed@Yesua2024!
--
-- Featured products:
--   Gabi                     : Handwoven Gabi Blanket (1001)
--   Handmade Jewelry         : Ethiopian Silver Necklace (1002)
--   Traditional Dress-Women  : Traditional Habesha Kemis (1003)
-- ============================================================
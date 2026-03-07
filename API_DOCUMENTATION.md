# YESUA — Full API & Database Documentation

**Stack:** Next.js 15 (App Router) · TypeScript · Supabase (PostgreSQL) · Supabase Auth · Supabase Storage

---

## Table of Contents

1. [Environment Variables](#1-environment-variables)
2. [Response Envelope](#2-response-envelope)
3. [Authentication Model](#3-authentication-model)
4. [API Endpoints](#4-api-endpoints)
   - [Auth](#41-auth)
   - [Admin – Verifications](#42-admin--verifications)
   - [Upload](#43-upload)
   - [Products](#44-products)
5. [Database Tables](#5-database-tables)
6. [Storage Buckets](#6-storage-buckets)
7. [Database Triggers & Functions](#7-database-triggers--functions)
8. [Migrations Index](#8-migrations-index)
9. [Admin Setup](#9-admin-setup)

---

## 1. Environment Variables

```env
NEXT_PUBLIC_SUPABASE_URL=https://<ref>.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=<anon-key>
SUPABASE_SERVICE_ROLE_KEY=<service-role-key>
```

---

## 2. Response Envelope

Every endpoint returns one of these shapes:

```jsonc
// Success
{ "success": true,  "data": <payload>, "error": null }

// Error
{ "success": false, "data": null, "error": "<message>" }

// Paginated (GET list endpoints)
{
  "success": true,
  "data": [ ... ],
  "error": null,
  "count": 100,
  "page": 1,
  "pageSize": 20,
  "totalPages": 5
}
```

**HTTP Status Codes used:** `200`, `201`, `400`, `401`, `403`, `404`, `409`, `500`

---

## 3. Authentication Model

- All **protected routes** require the header: `Authorization: Bearer <access_token>`
- Tokens are **JWT** issued by Supabase Auth on login
- All server-side DB operations use the **service-role** `supabaseAdmin` client (bypasses RLS)
- Two helpers in `src/lib/utils/auth.ts`:
  - `getAuthenticatedUser(req)` → `{ user, error }` — reads token, never blocks
  - `requireRole(req, allowedRoles[])` → `{ user, response }` — returns 401/403 response if check fails

---

## 4. API Endpoints

---

### 4.1 Auth

#### `POST /api/auth/register`

Register a new buyer, seller, or agent.

**Request Body:**

| Field                 | Type                   | Required          | Notes                               |
| --------------------- | ---------------------- | ----------------- | ----------------------------------- |
| `email`               | string                 | ✅                |                                     |
| `password`            | string                 | ✅                | min 8 characters                    |
| `full_name`           | string                 | ✅                |                                     |
| `role`                | `buyer\|seller\|agent` | ✅                |                                     |
| `phone`               | string                 | seller/agent only |                                     |
| `national_id`         | string                 | seller/agent only | must be unique                      |
| `national_id_image`   | string                 | seller/agent only | storage `path` from upload endpoint |
| `location`            | string                 | optional          |                                     |
| `shop_name`           | string                 | seller optional   |                                     |
| `bio`                 | string                 | optional          |                                     |
| `years_of_experience` | number                 | optional          |                                     |
| `city`                | string                 | agent optional    |                                     |
| `operating_area`      | string                 | agent optional    |                                     |
| `profile_picture`     | string                 | optional          | storage path                        |

**Registration Flow (7 steps):**

1. Validate required fields
2. Create Supabase Auth user (`email_confirm: true` — no email confirmation needed)
3. `upsert` row in `users` table (handles any pre-insert trigger)
4. **Buyer** → return 201, done
5. **Seller** → insert into `sellers` (`is_verified: false`, `verification_status: pending`)
6. **Agent** → insert into `agents` (`commission_rate: 0.10`, `is_verified: false`)
7. Insert `verification_applications` record
8. Notify all admin users via `notifications` table

**Responses:**

| Status | Body                                                               |
| ------ | ------------------------------------------------------------------ |
| 201    | `{ message, user: { id, email, full_name, role } }` — buyer        |
| 201    | `{ message, user, verification_status: "pending" }` — seller/agent |
| 400    | Missing fields / password too short                                |
| 409    | Email already registered / National ID already registered          |
| 500    | DB failure (message included)                                      |

---

#### `POST /api/auth/login`

**Auth:** None

**Request Body:** `{ email: string, password: string }`

**Success Response `200`:**

```jsonc
{
  "message": "Login successful",
  "access_token": "<jwt>",
  "refresh_token": "<token>",
  "expires_at": 1234567890,
  "user": {
    "id": "uuid",
    "email": "...",
    "full_name": "...",
    "phone": "...",
    "role": "buyer|seller|agent|admin",
    "is_active": true,
    "created_at": "...",
    "profile": {
      // Sellers: { id, shop_name, location, is_verified, profile_picture }
      // Agents:  { id, location, commission_rate, is_verified, profile_picture }
      // Buyers / Admin: null
    },
  },
}
```

**Errors:** `401` wrong credentials · `403` account deactivated · `404` profile not found

---

#### `GET /api/auth/me`

**Auth:** Bearer token required

Returns the current user's full profile.

**Success Response `200`:**

```jsonc
{
  "id", "email", "full_name", "phone", "role", "is_active", "created_at",
  "profile": {
    // Sellers: id, shop_name, bio, location, is_verified, profile_picture, national_id
    // Agents:  id, bio, location, commission_rate, total_earnings, is_verified, profile_picture
    // Others:  null
  }
}
```

**Errors:** `401` no/invalid token · `403` deactivated · `404` profile row missing

---

#### `POST /api/auth/logout`

**Auth:** Session cookie (uses `createClient`)

Signs out the current Supabase session.

**Success Response `200`:** `{ message: "Logged out successfully" }`

---

### 4.2 Admin – Verifications

#### `GET /api/admin/verifications`

**Auth:** `admin` role required

**Query Params:**

| Param    | Default   | Notes                             |
| -------- | --------- | --------------------------------- |
| `status` | `pending` | `pending\|approved\|rejected`     |
| `type`   | _(none)_  | `seller\|agent` — optional filter |

Returns all matching `verification_applications` ordered newest first.

**Success Response `200`:** Array of verification application objects

---

#### `PATCH /api/admin/verifications/[id]`

**Auth:** `admin` role required

**Request Body:**

| Field        | Type              | Required |
| ------------ | ----------------- | -------- |
| `action`     | `approve\|reject` | ✅       |
| `admin_note` | string            | optional |

**Flow:**

1. Fetch application — 404 if not found
2. Return 400 if already reviewed
3. Update `verification_applications.status`
4. Update `sellers` or `agents`: `is_verified`, `verification_status`, `verified_at`, `verified_by`, `verification_note`
5. Send notification to the applicant

**Success Response `200`:** `{ message, application_id, status }`

**Errors:** `400` already reviewed · `404` not found

---

### 4.3 Upload

#### `POST /api/upload/national-id`

**Auth:** Optional

- Authenticated → files stored under `<user_id>/`
- Anonymous → files stored under `temp-<uuid>/`

**Body:** `multipart/form-data`

| Field  | Type | Required |
| ------ | ---- | -------- |
| `file` | File | ✅       |

**Constraints:** JPEG / PNG / WebP · max **5 MB**

**Bucket:** `national-ids` (private)

**Success Response `201`:**

```jsonc
{
  "message": "National ID uploaded successfully",
  "path": "...",
  "fullPath": "...",
}
```

Pass `path` as `national_id_image` in the register body.

---

#### `POST /api/upload/profile-picture`

Same auth pattern as above.

**Constraints:** JPEG / PNG / WebP · max **3 MB**

**Bucket:** `profile-pictures` (public)

**Success Response `201`:**

```jsonc
{
  "message": "Profile picture uploaded successfully",
  "url": "<public-cdn-url>",
  "path": "...",
}
```

---

### 4.4 Products

#### `GET /api/products`

**Auth:** None (public)

**Query Params:**

| Param         | Type          | Default | Notes                               |
| ------------- | ------------- | ------- | ----------------------------------- |
| `search`      | string        | —       | `ilike` on `name` and `description` |
| `category`    | string        | —       | exact match                         |
| `seller_id`   | UUID          | —       | filter by seller                    |
| `agent_id`    | UUID          | —       | filter by agent                     |
| `min_price`   | number        | —       | >= filter                           |
| `max_price`   | number        | —       | <= filter                           |
| `is_featured` | `true\|false` | —       |                                     |
| `page`        | number        | `1`     |                                     |
| `limit`       | number        | `20`    | max `50`                            |

Returns a **paginated** list of active (`is_active = true`) products ordered newest first.

**Response fields per product:**
`id, name, description, price, quantity, category, images, is_featured, views_count, average_rating, review_count, seller_id, agent_id, created_at`

---

#### `POST /api/products`

**Auth:** `seller` or `agent` role required

**Request Body:**

| Field         | Type     | Required        | Notes                        |
| ------------- | -------- | --------------- | ---------------------------- |
| `name`        | string   | ✅              |                              |
| `description` | string   | ✅              |                              |
| `price`       | number   | ✅              | >= 0                         |
| `quantity`    | number   | ✅              | >= 0                         |
| `category`    | string   | ✅              |                              |
| `images`      | string[] | optional        | storage URLs                 |
| `is_featured` | boolean  | optional        | default `false`              |
| `seller_id`   | UUID     | **agents only** | the seller being represented |
| `agent_id`    | UUID     | optional        | auto-set for agents          |

- **Seller** → `seller_id` auto-resolved from their `user_id`
- **Agent** → `agent_id` auto-resolved, must supply `seller_id` in body

**Success Response `201`:** `{ message, product: <full product row> }`

---

#### `GET /api/products/[id]`

**Auth:** None (public)

Returns a single product. Must be `is_active = true`.

- Increments `views_count` **atomically** via Supabase RPC `increment_product_views` (with direct-update fallback)

**Success Response `200`:** Full product object

**Error:** `404` not found / inactive

---

#### `PATCH /api/products/[id]`

**Auth:** Bearer token — must be the **owning seller** or **linked agent**

**Allowed update fields:**
`name, description, price, quantity, category, images, is_featured, is_active`

Ownership is verified by looking up the `sellers` and `agents` tables using the caller's `user_id`.

**Success Response `200`:** `{ message, product: <updated row> }`

**Errors:** `400` no valid fields · `403` not owner · `404` not found

---

#### `DELETE /api/products/[id]`

**Auth:** Bearer token — owning seller or linked agent

**Soft delete only** — sets `is_active = false`, never hard-deletes.

**Success Response `200`:** `{ message: "Product deactivated" }`

**Errors:** `403` not owner · `404` not found

---

## 5. Database Tables

### `users`

Core identity. Every role (buyer, seller, agent, admin) has one row here.

| Column          | Type        | Notes                                |
| --------------- | ----------- | ------------------------------------ |
| `id`            | UUID PK     | matches Supabase Auth UID            |
| `email`         | TEXT UNIQUE |                                      |
| `password_hash` | TEXT        | always `"managed_by_supabase_auth"`  |
| `full_name`     | TEXT        |                                      |
| `phone`         | TEXT        | optional for buyers                  |
| `role`          | TEXT        | `buyer\|guest\|seller\|agent\|admin` |
| `is_active`     | BOOLEAN     | default `true`                       |
| `created_at`    | TIMESTAMPTZ |                                      |
| `updated_at`    | TIMESTAMPTZ | auto-managed                         |

**RLS:** users can SELECT/UPDATE their own row.

---

### `sellers`

| Column                      | Type         | Notes                         |
| --------------------------- | ------------ | ----------------------------- |
| `id`                        | UUID PK      |                               |
| `user_id`                   | UUID → users | cascade delete                |
| `national_id`               | TEXT UNIQUE  |                               |
| `full_name`                 | TEXT         |                               |
| `phone`                     | TEXT         |                               |
| `bio`                       | TEXT         |                               |
| `location`                  | TEXT         |                               |
| `shop_name`                 | TEXT         |                               |
| `shop_description`          | TEXT         |                               |
| `profile_picture`           | TEXT         | storage path                  |
| `national_id_image`         | TEXT         | storage path                  |
| `is_verified`               | BOOLEAN      | default `false`, set by admin |
| `is_active`                 | BOOLEAN      | default `true`                |
| `verification_status`       | TEXT         | `pending\|approved\|rejected` |
| `verification_note`         | TEXT         | admin note                    |
| `verified_at`               | TIMESTAMPTZ  |                               |
| `verified_by`               | UUID → users | admin user id                 |
| `years_of_experience`       | INT          | default `0`                   |
| `created_at` / `updated_at` | TIMESTAMPTZ  |                               |

**RLS:** Anyone can SELECT active sellers. Only owner can UPDATE/INSERT.

---

### `agents`

Same structure as sellers, plus:

| Extra Column      | Notes                        |
| ----------------- | ---------------------------- |
| `commission_rate` | NUMERIC default `0.10` (10%) |
| `total_earnings`  | NUMERIC default `0.00`       |
| `operating_area`  | TEXT                         |
| `city`            | TEXT                         |

**RLS:** Same as sellers.

---

### `agent_sellers`

Links an agent to the sellers they manage.

| Column                          | Notes |
| ------------------------------- | ----- |
| `agent_id` → agents             |       |
| `seller_id` → sellers           |       |
| UNIQUE(`agent_id`, `seller_id`) |       |

**RLS:** Agents can view/manage their own seller relationships.

---

### `products`

| Column                      | Type           | Notes                   |
| --------------------------- | -------------- | ----------------------- |
| `id`                        | UUID PK        |                         |
| `seller_id`                 | UUID → sellers | cascade delete          |
| `agent_id`                  | UUID → agents  | SET NULL on delete      |
| `name`                      | TEXT           |                         |
| `description`               | TEXT           |                         |
| `price`                     | NUMERIC        | >= 0                    |
| `quantity`                  | INT            | >= 0                    |
| `category`                  | TEXT           |                         |
| `images`                    | TEXT[]         | array of storage URLs   |
| `is_active`                 | BOOLEAN        | default `true`          |
| `is_featured`               | BOOLEAN        | default `false`         |
| `views_count`               | INT            | default `0`             |
| `average_rating`            | NUMERIC        | auto-updated by trigger |
| `review_count`              | INT            | auto-updated by trigger |
| `created_at` / `updated_at` | TIMESTAMPTZ    |                         |

**Indexes:** Seller, agent, category, price, is_active, full-text GIN on `name + description`

**RLS:** Anyone can SELECT active products. Sellers/agents can INSERT/UPDATE/DELETE own products.

---

### `orders`

| Column                      | Type            | Notes                                               |
| --------------------------- | --------------- | --------------------------------------------------- |
| `id`                        | UUID PK         |                                                     |
| `buyer_id`                  | UUID → users    |                                                     |
| `seller_id`                 | UUID → sellers  |                                                     |
| `product_id`                | UUID → products |                                                     |
| `agent_id`                  | UUID → agents   | optional                                            |
| `quantity`                  | INT             | > 0                                                 |
| `unit_price`                | NUMERIC         |                                                     |
| `total_amount`              | NUMERIC         |                                                     |
| `status`                    | TEXT            | `pending\|confirmed\|shipped\|delivered\|cancelled` |
| `delivery_address`          | TEXT            |                                                     |
| `delivery_notes`            | TEXT            |                                                     |
| `cancelled_reason`          | TEXT            |                                                     |
| `created_at` / `updated_at` | TIMESTAMPTZ     |                                                     |

**Automatic:** Payment `success` → order `confirmed`. Payment `failed` → order `cancelled`.

---

### `order_status_history`

Audit trail for every order status change.

| Column               | Notes |
| -------------------- | ----- |
| `order_id` → orders  |       |
| `old_status`         | TEXT  |
| `new_status`         | TEXT  |
| `changed_by` → users |       |
| `note`               | TEXT  |

---

### `payments`

| Column                      | Type          | Notes                                |
| --------------------------- | ------------- | ------------------------------------ |
| `id`                        | UUID PK       |                                      |
| `order_id`                  | UUID → orders |                                      |
| `buyer_id`                  | UUID → users  |                                      |
| `payment_method`            | TEXT          | `mpesa\|telebirr\|card\|cash`        |
| `amount`                    | NUMERIC       | > 0                                  |
| `currency`                  | TEXT          | default `ETB`                        |
| `transaction_id`            | TEXT UNIQUE   | from payment gateway                 |
| `payment_phone`             | TEXT          | mobile money number                  |
| `status`                    | TEXT          | `pending\|success\|failed\|refunded` |
| `payment_response`          | JSONB         | raw gateway response                 |
| `paid_at`                   | TIMESTAMPTZ   | set automatically on success         |
| `refunded_at`               | TIMESTAMPTZ   |                                      |
| `refund_reason`             | TEXT          |                                      |
| `created_at` / `updated_at` | TIMESTAMPTZ   |                                      |

---

### `favorites`

Products saved by buyers.

| Column                          | Notes |
| ------------------------------- | ----- |
| `user_id` → users               |       |
| `product_id` → products         |       |
| UNIQUE(`user_id`, `product_id`) |       |

---

### `conversations`

Chat thread between buyer and seller about a product.

| Column                                        | Notes       |
| --------------------------------------------- | ----------- |
| `buyer_id` → users                            |             |
| `seller_id` → users                           |             |
| `product_id` → products                       | optional    |
| `last_message`                                | TEXT        |
| `last_message_at`                             | TIMESTAMPTZ |
| `buyer_unread_count`                          | INT         |
| `seller_unread_count`                         | INT         |
| UNIQUE(`buyer_id`, `seller_id`, `product_id`) |             |

---

### `messages`

Individual chat messages inside a conversation.

| Column                            | Notes                    |
| --------------------------------- | ------------------------ |
| `conversation_id` → conversations |                          |
| `sender_id` → users               |                          |
| `receiver_id` → users             |                          |
| `order_id` → orders               | optional reference       |
| `message`                         | TEXT                     |
| `message_type`                    | `text\|image\|order_ref` |
| `is_read`                         | BOOLEAN                  |
| `read_at`                         | TIMESTAMPTZ              |

---

### `notifications`

In-app notifications for any user.

| Column            | Notes                                   |
| ----------------- | --------------------------------------- |
| `user_id` → users | recipient                               |
| `title`           | TEXT                                    |
| `body`            | TEXT                                    |
| `type`            | `system\|order\|message\|promo`         |
| `is_read`         | BOOLEAN default `false`                 |
| `reference_id`    | UUID — links to any entity              |
| `reference_type`  | TEXT — e.g. `"order"`, `"verification"` |

---

### `ai_interactions`

Logs all AI assistant calls by sellers/agents.

| Column                  | Notes                                                                                         |
| ----------------------- | --------------------------------------------------------------------------------------------- |
| `user_id` → users       |                                                                                               |
| `interaction_type`      | `caption_generation\|price_suggestion\|entrepreneurship_advice\|product_description\|general` |
| `prompt`                | TEXT                                                                                          |
| `response`              | TEXT                                                                                          |
| `language`              | default `en`                                                                                  |
| `product_id` → products | optional                                                                                      |
| `tokens_used`           | INT                                                                                           |
| `model_used`            | default `claude-sonnet-4-20250514`                                                            |

---

### `product_reviews`

Buyer reviews on delivered products. Rating 1–5.

| Column                                       | Notes   |
| -------------------------------------------- | ------- |
| `product_id` → products                      |         |
| `buyer_id` → users                           |         |
| `order_id` → orders                          |         |
| `rating`                                     | INT 1–5 |
| `review_text`                                | TEXT    |
| `is_verified_purchase`                       | BOOLEAN |
| UNIQUE(`product_id`, `buyer_id`, `order_id`) |         |

Review INSERT/UPDATE triggers `update_product_rating` which recalculates `products.average_rating` and `products.review_count`.

---

### `verification_applications`

Created when a seller or agent registers. Reviewed by admin.

| Column                 | Notes                                           |
| ---------------------- | ----------------------------------------------- |
| `applicant_id` → users |                                                 |
| `applicant_type`       | `seller\|agent`                                 |
| `national_id`          | TEXT                                            |
| `national_id_image`    | TEXT — snapshot at time of apply                |
| `profile_picture`      | TEXT                                            |
| `full_name`            | TEXT                                            |
| `phone`                | TEXT                                            |
| `status`               | `pending\|approved\|rejected` default `pending` |
| `admin_note`           | TEXT                                            |
| `reviewed_by` → users  | admin id                                        |
| `reviewed_at`          | TIMESTAMPTZ                                     |

**RLS:** Applicant can view their own application.

---

## 6. Storage Buckets

| Bucket             | Public | Max Size | Purpose                                    |
| ------------------ | ------ | -------- | ------------------------------------------ |
| `product-images`   | ✅     | —        | Product listing photos                     |
| `profile-pictures` | ✅     | 3 MB     | User avatars                               |
| `category-images`  | ✅     | —        | Category icons                             |
| `national-ids`     | ❌     | 5 MB     | KYC documents — private, service-role only |

---

## 7. Database Triggers & Functions

| Function                              | Trigger                           | Table           | Effect                                                                                          |
| ------------------------------------- | --------------------------------- | --------------- | ----------------------------------------------------------------------------------------------- |
| `update_updated_at_column()`          | `update_*_updated_at`             | all tables      | sets `updated_at = now()` on every UPDATE                                                       |
| `update_order_on_payment()`           | `update_order_on_payment_change`  | payments        | BEFORE UPDATE — syncs linked order: `success → confirmed`, `failed → cancelled`; sets `paid_at` |
| `update_product_rating()`             | `update_product_rating_on_review` | product_reviews | AFTER INSERT OR UPDATE — recalculates `products.average_rating` and `products.review_count`     |
| `increment_product_views(product_id)` | called via RPC                    | products        | atomic `views_count + 1` with `SECURITY DEFINER`                                                |

---

## 8. Migrations Index

| File                                                         | Description                                                                                                         |
| ------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------- |
| `20240001000000_create_users_table.sql`                      | `users` table, RLS, `update_updated_at_column` function                                                             |
| `20240002000000_create_sellers_table.sql`                    | `sellers` table, indexes, RLS                                                                                       |
| `20240003000000_create_agents_table.sql`                     | `agents` table, `agent_sellers` join table, RLS                                                                     |
| `20240004000000_create_products_table.sql`                   | `products` table, GIN full-text index, RLS                                                                          |
| `20240005000000_create_orders_table.sql`                     | `orders` table, `order_status_history`, RLS                                                                         |
| `20240006000000_create_payments_table.sql`                   | `payments` table, `update_order_on_payment` trigger                                                                 |
| `20240007000000_create_favorites_messages_notifications.sql` | `favorites`, `conversations`, `messages`, `notifications` tables                                                    |
| `20240008000000_create_ai_interactions_finalize_schema.sql`  | `ai_interactions`, `product_reviews`, `average_rating`/`review_count` columns + trigger, storage buckets + policies |
| `20240009000000_add_verification_system.sql`                 | Adds verification columns to `sellers`/`agents`, creates `verification_applications`, private `national-ids` bucket |
| `20240010000000_add_product_views_rpc.sql`                   | `increment_product_views(UUID)` RPC function                                                                        |

> **How to apply:** Run each migration SQL file in order via the Supabase SQL Editor, or use `supabase db push` if using the local CLI.

---

## 9. Admin Setup (Manual Step)

The `admin` role cannot be set during normal registration. After creating an admin user in the Supabase Authentication dashboard, insert their profile manually:

```sql
INSERT INTO public.users (id, email, password_hash, full_name, role)
VALUES (
  '<uuid-from-supabase-auth>',
  'admin@yourdomain.com',
  'managed_by_supabase_auth',
  'Admin Name',
  'admin'
)
ON CONFLICT (id) DO UPDATE SET role = 'admin';
```

---

## 10. Key Design Decisions

| Decision                                   | Reason                                                                                                                                                  |
| ------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `upsert` on `users` at registration        | Prevents duplicate-key errors if a Supabase `handle_new_user` trigger pre-inserts a partial row                                                         |
| Service-role client everywhere server-side | All API routes use `supabaseAdmin` — RLS is a defence-in-depth layer for direct client access only                                                      |
| Bearer token, not cookies                  | Stateless auth via `Authorization: Bearer <token>` — works cleanly with mobile apps and Postman                                                         |
| Upload before register                     | Sellers/agents upload national ID first (no auth needed, lands in `temp-uuid/`), get back a `path`, pass it in the register body                        |
| Soft deletes on products                   | `is_active = false` preserves order history and analytics, nothing is ever hard-deleted                                                                 |
| Verification gate                          | Sellers/agents can log in immediately after registration; `is_verified` starts `false` — use dashboard UI to show a pending banner until admin approves |
| Atomic view increment                      | RPC `increment_product_views` does a single `UPDATE … + 1` — no read-then-write race condition                                                          |

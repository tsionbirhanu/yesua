# YESUA � Backend API Integration Reference

> Base URL (development): `http://localhost:3000`
> All JSON responses follow the shape: `{ success, data?, error? }`
> Authenticated routes require the header: `Authorization: Bearer <access_token>`

---

## Table of Contents

1. [Auth Endpoints](#auth-endpoints)
2. [Products Endpoints](#products-endpoints)
3. [Admin Endpoints](#admin-endpoints)
4. [Upload Endpoints](#upload-endpoints)
5. [Response Shapes](#response-shapes)

---

## Auth Endpoints

### POST `/api/auth/register`

Registers a new user account (buyer, seller, or agent).

**Headers:** none required

**Request Body** (`application/json`):

| Field                 | Type   | Required | Notes                                  |
| --------------------- | ------ | -------- | -------------------------------------- |
| `email`               | string | Yes      | Valid email address                    |
| `password`            | string | Yes      | Minimum 8 characters                   |
| `full_name`           | string | Yes      |                                        |
| `role`                | string | Yes      | `"buyer"`, `"seller"`, or `"agent"`    |
| `phone`               | string | No       |                                        |
| `national_id`         | string | No       | Sellers/agents may provide             |
| `national_id_image`   | string | No       | URL from `/api/upload/national-id`     |
| `profile_picture`     | string | No       | URL from `/api/upload/profile-picture` |
| `location`            | string | No       | Sellers and agents                     |
| `shop_name`           | string | No       | Sellers only                           |
| `bio`                 | string | No       | Sellers and agents                     |
| `years_of_experience` | number | No       | Agents only                            |
| `city`                | string | No       | Agents only                            |
| `operating_area`      | string | No       | Agents only                            |

**Success Response `201`:**

```json
{
  "success": true,
  "data": {
    "message": "Account created successfully",
    "user": {
      "id": "uuid",
      "email": "...",
      "full_name": "...",
      "role": "buyer"
    }
  }
}
```

**Error Responses:**

- `400` � Missing required fields, password too short, bad role
- `409` � Email already registered

---

### POST `/api/auth/login`

Authenticates a user and returns a JWT access token.

**Headers:** none required

**Request Body** (`application/json`):

| Field      | Type   | Required |
| ---------- | ------ | -------- |
| `email`    | string | Yes      |
| `password` | string | Yes      |

**Success Response `200`:**

```json
{
  "success": true,
  "data": {
    "message": "Login successful",
    "access_token": "eyJ...",
    "refresh_token": "...",
    "expires_at": 1234567890,
    "user": {
      "id": "uuid",
      "email": "user@example.com",
      "full_name": "Sara Bekele",
      "phone": null,
      "role": "seller",
      "is_active": true,
      "created_at": "2025-01-01T00:00:00Z",
      "profile": {
        "id": "uuid",
        "shop_name": "Sara Crafts",
        "location": "Addis Ababa",
        "is_verified": false,
        "profile_picture": null
      }
    }
  }
}
```

> **Note:** `profile` is `null` for buyers. For sellers it includes `shop_name`, `location`, `is_verified`, `profile_picture`. For agents it includes `location`, `commission_rate`, `is_verified`, `profile_picture`.

> **Frontend:** store `access_token` in `localStorage` as `"access_token"` and `user` object as `"user"`.

**Error Responses:**

- `400` � Missing fields
- `401` � Invalid email or password
- `403` � Account deactivated

---

### POST `/api/auth/logout`

Signs out the currently authenticated user (invalidates the Supabase session cookie).

**Headers:** none required  
**Request Body:** none

**Success Response `200`:**

```json
{ "success": true, "data": { "message": "Logged out successfully" } }
```

> **Frontend:** Also clear `localStorage` keys `access_token` and `user` on the client.

---

### GET `/api/auth/me`

Returns the full profile of the currently authenticated user.

**Headers:** `Authorization: Bearer <access_token>` (required)  
**Request Body:** none

**Success Response `200`:**

```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "email": "user@example.com",
    "full_name": "Sara Bekele",
    "phone": "0911000000",
    "role": "seller",
    "is_active": true,
    "created_at": "2025-01-01T00:00:00Z",
    "profile": {
      "id": "uuid",
      "shop_name": "Sara Crafts",
      "bio": "Handmade goods from Ethiopia",
      "location": "Addis Ababa",
      "is_verified": true,
      "profile_picture": "https://...",
      "national_id": "ID-123"
    }
  }
}
```

> For agents, `profile` additionally includes `commission_rate` and `total_earnings`.  
> For buyers, `profile` is `null`.

**Error Responses:**

- `401` � Missing or invalid token
- `403` � Account deactivated
- `404` � User profile not found

---

## Products Endpoints

### GET `/api/products`

Returns a paginated, filterable, searchable list of active products. **Public � no auth required.**

**Query Parameters:**

| Parameter     | Type    | Default | Notes                                   |
| ------------- | ------- | ------- | --------------------------------------- |
| `search`      | string  | `""`    | Fuzzy match on `name` and `description` |
| `category`    | string  | `""`    | Exact match                             |
| `seller_id`   | string  | `""`    | Filter by seller UUID                   |
| `agent_id`    | string  | `""`    | Filter by agent UUID                    |
| `min_price`   | number  | �       |                                         |
| `max_price`   | number  | �       |                                         |
| `is_featured` | boolean | �       | Pass `"true"` or `"false"`              |
| `page`        | number  | `1`     |                                         |
| `limit`       | number  | `20`    | Max `50`                                |

**Success Response `200`:**

```json
{
  "success": true,
  "data": [
    {
      "id": "uuid",
      "name": "Handwoven Basket",
      "description": "...",
      "price": 450,
      "quantity": 12,
      "category": "Home",
      "images": ["https://..."],
      "is_featured": false,
      "views_count": 34,
      "average_rating": 4.5,
      "review_count": 8,
      "seller_id": "uuid",
      "agent_id": null,
      "created_at": "2025-03-01T00:00:00Z"
    }
  ],
  "count": 150,
  "page": 1,
  "pageSize": 20,
  "totalPages": 8,
  "error": null
}
```

---

### POST `/api/products`

Creates a new product. **Requires auth � seller or agent only.**

**Headers:** `Authorization: Bearer <access_token>`

**Request Body** (`application/json`):

| Field         | Type     | Required          | Notes                                     |
| ------------- | -------- | ----------------- | ----------------------------------------- |
| `name`        | string   | Yes               |                                           |
| `description` | string   | Yes               |                                           |
| `price`       | number   | Yes               | Must be `>= 0`                            |
| `quantity`    | number   | Yes               | Must be `>= 0`                            |
| `category`    | string   | Yes               |                                           |
| `images`      | string[] | No                | Array of public image URLs                |
| `is_featured` | boolean  | No                | Defaults to `false`                       |
| `agent_id`    | string   | No                | Agents only � auto-resolved from token    |
| `seller_id`   | string   | Yes (agents only) | Agents must specify whose product this is |

> **Note:** For sellers, `seller_id` is resolved automatically from the auth token. Agents must explicitly pass `seller_id`.

**Success Response `201`:**

```json
{
  "success": true,
  "data": {
    "message": "Product created successfully",
    "product": { "id": "uuid", "name": "...", ... }
  }
}
```

**Error Responses:**

- `400` � Missing required fields or price/quantity < 0
- `401` � Not authenticated
- `403` � Not a seller or agent
- `404` � Seller/agent profile not found

---

### GET `/api/products/[id]`

Fetches a single product by UUID and increments its view count. **Public � no auth required.**

**Success Response `200`:**

```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "name": "Handwoven Basket",
    "description": "...",
    "price": 450,
    "quantity": 12,
    "category": "Home",
    "images": ["https://..."],
    "is_featured": false,
    "views_count": 35,
    "average_rating": 4.5,
    "review_count": 8,
    "seller_id": "uuid",
    "agent_id": null,
    "created_at": "2025-03-01T00:00:00Z",
    "updated_at": "2025-03-05T00:00:00Z"
  }
}
```

**Error Responses:**

- `404` � Product not found or inactive

---

### PATCH `/api/products/[id]`

Updates a product. **Requires auth � owning seller or linked agent only.**

**Headers:** `Authorization: Bearer <access_token>`

**Request Body** (`application/json`) � at least one field required:

| Field         | Type            |
| ------------- | --------------- |
| `name`        | string          |
| `description` | string          |
| `price`       | number (`>= 0`) |
| `quantity`    | number (`>= 0`) |
| `category`    | string          |
| `images`      | string[]        |
| `is_featured` | boolean         |
| `is_active`   | boolean         |

**Success Response `200`:**

```json
{ "success": true, "data": { "id": "uuid", "name": "...", ... } }
```

**Error Responses:**

- `400` � No fields provided or invalid values
- `401` � Not authenticated
- `403` � Not the owner
- `404` � Product not found

---

### DELETE `/api/products/[id]`

Soft-deletes a product (sets `is_active = false`). **Requires auth � owning seller or linked agent only.**

**Headers:** `Authorization: Bearer <access_token>`  
**Request Body:** none

**Success Response `200`:**

```json
{ "success": true, "data": { "message": "Product deleted successfully" } }
```

**Error Responses:**

- `401` � Not authenticated
- `403` � Not the owner
- `404` � Product not found

---

## Admin Endpoints

> All admin endpoints require `Authorization: Bearer <access_token>` where the user has `role = "admin"`.

---

### GET `/api/admin/verifications`

Returns verification applications. **Admin only.**

**Query Parameters:**

| Parameter | Type   | Default     | Notes                                               |
| --------- | ------ | ----------- | --------------------------------------------------- |
| `status`  | string | `"pending"` | `"pending"`, `"approved"`, `"rejected"`             |
| `type`    | string | �           | `"seller"` or `"agent"` � filters by applicant type |

**Success Response `200`:**

```json
{
  "success": true,
  "data": [
    {
      "id": "uuid",
      "applicant_id": "uuid",
      "applicant_type": "seller",
      "status": "pending",
      "national_id_image": "https://...",
      "admin_note": null,
      "reviewed_by": null,
      "reviewed_at": null,
      "created_at": "2025-03-01T00:00:00Z"
    }
  ]
}
```

---

### PATCH `/api/admin/verifications/[id]`

Approves or rejects a verification application. Also updates the seller/agent `is_verified` flag. **Admin only.**

**Request Body** (`application/json`):

| Field        | Type   | Required | Notes                                  |
| ------------ | ------ | -------- | -------------------------------------- |
| `action`     | string | Yes      | `"approve"` or `"reject"`              |
| `admin_note` | string | No       | Optional note visible to the applicant |

**Success Response `200`:**

```json
{ "success": true, "data": { "message": "Application approved" } }
```

**Error Responses:**

- `400` � Invalid action, or application already reviewed
- `401` � Not authenticated
- `403` � Not an admin
- `404` � Application not found

---

## Upload Endpoints

> Auth is **optional** for both upload endpoints. If authenticated, files go in `<user_id>/...`. If not, a temporary folder `temp-<uuid>/...` is used.

---

### POST `/api/upload/national-id`

Uploads a national ID image to the `national-ids` Supabase Storage bucket.

**Request Body** (`multipart/form-data`):

| Field  | Type | Required | Notes                                  |
| ------ | ---- | -------- | -------------------------------------- |
| `file` | File | Yes      | JPEG, PNG, or WebP only. Max **5 MB**. |

**Success Response `201`:**

```json
{
  "success": true,
  "data": {
    "message": "National ID uploaded successfully",
    "path": "user-uuid/national-id-1234567890.jpg",
    "fullPath": "national-ids/user-uuid/national-id-1234567890.jpg"
  }
}
```

> The returned `path` or `fullPath` can be passed as `national_id_image` in the register body.

**Error Responses:**

- `400` � No file, wrong file type, or file too large

---

### POST `/api/upload/profile-picture`

Uploads a profile picture to the `profile-pictures` Supabase Storage bucket and returns a **public URL**.

**Request Body** (`multipart/form-data`):

| Field  | Type | Required | Notes                                  |
| ------ | ---- | -------- | -------------------------------------- |
| `file` | File | Yes      | JPEG, PNG, or WebP only. Max **3 MB**. |

**Success Response `201`:**

```json
{
  "success": true,
  "data": {
    "message": "Profile picture uploaded successfully",
    "url": "https://your-project.supabase.co/storage/v1/object/public/profile-pictures/...",
    "path": "user-uuid/profile-1234567890.jpg"
  }
}
```

> The returned `url` can be passed as `profile_picture` in the register body.

**Error Responses:**

- `400` � No file, wrong file type, or file too large

---

## Response Shapes

### Success (single item)

```json
{ "success": true, "data": { ... } }
```

### Success (paginated list)

```json
{
  "success": true,
  "data": [...],
  "count": 150,
  "page": 1,
  "pageSize": 20,
  "totalPages": 8,
  "error": null
}
```

### Error

```json
{ "success": false, "error": "Human-readable message" }
```

---

## Common HTTP Status Codes

| Code  | Meaning                                       |
| ----- | --------------------------------------------- |
| `200` | OK                                            |
| `201` | Created                                       |
| `400` | Bad Request � validation error                |
| `401` | Unauthorized � missing or invalid token       |
| `403` | Forbidden � wrong role or account deactivated |
| `404` | Not Found                                     |
| `409` | Conflict � e.g. email already registered      |
| `500` | Internal Server Error                         |

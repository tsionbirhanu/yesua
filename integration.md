# API Integration Documentation

## Auth Endpoints

### 1. Register User

- **URL**: `/api/auth/register`
- **Method**: `POST`
- **Description**: Registers a new user (buyer, seller, or agent).
- **Request Type**: `application/json`
- **Expected Body Parameters**:
  - `email` (string, required)
  - `password` (string, required, minimum 8 characters)
  - `full_name` (string, required)
  - `role` (string, required, must be `"buyer"`, `"seller"`, or `"agent"`)
  - `phone` (string, optional)
  - `national_id` (string, optional, primarily for sellers and agents)
  - `profile_picture` (string, optional)
  - `location` (string, optional, for sellers and agents)
  - `shop_name` (string, optional, for sellers)
  - `bio` (string, optional)

### 2. Login User

- **URL**: `/api/auth/login`
- **Method**: `POST`
- **Description**: Authenticates a user and returns a session.
- **Request Type**: `application/json`
- **Expected Body Parameters**:
  - `email` (string, required)
  - `password` (string, required)

### 3. Logout User

- **URL**: `/api/auth/logout`
- **Method**: `POST`
- **Description**: Signs out the currently authenticated user.
- **Request Type**: N/A
- **Expected Body Parameters**: None

### 4. Get Current User (Me)

- **URL**: `/api/auth/me`
- **Method**: `GET`
- **Description**: Retrieves the profile data of the currently authenticated user.
- **Headers**: `Authorization: Bearer <token>`
- **Expected Body Parameters**: None

---

## Admin Endpoints

### 1. Get Verification Applications

- **URL**: `/api/admin/verifications`
- **Method**: `GET`
- **Description**: Fetches all verification applications (Admin only).
- **Query Parameters**:
  - `status` (string, optional, defaults to `"pending"`)
  - `type` (string, optional, filters by `applicant_type`)
- **Expected Body Parameters**: None

### 2. Update Verification Status

- **URL**: `/api/admin/verifications/[id]`
- **Method**: `PATCH`
- **Description**: Approves or rejects a specific verification application (Admin only).
- **Request Type**: `application/json`
- **Expected Body Parameters**:
  - `action` (string, required, must be `"approve"` or `"reject"`)
  - `admin_note` (string, optional)

---

## Products Endpoints

### 1. Get Products

- **URL**: `/api/products`
- **Method**: `GET`
- **Description**: Fetches a paginated, filterable, and searchable list of active products.
- **Query Parameters**:
  - `search` (string, optional)
  - `category` (string, optional)
  - `seller_id` (string, optional)
  - `agent_id` (string, optional)
  - `min_price` (number, optional)
  - `max_price` (number, optional)
  - `is_featured` (boolean, optional)
  - `page` (number, optional, defaults to `1`, max limit enforced)
  - `limit` (number, optional, defaults to `20`, max `50`)
- **Expected Body Parameters**: None

### 2. Create Product

- **URL**: `/api/products`
- **Method**: `POST`
- **Description**: Creates a new product. Restricted to sellers and agents.
- **Request Type**: `application/json`
- **Expected Body Parameters**:
  - `name` (string, required)
  - `description` (string, required)
  - `price` (number, required, must be `>= 0`)
  - `quantity` (number, required, must be `>= 0`)
  - `category` (string, required)
  - `images` (array of strings, optional)
  - `is_featured` (boolean, optional)
  - `agent_id` (string, optional)
  - `seller_id` (string, required if being created by an agent)

### 3. Get Product by ID

- **URL**: `/api/products/[id]`
- **Method**: `GET`
- **Description**: Fetches a single active product by its ID and increments the view count.
- **Expected Body Parameters**: None

### 4. Update Product

- **URL**: `/api/products/[id]`
- **Method**: `PATCH`
- **Description**: Updates a product's details. Must be the owning seller or linked agent.
- **Request Type**: `application/json`
- **Expected Body Parameters** (requires at least one field):
  - `name` (string, optional)
  - `description` (string, optional)
  - `price` (number, optional, must be `>= 0`)
  - `quantity` (number, optional, must be `>= 0`)
  - `category` (string, optional)
  - `images` (array of strings, optional)
  - `is_featured` (boolean, optional)
  - `is_active` (boolean, optional)

### 5. Delete (Deactivate) Product

- **URL**: `/api/products/[id]`
- **Method**: `DELETE`
- **Description**: Soft deletes a product by setting `is_active = false`. Must be the owning seller or linked agent.
- **Expected Body Parameters**: None

---

## Upload Endpoints

### 1. Upload National ID

- **URL**: `/api/upload/national-id`
- **Method**: `POST`
- **Description**: Uploads a national ID image to Supabase Storage. Unauthenticated users get temp folders.
- **Request Type**: `multipart/form-data`
- **Expected Body Parameters**:
  - `file` (File, required, Max 5MB, format: JPEG, PNG, or WebP)

### 2. Upload Profile Picture

- **URL**: `/api/upload/profile-picture`
- **Method**: `POST`
- **Description**: Uploads a profile picture to Supabase Storage and returns a public URL. Unauthenticated users get temp folders.
- **Request Type**: `multipart/form-data`
- **Expected Body Parameters**:
  - `file` (File, required, Max 3MB, format: JPEG, PNG, or WebP)

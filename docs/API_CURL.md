# Store & Product API – cURL commands

Use these against your running backend. Set `BASE` and use `-b cookies.txt` for routes that require auth (same session as in [AUTH_CURL.md](./AUTH_CURL.md)).

```bash
BASE="http://localhost:3001"
# Sign in first for auth-required routes:
# curl -s -c cookies.txt -X POST "{{BASE}}/api/auth/sign-in/email" -H "Content-Type: application/json" -H "Origin: {{BASE}}" -d '{"email":"test@example.com","password":"password123"}'
```

---

## Stores

### List stores (optional filter by type, pagination)

```bash
# All stores (default page=1, limit=20)
curl -s "$BASE/api/stores" | jq

# With pagination: ?page=1&limit=10
curl -s "$BASE/api/stores?page=1&limit=10" | jq

# Filter by type (e.g. mechanical, software, ui-ux)
curl -s "$BASE/api/stores?type=software" | jq
```

Response shape: `{ data: [...], total, page, limit, totalPages }`.

### Get one store (with products)

```bash
# Replace :id with store id (e.g. from create response)
curl -s "{{BASE}}/api/stores/STORE_ID" | jq
```

### Create store (auth)

```bash
curl -s -b cookies.txt -X POST "{{BASE}}/api/stores" \
  -H "Content-Type: application/json" \
  -H "Origin: {{BASE}}" \
  -d '{
    "name": "My Store",
    "slug": "my-store",
    "description": "Selling dev tools.",
    "type": "software"
  }' | jq
```

### Update store (auth, owner only)

```bash
curl -s -b cookies.txt -X PATCH "{{BASE}}/api/stores/STORE_ID" \
  -H "Content-Type: application/json" \
  -H "Origin: {{BASE}}" \
  -d '{
    "name": "Updated Store Name",
    "description": "New description.",
    "type": "ui-ux"
  }' | jq
```

### Delete store (auth, owner only)

```bash
curl -s -b cookies.txt -X DELETE "{{BASE}}/api/stores/STORE_ID" -H "Origin: {{BASE}}" | jq
```

### List products in a store (optional search, pagination)

```bash
# All products in store (default page=1, limit=20)
curl -s "$BASE/api/stores/STORE_ID/products" | jq

# With pagination and search
curl -s "$BASE/api/stores/STORE_ID/products?search=widget&page=1&limit=10" | jq
```

Response shape: `{ data: [...], total, page, limit, totalPages }`.

---

## Products

### Search products app-wide (pagination)

```bash
# All products (with store info, default page=1, limit=20)
curl -s "$BASE/api/products" | jq

# With pagination: ?page=1&limit=10
curl -s "$BASE/api/products?page=1&limit=10" | jq

# Search by query
curl -s "$BASE/api/products?q=template" | jq
```

Response shape: `{ data: [...], total, page, limit, totalPages }`.

### Get one product (with store info)

```bash
curl -s "{{BASE}}/api/products/PRODUCT_ID" | jq
```

### Create product in store (auth, store owner only)

```bash
curl -s -b cookies.txt -X POST "{{BASE}}/api/stores/STORE_ID/products" \
  -H "Content-Type: application/json" \
  -H "Origin: {{BASE}}" \
  -d '{
    "name": "Cool Widget",
    "description": "A useful widget.",
    "price": "9.99",
    "status": "ACTIVE"
  }' | jq
```

- **status**: `ACTIVE` | `DRAFT` | `ARCHIVED` (optional, default `ACTIVE`).

### Update product (auth, store owner only)

```bash
curl -s -b cookies.txt -X PATCH "{{BASE}}/api/products/PRODUCT_ID" \
  -H "Content-Type: application/json" \
  -H "Origin: {{BASE}}" \
  -d '{
    "name": "Updated Widget",
    "description": "New description.",
    "price": "12.00",
    "status": "DRAFT"
  }' | jq
```

### Delete product (auth, store owner only)

```bash
curl -s -b cookies.txt -X DELETE "{{BASE}}/api/products/PRODUCT_ID" -H "Origin: {{BASE}}" | jq
```

---

## Quick reference

| Method | URL | Auth | Description |
|--------|-----|------|-------------|
| GET | `/api/stores` | No | List stores (`?type=`, `?page=`, `?limit=`) |
| GET | `/api/stores/:id` | No | Get store with products |
| POST | `/api/stores` | Yes | Create store |
| PATCH | `/api/stores/:id` | Yes (owner) | Update store |
| DELETE | `/api/stores/:id` | Yes (owner) | Delete store |
| GET | `/api/stores/:id/products` | No | List products in store (`?search=`, `?page=`, `?limit=`) |
| GET | `/api/products` | No | Search products app-wide (`?q=`, `?page=`, `?limit=`) |
| GET | `/api/products/:id` | No | Get product with store |
| POST | `/api/stores/:id/products` | Yes (owner) | Create product |
| PATCH | `/api/products/:id` | Yes (owner) | Update product |
| DELETE | `/api/products/:id` | Yes (owner) | Delete product |

Auth = send session cookie (`-b cookies.txt`) and `Origin: {{BASE}}` where needed.

---

## My stores (dashboard)

### List stores owned by current user (auth)

```bash
curl -s -b cookies.txt -H "Origin: {{BASE}}" "$BASE/api/users/me/stores" | jq
```

Returns an array of stores where the current user is owner (any status). Use this for the user dashboard.

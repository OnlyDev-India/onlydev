# Auth API – cURL commands

Use these against your running backend. Better-auth requires an **Origin** header; use the same URL as your backend.

```bash
# Set once to match your backend (e.g. port 3001 or 4000)
BASE="http://localhost:3001"
```

---

## 1. Health check (no auth)

```bash
curl -s "{{BASE}}/api/health" | jq
```

---

## 2. Sign up (email + password)

```bash
curl -s -X POST "{{BASE}}/api/auth/sign-up/email" \
  -H "Content-Type: application/json" \
  -H "Origin: {{BASE}}" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "password": "password123"
  }' | jq
```

---

## 3. Sign in (saves session cookie to `cookies.txt`)

```bash
curl -s -c cookies.txt -X POST "{{BASE}}/api/auth/sign-in/email" \
  -H "Content-Type: application/json" \
  -H "Origin: {{BASE}}" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }' | jq
```

---

## 4. Get session (uses cookie; proves you're logged in)

```bash
curl -s -b cookies.txt -H "Origin: {{BASE}}" "{{BASE}}/api/auth/get-session" | jq
```

---

## 5. Get current user (app route, uses same session cookie)

```bash
curl -s -b cookies.txt "{{BASE}}/api/users/me" | jq
```

---

## 6. Create a store (organization)

Requires an active session (sign in first and use `-b cookies.txt`). Stores use the organization plugin with optional `description` and `type` (e.g. `mechanical`, `software`, `ui-ux`).

```bash
curl -s -b cookies.txt -X POST "{{BASE}}/api/auth/organization/create" \
  -H "Content-Type: application/json" \
  -H "Origin: {{BASE}}" \
  -d '{
    "name": "My Store",
    "slug": "my-store",
    "description": "Selling dev tools and templates.",
    "type": "software"
  }' | jq
```

- **name** (required): Display name of the store.
- **slug** (required): URL-friendly id (e.g. `my-store`); must be unique.
- **description**, **type**: Optional; match your store schema.

---

## 7. Sign out (uses cookie, then clears session)

```bash
curl -s -b cookies.txt -X POST "{{BASE}}/api/auth/sign-out" \
  -H "Origin: {{BASE}}" | jq
```

After sign-out, these should not return a session/user:

```bash
curl -s -b cookies.txt -H "Origin: {{BASE}}" "{{BASE}}/api/auth/get-session" | jq
curl -s -b cookies.txt "{{BASE}}/api/users/me" | jq
```

---

## One-liner flow (sign up → sign in → session → me → sign out)

```bash
BASE="http://localhost:3001"

# Sign up
curl -s -X POST "{{BASE}}/api/auth/sign-up/email" \
  -H "Content-Type: application/json" -H "Origin: {{BASE}}" \
  -d '{"name":"Test User","email":"test@example.com","password":"password123"}'

# Sign in (save cookie)
curl -s -c cookies.txt -X POST "{{BASE}}/api/auth/sign-in/email" \
  -H "Content-Type: application/json" -H "Origin: {{BASE}}" \
  -d '{"email":"test@example.com","password":"password123"}'

# Get session
curl -s -b cookies.txt -H "Origin: {{BASE}}" "{{BASE}}/api/auth/get-session"

# Get current user
curl -s -b cookies.txt "{{BASE}}/api/users/me"

# Sign out
curl -s -b cookies.txt -X POST "{{BASE}}/api/auth/sign-out" -H "Origin: {{BASE}}"
```

---

## Why `Origin: {{BASE}}`?

Better-auth validates the **Origin** header (CSRF protection). cURL does not send it by default, so you get `MISSING_OR_NULL_ORIGIN`. Sending `-H "Origin: {{BASE}}"` with the same URL as your backend fixes it. The backend trusts `localhost` origins (see `trustedOrigins` in `auth.ts`).

---

## Optional: no `jq`

If you don't have `jq`, drop the `| jq` from the commands; responses will be raw JSON.

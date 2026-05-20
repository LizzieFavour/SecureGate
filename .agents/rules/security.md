---
trigger: always_on
---

# Security Rules

## Golden Rule

Never trust the client.

All validation and authorization must happen server-side.

---

# Password Security

Passwords must:

- use bcryptjs
- use 12 salt rounds
- never be logged
- never be returned in API responses

---

# Token Security

Verification and reset tokens must:

- be random
- be single-use
- expire
- be deleted after use

Use:

```ts
crypto.randomBytes(32).toString("hex")
```

---

# Authentication Security

Never reveal:

- whether email exists
- whether account exists
- whether password is partially correct

Use generic auth errors.

---

# Session Security

Sessions must:

- expire appropriately
- avoid sensitive payloads
- use secure cookies in production

---

# Middleware Protection

Protected routes must validate:

- authentication
- verification status

before rendering protected content.

---

# Rate Limiting

Sensitive routes must be protected:

- login
- forgot-password
- resend-verification

---

# Input Validation

All inputs must:

- use Zod
- sanitize unexpected fields
- reject malformed requests

---

# Environment Variables

Secrets must exist ONLY in:

- `.env.local`
- Vercel environment variables

Never commit secrets.

---

# Logging Rules

Never log:

- passwords
- tokens
- secrets
- auth headers

---

# Email Security

Verification links must:

- expire
- use HTTPS in production
- avoid leaking internal IDs

---

# CSRF Protection

Use built-in Auth.js protections where applicable.

Avoid custom auth cookies.

---

# HTTP Headers

Required headers:

- X-Frame-Options
- X-Content-Type-Options
- Referrer-Policy

---

# Secure Defaults

If uncertain:

- deny access
- fail securely
- return safe errors

---

# Defensive Programming

Assume:

- users manipulate requests
- tokens expire
- sessions disappear
- attackers automate requests

Build accordingly.
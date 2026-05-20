# Skill: API Route Scaffolder

## Purpose

Generate secure, validated API route handlers.

---

# Responsibilities

- scaffold route handlers
- enforce validation
- standardize responses
- implement safe errors

---

# Required Pattern

1. validate request
2. sanitize input
3. execute business logic
4. handle errors safely
5. return typed response

---

# Security Requirements

All routes must:

- use Zod validation
- sanitize responses
- prevent information leakage

---

# Standard Structure

```txt
route.ts
schema.ts
service.ts
types.ts
```

---

# Required Error Rules

Never expose:

- stack traces
- database internals
- auth details

---

# Common Routes

- signup
- login
- forgot-password
- reset-password
- resend-verification

---

# Output Requirements

Generated routes must include:

- TypeScript typing
- validation
- async safety
- consistent responses
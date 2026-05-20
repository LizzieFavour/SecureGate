---
trigger: always_on
---

# Architecture Rules

## Architectural Style

SecureGate follows a modular feature-oriented architecture.

Primary goals:

- security
- maintainability
- scalability
- separation of concerns

---

# Layer Responsibilities

## UI Layer

Location:

```txt
src/components/
src/app/
```

Responsibilities:

- rendering
- client interactions
- form handling
- accessibility

Must NOT:

- access database directly
- contain authentication logic
- contain business rules

---

## Service Layer

Location:

```txt
src/services/
```

Responsibilities:

- business logic
- token generation
- email orchestration
- auth workflows

Must NOT:

- contain JSX
- mutate request objects

---

## Data Layer

Location:

```txt
src/lib/
src/prisma/
```

Responsibilities:

- Prisma client
- database access
- query abstraction

---

## Validation Layer

Location:

```txt
src/schemas/
```

Responsibilities:

- Zod schemas
- type-safe validation
- reusable validation contracts

---

# Feature Modules

Each auth flow should remain isolated:

- signup
- login
- email verification
- password reset
- dashboard protection

Avoid giant shared utility files.

---

# Routing Rules

Use App Router conventions.

Protected routes must enforce checks:

- middleware
- server session validation

Never rely solely on client redirects.

---

# Token Strategy

Verification and reset tokens must:

- use crypto.randomBytes
- have expiry timestamps
- be single-use
- be deleted after use

---

# Session Strategy

Preferred strategy:

JWT sessions with server validation.

Reasons:

- simpler deployment
- scalable
- stateless
- efficient for MVP scope

---

# Error Handling

Use centralized helpers where possible.

Never expose:

- database errors
- stack traces
- Prisma internals
- token values

---

# Middleware Standards

Middleware responsibilities:

- route protection
- rate limiting
- security headers

Middleware must remain lightweight.

---

# Component Rules

Components should be:

- small
- composable
- single-purpose

Avoid monolithic auth forms.

---

# Scalability Guidance

Future additions should support:

- OAuth providers
- MFA
- audit logging
- RBAC
- billing

Current architecture must not block these additions.
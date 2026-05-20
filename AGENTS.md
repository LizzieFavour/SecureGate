# AGENTS.md

## Project Overview

SecureGate is a production-focused authentication and security application built with:

- Next.js 14 App Router
- TypeScript
- Prisma ORM
- PostgreSQL
- NextAuth/Auth.js
- Resend
- Tailwind CSS
- Zod
- Upstash Rate Limiting

The application demonstrates secure identity and access management patterns including:

- User registration
- Email verification
- Secure login
- Password reset
- Protected routes
- Session handling
- Rate limiting
- Security hardening

---

# AI Agent Operating Rules

## Core Engineering Principles

The agent must follow these principles throughout the project:

1. Security First
2. Explicit over implicit
3. Server-side validation before persistence
4. Never trust client input
5. Avoid premature abstraction
6. Prefer composable architecture
7. Build incrementally by phase
8. Preserve type safety everywhere
9. Minimize duplicated logic
10. Optimize for maintainability over cleverness

---

# Required Project Standards

## Authentication Rules

- Passwords must ALWAYS be hashed with bcryptjs using 12 salt rounds
- Sessions must NEVER expose sensitive data
- Email verification tokens must expire after 15 minutes
- Password reset tokens must expire after 1 hour
- Tokens must be cryptographically secure
- Authentication errors must never leak account existence
- Middleware protection must be enforced server-side

## Database Rules

- All database access must go through Prisma
- No raw SQL unless absolutely required
- Use transactions where consistency matters
- Prisma schema must remain source of truth
- Migrations must be committed

## API Rules

- Every route must validate input using Zod
- Every route must return typed responses
- Rate limiting must exist on sensitive endpoints
- Error messages must be sanitized
- API routes must remain small and focused

## UI Rules

- Forms require:
  - loading states
  - validation states
  - accessible labels
  - disabled submit during loading
- Password strength indicator is required
- Error messages must be user-friendly
- Design must remain minimal and clean

---

# Folder Structure

```txt
src/
  app/
  actions/
  components/
  lib/
  hooks/
  emails/
  schemas/
  types/
  services/
  middleware/

prisma/
  schema.prisma
  migrations/

skills/
workflows/
.agents/
```

---

# Engineering Constraints

## Do NOT

- hardcode secrets
- expose stack traces
- trust frontend validation alone
- duplicate validation schemas
- store plain text passwords
- reveal whether email exists
- bypass middleware checks
- use client-side redirects for security

## Always

- validate on server
- sanitize inputs
- hash passwords
- expire tokens
- use environment variables
- write modular components
- document security decisions

---

# Preferred Patterns

## Validation

- Zod for all schemas
- Shared schema definitions
- Type inference from schemas

## State Management

- Prefer server actions where appropriate
- Use React hooks minimally
- Avoid unnecessary global state

## Styling

- Tailwind CSS only
- Reusable UI primitives
- Design tokens from design-system.md

---

# Deployment Standards

- Vercel deployment required
- Environment variables configured in dashboard
- `.env.local` must never be committed
- Production build must pass lint + typecheck

---

# Recommended AI Agent Workflow

1. Read architecture rules
2. Read security rules
3. Scaffold database
4. Scaffold authentication
5. Add verification flows
6. Add password reset
7. Add rate limiting
8. Harden middleware
9. Polish UI
10. Run security review

---

# Required Markdown Deliverables

The agent must maintain:

- REFLECTION.md
- README.md
- architecture documentation
- security documentation
- workflow documentation

---

# Definition of Done

The feature is complete only when:

- fully typed
- linted
- validated
- tested manually
- secure by default
- accessible
- production deployable
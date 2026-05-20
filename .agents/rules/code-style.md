---
trigger: always_on
---

# Code Style Rules

## Language

- TypeScript only
- strict mode enabled
- avoid `any`

---

# Naming Conventions

## Variables

Use camelCase.

Good:

```ts
emailVerificationToken
```

Bad:

```ts
email_verification_token
```

---

## Components

Use PascalCase.

```tsx
LoginForm.tsx
```

---

## Constants

Use UPPER_SNAKE_CASE.

```ts
MAX_LOGIN_ATTEMPTS
```

---

# Function Rules

Functions should:

- do one thing
- remain under ~40 lines when possible
- have explicit return types

---

# Import Order

1. external libraries
2. internal aliases
3. relative imports

---

# Validation

All incoming data must:

- use Zod
- be parsed server-side

Never trust client types.

---

# Error Handling

Prefer:

```ts
try/catch
```

for async server logic.

Return safe errors only.

---

# Comments

Only add comments when logic is non-obvious.

Avoid redundant comments.

Bad:

```ts
// increment count
count++;
```

---

# React Rules

Prefer:

- server components
- controlled forms
- reusable form primitives

Avoid:

- unnecessary useEffect
- deeply nested props

---

# Tailwind Rules

- use utility classes
- avoid inline styles
- extract repeated patterns

---

# File Naming

Use kebab-case for folders.

Use PascalCase for components.

---

# Prisma Rules

- keep schema readable
- add indexes intentionally
- avoid duplicated fields

---

# API Route Rules

Every route must:

- validate input
- handle failures
- return typed responses
- sanitize errors

---

# Accessibility

Forms must include:

- labels
- aria-invalid
- keyboard accessibility
- visible focus states

---

# Formatting

Use:

- Prettier
- ESLint
- consistent spacing
- trailing commas
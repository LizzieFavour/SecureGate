# Skill: DB Migration Runner

## Purpose

Manage Prisma schema changes and migrations safely.

---

# Responsibilities

- update schema
- generate migrations
- validate migration integrity
- protect production consistency

---

# Workflow

1. update schema.prisma
2. run migration
3. inspect generated SQL
4. validate Prisma client
5. commit migration files

---

# Rules

Never:

- edit production migrations manually
- delete migration history carelessly
- bypass migration review

---

# Required Commands

```bash
npx prisma migrate dev
npx prisma generate
```

---

# Verification Checklist

- tables created correctly
- indexes exist
- constraints valid
- timestamps correct

---

# Security Considerations

Sensitive fields:

- passwords
- tokens
- sessions

must use correct column types and indexes.
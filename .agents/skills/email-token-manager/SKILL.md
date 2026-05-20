# Skill: Email Token Manager

## Purpose

Handle verification and password reset token workflows.

---

# Responsibilities

- generate tokens
- store expiry
- validate tokens
- delete consumed tokens

---

# Token Rules

Verification token:

- 15 minute expiry

Password reset token:

- 1 hour expiry

---

# Required Security

- crypto-secure randomness
- single-use tokens
- safe expiration handling
---
trigger: always_on
---

# Design System

## Design Philosophy

SecureGate should feel:

- trustworthy
- modern
- minimal
- secure
- fast

The UI should avoid unnecessary decoration.

---

# Color Palette

## Primary

```txt
Slate / Zinc neutrals
```

## Accent

```txt
Blue for actions
Green for success
Red for destructive states
Amber for warnings
```

---

# Typography

## Font

Preferred:

- Inter

Fallback:

- system-ui

---

# Font Sizes

```txt
xs  = helper text
sm  = labels
base = body
lg  = section headings
xl+ = page headings
```

---

# Spacing

Use Tailwind spacing scale consistently.

Avoid arbitrary pixel values.

---

# Buttons

Variants:

- primary
- secondary
- ghost
- destructive

All buttons must include:

- hover state
- focus state
- disabled state
- loading state

---

# Forms

Forms must support:

- validation feedback
- accessible labels
- keyboard navigation
- inline errors

---

# Input Design

Inputs should:

- have consistent height
- visible focus ring
- sufficient contrast

---

# Layout

Max width:

```txt
max-w-md
max-w-lg
```

for auth pages.

---

# Auth Screens

All auth pages should maintain:

- centered layout
- consistent spacing
- shared card structure

---

# Feedback States

## Success

- green accents
- clear confirmations

## Errors

- human-readable
- non-technical
- concise

---

# Loading States

Use:

- button spinners
- skeletons sparingly

Avoid layout shifting.

---

# Mobile Standards

Must be fully responsive.

Support:

- small mobile widths
- keyboard-safe layouts

---

# Motion

Animations should be subtle.

Prefer:

- opacity transitions
- small transforms

Avoid distracting motion.

---

# Accessibility Standards

Minimum:

- WCAG AA contrast
- keyboard navigation
- screen reader labels
- semantic HTML
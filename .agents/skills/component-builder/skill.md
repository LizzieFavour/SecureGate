# Skill: Component Builder

## Purpose

Build reusable, accessible, production-ready UI components.

---

# Responsibilities

- create reusable components
- enforce design system
- ensure accessibility
- support loading/error states
- maintain responsiveness

---

# Required Standards

## Accessibility

Every form component must include:

- label
- focus state
- aria attributes
- keyboard support

---

# Component Rules

Components must:

- remain composable
- avoid duplicated logic
- separate UI from business logic

---

# Preferred Stack

- React
- TypeScript
- Tailwind CSS
- shadcn/ui where useful

---

# Common Components

- Button
- Input
- PasswordInput
- AuthCard
- FormError
- LoadingButton
- PasswordStrengthMeter

---

# Output Requirements

Every component must include:

- typed props
- loading support
- responsive styles
- clean exports

---

# Anti-Patterns

Avoid:

- giant components
- inline business logic
- prop drilling
- inaccessible markup
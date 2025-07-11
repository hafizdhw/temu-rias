## AI Rule: Shadcn UI in SvelteKit

This document outlines best practices and conventions for using **Shadcn UI components** in SvelteKit projects with **Svelte 5** and **TypeScript**. Follow these guidelines for consistent, maintainable, and idiomatic UI development.

---

### 🟦 General Principles

- **Import Shadcn UI components** from `$lib/components/ui`.
- **Reference the official documentation:** [Shadcn Svelte Components](mdc:https:/next.shadcn-svelte.com/docs/components).
- **Use Shadcn UI for all UI primitives** (buttons, cards, alerts, forms, etc.).
- **Do not use custom or third-party UI components** unless a Shadcn alternative is unavailable. If you must use an alternative, document the reason and the chosen component.

---

### 🧱 Component Usage

- **Always utilize [Shadcn UI components](mdc:https:/next.shadcn-svelte.com/docs/components)** for all UI elements and interactions.
- When implementing new features or updating UI, reference the official Shadcn Svelte documentation to ensure best practices and consistency.
- Avoid using custom or third-party UI components unless a required component is not available in Shadcn UI. If you must use an alternative, document the reason and the chosen alternative.

---

### 📝 Usage Examples

#### Card Component

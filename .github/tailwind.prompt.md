## AI Rule: Tailwind CSS

This document outlines best practices and conventions for UI styling using **Tailwind CSS v4.x** and **Shadcn UI components** in SvelteKit projects. Follow these guidelines for maintainable, consistent, and idiomatic styling.

---

### 🟦 General Principles

- **Use Tailwind CSS v4.x** for all utility-first styling.
- **Organize Tailwind classes** with the `cn()` utility from `$lib/utils`.
- **Utilize Shadcn UI components** for all UI elements and interactions.
- Reference the official documentation for [Tailwind CSS v4](mdc:https:/tailwindcss.com/docs/installation) and [Shadcn Svelte](mdc:https:/next.shadcn-svelte.com/docs/components).

---

### 🛠️ Tailwind CSS Usage

- Always use **Tailwind CSS version 4.x** as specified in `package.json`.
- When adding or updating dependencies or utility classes, ensure compatibility with Tailwind CSS v4.
- Use utility classes for layout, spacing, color, and typography.

**Example:**

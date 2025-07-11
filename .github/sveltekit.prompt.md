## AI Rule: SvelteKit

This document outlines best practices and conventions for SvelteKit projects using **Svelte 5** and **TypeScript**. Follow these guidelines for maintainable, performant, and idiomatic SvelteKit code.

---

### 🟦 General Principles

- **Write concise, technical, and maintainable code.**
- **Prioritize performance, accessibility, and minimal JavaScript.**
- Use descriptive variable names and follow SvelteKit conventions.
- Organize files using SvelteKit's file-based routing.
- Apply DRY (Don't Repeat Yourself) and KISS (Keep It Simple, Stupid) principles.

---

### 🛠️ Svelte & SvelteKit Usage

- **Use Svelte version 5** for all components and dependencies.
- Reference the [official Svelte v5 documentation](mdc:https:/svelte.dev/docs).
- In runes mode, **do not use** `export let` or `$:`; use `$props()`, `$derived`, and `$effect`.

#### Svelte Runes & Reactivity

- Use `$state` for reactive state:
  ```typescript
  let count = $state(0);
  ```
- Use `$derived` for computed values:
  ```typescript
  let doubled = $derived(count * 2);
  ```
- Use `$effect` for side effects:
  ```typescript
  $effect(() => {
    console.log(count);
  });
  ```
- Use `$props()` for props:
  ```typescript
  let { open, initialName } = $props();
  ```
- Use `$bindable` for two-way bindable props.
- Use `$inspect` for debugging state (development only).

---

### 🗂️ Project Structure & Routing

- Follow the recommended project structure:
  ```
  - src/
    - lib/
    - routes/
    - app.html
  - static/
  - svelte.config.js
  - vite.config.js
  ```
- Use file-based routing in `src/routes/`.
- Implement dynamic routes with `[slug]` syntax.
- Use `+error.svelte` for error handling pages.

---

### 🔄 Data Loading & SSR

- **Always prioritize SSR (Server-Side Rendering)** for data fetching and rendering.
- Use `export const load: PageServerLoad` for SSR data fetching.
- For data loading in components:
  ```typescript
  let { data }: PageProps = $props();
  ```
- Use client-side or hybrid rendering only when strictly required (e.g., browser APIs, real-time features) and document the reason.

---

### 🧩 State Management

- Use classes only for complex state machines:
  ```typescript
  class Counter {
    count = $state(0);
    incrementor = $state(1);
    increment() {
      this.count += this.incrementor;
    }
    resetCount() {
      this.count = 0;
    }
    resetIncrementor() {
      this.incrementor = 1;
    }
  }
  export const counter = new Counter();
  ```
- Use in components:
  ```svelte
  <script lang="ts">
    import { counter } from './counter.svelte.ts';
  </script>
  <button onclick={() => counter.increment()}>
    Count: {counter.count}
  </button>
  ```

---

### ⚡ Event Binding & Reactivity

- Always use `onclick` instead of `on:click`:
  ```svelte
  <button onclick={() => doSomething()}>Click me</button>
  ```
- Use `$state` for all reactive values.
- Do not use `createEventDispatcher` (deprecated).

---

### 🧱 Component Development

- Create `.svelte` files for components.
- Use `.svelte.ts` for logic/state machines.
- Use Svelte's props and runes for data passing and local state.
- Implement proper component composition and reusability.

---

### 📝 Forms & Actions

- Use SvelteKit's form actions for server-side form handling.
- Use Svelte's reactive declarations for client-side validation.
- Prefer progressive enhancement for forms (support JS-optional submissions).

---

### ♿ Accessibility

- Use semantic HTML in Svelte components.
- Add ARIA attributes as needed.
- Ensure keyboard navigation for interactive elements.
- Use `bind:this` for programmatic focus management.

---

### 🚀 Performance Optimization

- Leverage Svelte's compile-time optimizations.
- Use `{#key}` blocks to force re-rendering when needed.
- Use dynamic imports for code splitting.
- Profile and monitor performance with browser dev tools.
- Use `$effect.tracking()` for effect dependencies.
- Minimize client-side JS; leverage SSR/SSG.
- Implement lazy loading for images/assets.

---

### 🔎 SEO & Meta Tags

- Use `<svelte:head>` for meta information.
- Implement canonical URLs.
- Create reusable SEO components for meta management.

---

### 🟨 TypeScript

- Use TypeScript for all code.
- Prefer interfaces over types.
- Avoid enums; use `const` objects.
- Use functional components with TypeScript interfaces for props.
- Enable strict mode for type safety.

---

### 🏷️ Naming Conventions

- Use lowercase-hyphens for component files (e.g., `auth-form.svelte`).
- Use PascalCase for component names in imports/usage.
- Use camelCase for variables, functions, and props.

---

### 🌐 API & Data Fetching

- Use load functions for server-side data fetching.
- Implement error handling for all data operations.
- Create API routes in `src/routes/api/`.
- Use SvelteKit hooks for global API middleware.

---

### 🗝️ Key Conventions & Resources

1. Embrace Svelte's simplicity; avoid over-engineering.
2. Use SvelteKit for full-stack SSR/API.
3. Prioritize Web Vitals (LCP, FID, CLS).
4. Use environment variables for config.
5. Follow Svelte best practices for composition/state.
6. Test for cross-browser compatibility.
7. Keep Svelte/SvelteKit up to date.

---

### 📚 References

- [Svelte 5 Runes](mdc:https:/svelte-5-preview.vercel.app/docs/runes)
- [Svelte Documentation](mdc:https:/svelte.dev/docs)
- [SvelteKit Documentation](mdc:https:/kit.svelte.dev/docs)


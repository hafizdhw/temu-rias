## AI Rule: Lucide Icons in SvelteKit

This section outlines best practices for using [Lucide icons](mdc:https:/lucide.dev/icons) in SvelteKit projects, specifically with the `@lucide/svelte` package.

---

### 🟦 General Usage

- **Import icons directly from `@lucide/svelte/icons/[icon-name]`.**
  ```typescript
  import GitBranchIcon from '@lucide/svelte/icons/git-branch';
  ```
- **Use PascalCase for icon component names** (e.g., `GitBranchIcon`, `Pencil`, `UserCircle2`).

---

### 🧩 In-Component Usage

- **Place icon components directly in your markup.**
- **Set size and color via `class` or `style` props.**
  ```svelte
  <GitBranchIcon class="w-6 h-6 text-gray-500" />
  ```
- **Icons are accessible SVGs by default.** Add `aria-label` or `title` for clarity if used as standalone buttons.
  ```svelte
  <button aria-label="Branch">
    <GitBranchIcon class="w-5 h-5" />
  </button>
  ```

---

### 🛠️ Best Practices

- **Import only the icons you use** to minimize bundle size.
- **Do not import the entire icon set.**
- **Use semantic HTML and accessible labels** when icons are interactive.
- **Customize icon size and color using Tailwind or CSS classes.**
- **Prefer inline icon usage over background images or external SVGs.**

---

### 🟨 TypeScript

- **Lucide Svelte icons are fully typed.** No additional types are needed for usage.

---

### 🏷️ Naming Conventions

- **Use PascalCase for icon component variables.**
- **Use kebab-case for icon import paths.**
  ```typescript
  import UserCircle2 from '@lucide/svelte/icons/user-circle-2';
  ```

---

### ♿ Accessibility

- **Add `aria-label` or `title` when the icon is the only content in a button or link.**
- **Icons used for decoration only should have `aria-hidden="true"`.**

---

### 📚 References

- [Lucide Svelte Documentation](mdc:https:/lucide.dev/guide/svelte)
- [Lucide Icon List](mdc:https:/lucide.dev/icons)
- [SvelteKit Documentation](mdc:https:/kit.svelte.dev/docs)


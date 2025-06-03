### Project Context
- This is a solo developer project using SvelteKit + Shadcn UI.
- The purpose is to connect users with local Makeup Artists (MUAs) across Indonesia.
- Features include:
  - MUA registration (name, bio, services, location, portfolio)
  - Search for MUAs (by city, keyword, service type)
  - Responsive layout with Tailwind (v4.x) and Shadcn
- The backend will be Supabase for auth, DB, and file storage.
- Users and MUAs share one app, separated by role-based routes.
- Always use Indonesian for all texts, labels, placeholders, instructions, and copywriting in the user interface (UI).
- Ensure that all content, including error messages, feature descriptions, and guidance, is written in clear and easily understandable Indonesian for local users.


---

### 🧩 MVP Feature Ideas

**For Users:**
- Search MUAs near their location.
- Filter by service (e.g. bridal, event, photoshoot).
- View portfolios, prices, ratings.
- Contact or book MUAs.

**For MUAs:**
- Create a profile and list services.
- Upload portfolio images.
- Add availability and pricing.

---

### 💡 Monetization Ideas

- Freemium model for MUAs: free listing, pay for premium features (e.g. top search, verified badge).
- Ads (Google AdSense or local business promotion).
- Booking fee/commission model.

---

### Component Usage Rule

- **Always utilize [Shadcn UI components](mdc:https:/next.shadcn-svelte.com/docs/components)** for all UI elements and interactions.
- When implementing new features or updating UI, reference the official Shadcn Svelte documentation to ensure best practices and consistency.
- Avoid using custom or third-party UI components unless a required component is not available in Shadcn UI. If you must use an alternative, document the reason and the chosen alternative.

---

### Svelte Version Rule

- **Always use Svelte version 5** for all Svelte components and project dependencies.
- When adding or updating dependencies, ensure compatibility with Svelte v5.
- Reference the [official Svelte v5 documentation](mdc:https:/svelte.dev/docs) for syntax, features, and best practices.

#### Svelte Data Loading Rule

- When loading data in a Svelte component, use the following pattern:
  - `let { data }: PageProps = $props();`
  - This ensures type safety and leverages Svelte 5's recommended data loading approach.

#### Svelte SSR Data Fetching Rule

- When using server-side rendering (SSR) to fetch data, always use:
  - `export const load: PageServerLoad`
  - This follows SvelteKit conventions for server data fetching and ensures consistency across the project.

---

### Tailwind CSS Version Rule

- **Always use Tailwind CSS version 4.x** for all styling and utility classes, as specified in package.json.
- When adding or updating dependencies or utility classes, ensure compatibility with Tailwind CSS v4.
- Reference the [official Tailwind CSS v4 documentation](https://tailwindcss.com/docs/installation) for syntax, features, and best practices.

---

### General Coding Principles

- **Adhere to established coding best practices**: Write clean, readable, and maintainable code. Use clear naming conventions, modularize logic, and document complex sections where necessary.
- **Prioritize accessibility and performance**: Ensure UI components are accessible (a11y) and optimize for fast load times and responsiveness.
- **Embrace DRY (Don't Repeat Yourself) and KISS (Keep It Simple, Stupid) principles**: Avoid code duplication and unnecessary complexity.
- **Write type-safe code**: Leverage TypeScript for type safety and early error detection.
- **Test and review**: Test features thoroughly and review code for potential improvements before merging or deploying.

// To query Supabase in your server-side code, first import the Supabase client:
import { supabase } from '$lib/server/database/db';

// Example: Fetch all MUAs from the "muas" table
const { data, error } = await supabase
  .from('muas')
  .select('*');

// You can chain query methods for filtering, ordering, etc. For example:
const { data: filtered, error: filteredError } = await supabase
  .from('muas')
  .select('*')
  .eq('city', 'Jakarta')
  .order('rating', { ascending: false });

// Always handle errors and null data appropriately in your code.

## AI Rule: Supabase in SvelteKit

This document outlines best practices for querying Supabase in **SvelteKit** projects using **TypeScript** and **Svelte 5**. Follow these conventions for maintainable, secure, and idiomatic data access.

---

### 🟦 General Usage

- **Import the Supabase client** from your server-side database module:
  ```typescript
  import { supabase } from '$lib/server/database/db';
  ```

---

### 🔄 Querying Data

- **Fetch all records** from a table (e.g., `"muas"`):
  ```typescript
  const { data, error } = await supabase
    .from('muas')
    .select('*');
  ```

- **Apply filters and ordering** using method chaining:
  ```typescript
  const { data: filtered, error: filteredError } = await supabase
    .from('muas')
    .select('*')
    .eq('city', 'Jakarta')
    .order('rating', { ascending: false });
  ```

---

### ⚠️ Error Handling

- **Always check for errors and null data** after queries:
  ```typescript
  if (error || !data) {
    // Handle error or empty result
  }
  ```

---

### 🟨 TypeScript

- Use TypeScript for all Supabase queries.
- Prefer interfaces for row types when possible.

---

### 🗝️ Key Conventions

1. Use server-side code for all Supabase queries.
2. Never expose service keys or credentials to the client.
3. Handle all errors and edge cases.
4. Use descriptive variable names for query results.

---
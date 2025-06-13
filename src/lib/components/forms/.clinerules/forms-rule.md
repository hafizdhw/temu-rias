/*
# Form & Form Validation Rule

This file describes the standard rules and best practices for creating forms and form validation in SvelteKit projects.

## General Guidelines

1. **Form Structure**
   - Use semantic HTML `<form>` elements.
   - Use accessible labels for all inputs.
   - Use method="POST" for forms that mutate data.
   - Use the `action` attribute to specify the endpoint or SvelteKit action handler.

2. **Validation**
   - Perform client-side validation for instant feedback (e.g., required fields, email format).
   - Always validate again on the server for security and data integrity.
   - Return specific error messages for each field as needed.

3. **Error Handling**
   - Use SvelteKit's `fail` utility to return validation errors from server actions.
   - Display error messages near the relevant input fields.
   - Use clear, user-friendly error messages.

4. **Form State**
   - Preserve user input on validation errors.
   - Use the `form` prop or store to pass error and state data from the server to the client.

5. **Security**
   - Never trust client-side validation alone.
   - Always hash and securely store sensitive data (e.g., passwords).

6. **Accessibility**
   - Use `aria-invalid`, `aria-describedby`, and other ARIA attributes as needed.
   - Ensure all form controls are keyboard accessible.

---

## Example: Login Form

Below is a minimal example of a login form and its server action handler, following the rules above.

*/

// Example server action: src/routes/login/+page.server.ts
import { fail } from '@sveltejs/kit';
import * as db from '$lib/server/db';
import type { Actions } from './$types';

export const actions = {
	login: async ({ cookies, request }) => {
		const data = await request.formData();
		const email = data.get('email');
		const password = data.get('password');

		if (!email) {
			return fail(400, { email, missing: true });
		}

		const user = await db.getUser(email);

		if (!user || user.password !== db.hash(password)) {
			return fail(400, { email, incorrect: true });
		}

		cookies.set('sessionid', await db.createSession(user), { path: '/' });

		return { success: true };
	},
	register: async (event) => {
		// TODO register the user
	}
} satisfies Actions;


// Example Svelte form: src/routes/login/+page.svelte
<form method="POST" action="?/login">
	{#if form?.missing}<p class="error">The email field is required</p>{/if}
	{#if form?.incorrect}<p class="error">Invalid credentials!</p>{/if}
	<label>
		Email
		<input name="email" type="email" value={form?.email ?? ''}>
	</label>
	<label>
		Password
		<input name="password" type="password">
	</label>
	<button>Log in</button>
	<button formaction="?/register">Register</button>
</form>
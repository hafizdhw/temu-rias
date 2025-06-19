<script lang="ts">
  import { CardContent, CardFooter } from '$lib/components/ui/card';
  import { Button } from '$lib/components/ui/button';
  import { Input } from '$lib/components/ui/input';
  import { Label } from '$lib/components/ui/label';
  import * as Alert from '$lib/components/ui/alert/index.js';

  // Props: form state and action endpoint
  export let form: {
    error?: string;
    success?: string;
    email?: string;
    [key: string]: any;
  } = {};
  export let action: string = '';

  // Local state for input binding only (no client validation)
  let email = form?.email ?? '';
  let password = '';
  let loading = false;
</script>

<form method="POST" {action} autocomplete="on" class="w-full">
  <CardContent class="mx-auto flex max-w-md flex-col gap-6 px-6 py-8 sm:px-10 sm:py-10">
    {#if form?.error}
      <Alert.Root class="mx-auto mb-6 max-w-md border border-red-200 bg-red-50 px-4 py-3 shadow-sm">
        <Alert.Title class="flex items-center gap-2 font-semibold text-red-700">
          <svg
            class="h-5 w-5 text-red-500"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2" fill="none" />
            <path
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              d="M12 8v4m0 4h.01"
            />
          </svg>
          Gagal
        </Alert.Title>
        <Alert.Description class="mt-1 text-sm text-red-600">
          {form.error}
        </Alert.Description>
      </Alert.Root>
    {/if}

    {#if form?.success}
      <Alert.Root
        class="mx-auto mb-6 max-w-md border border-green-200 bg-green-50 px-4 py-3 shadow-sm"
      >
        <Alert.Title class="flex items-center gap-2 font-semibold text-green-700">
          <svg
            class="h-5 w-5 text-green-500"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2" fill="none" />
            <path stroke="currentColor" stroke-width="2" stroke-linecap="round" d="M9 12l2 2 4-4" />
          </svg>
          Berhasil
        </Alert.Title>
        <Alert.Description class="mt-1 text-sm text-green-600">
          {form.success}
        </Alert.Description>
      </Alert.Root>
    {/if}

    <div class="flex flex-col gap-1">
      <Label for="email" class="mb-1 block text-base font-semibold text-gray-800">Email</Label>
      <Input
        id="email"
        name="email"
        type="email"
        placeholder="nama@email.com"
        bind:value={email}
        aria-invalid={!!form?.errors?.email}
        aria-describedby="email-error"
        required
        autocomplete="email"
        class="h-12 rounded-lg border border-gray-300 px-4 text-base transition focus:border-pink-500 focus:ring-2 focus:ring-pink-200"
      />
      {#if form?.errors?.email}
        <span id="email-error" class="mt-1 text-xs text-red-500">{form.errors.email}</span>
      {/if}
    </div>
    <div class="flex flex-col gap-1">
      <Label for="password" class="mb-1 block text-base font-semibold text-gray-800">Password</Label
      >
      <Input
        id="password"
        name="password"
        type="password"
        placeholder="Password"
        bind:value={password}
        aria-invalid={!!form?.errors?.password}
        aria-describedby="password-error"
        required
        autocomplete="current-password"
        class="h-12 rounded-lg border border-gray-300 px-4 text-base transition focus:border-pink-500 focus:ring-2 focus:ring-pink-200"
      />
      {#if form?.errors?.password}
        <span id="password-error" class="mt-1 text-xs text-red-500">{form.errors.password}</span>
      {/if}
    </div>
  </CardContent>
  <CardFooter class="mx-auto flex max-w-md flex-col gap-4 px-6 pb-8 sm:px-10 sm:pb-10">
    <Button
      type="submit"
      class="h-12 w-full rounded-lg bg-pink-700 text-base font-bold text-white shadow-md transition hover:bg-pink-800 focus:ring-2 focus:ring-pink-300 focus:outline-none"
      disabled={loading}
    >
      {#if loading}
        <svg class="mr-2 h-4 w-4 animate-spin" viewBox="0 0 24 24">
          <circle
            class="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="white"
            stroke-width="4"
            fill="none"
          />
          <path class="opacity-75" fill="white" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
        </svg>
        Masuk...
      {:else}
        Masuk
      {/if}
    </Button>
    <div class="mt-2 text-center text-sm text-gray-600">
      Belum punya akun?
      <div class="flex flex-col gap-1 items-center mt-2">
        <a href="/register" class="text-pink-700 hover:underline">Daftar sebagai Pengguna</a>
        <span class="text-xs text-gray-400">atau</span>
        <a href="/mua/register" class="text-pink-700 hover:underline">Daftar sebagai MUA</a>
      </div>
    </div>
    <!-- Hidden real submit for progressive enhancement and server POST -->
    <button id="real-submit" type="submit" class="hidden" tabindex="-1" aria-hidden="true"></button>
  </CardFooter>
</form>

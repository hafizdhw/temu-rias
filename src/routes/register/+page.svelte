<script lang="ts">
  import { CardContent, CardFooter } from '$lib/components/ui/card';
  import { Input } from '$lib/components/ui/input';
  import { Label } from '$lib/components/ui/label';
  import { Button } from '$lib/components/ui/button';
  import * as Alert from '$lib/components/ui/alert';
  import type { PageProps } from './$types';

  // SvelteKit 5 pattern: get props via $props()
  let { form }: PageProps = $props();

  let first_name = $state(form?.first_name ?? '');
  let last_name = $state(form?.last_name ?? '');
  let email = $state(form?.email ?? '');
  let phone = $state(form?.phone ?? '');
  let password = $state('');
  let loading = false;
</script>

<section
  class="flex min-h-[calc(100vh-120px)] items-center justify-center bg-gradient-to-b from-pink-50 to-white py-10"
>
  <form method="POST" autocomplete="on" class="w-full max-w-md shadow-lg">
    <!-- Title Card -->
    <div class="flex flex-col items-center justify-center gap-2 px-6 pt-8 sm:px-10 sm:pt-10">
      <h1 class="text-2xl font-bold text-pink-700">Buat Akun Baru</h1>
      <p class="text-sm text-gray-600">Silakan isi data di bawah untuk mendaftar.</p>
    </div>
    <CardContent class="mx-auto flex flex-col gap-6 px-6 py-8 sm:px-10 sm:py-10">
      {#if form?.error}
        <Alert.Root class="border border-red-200 bg-red-50 px-4 py-3 shadow-sm">
          <Alert.Title class="flex items-center gap-2 font-semibold text-red-700">Gagal</Alert.Title
          >
          <Alert.Description class="mt-1 text-sm text-red-600">{form.error}</Alert.Description>
        </Alert.Root>
      {/if}

      <div class="flex flex-col gap-1">
        <Label for="first_name">Nama Depan</Label>
        <Input
          id="first_name"
          name="first_name"
          type="text"
          placeholder="Nama Depan"
          bind:value={first_name}
          required
          class="h-12 rounded-lg border border-gray-300 px-4 text-base focus:border-pink-500 focus:ring-2 focus:ring-pink-200"
        />
        {#if form?.errors?.first_name}
          <span class="text-xs text-red-500">{form.errors.first_name}</span>
        {/if}
      </div>

      <div class="flex flex-col gap-1">
        <Label for="last_name">Nama Belakang</Label>
        <Input
          id="last_name"
          name="last_name"
          type="text"
          placeholder="Nama Belakang"
          bind:value={last_name}
          required
          class="h-12 rounded-lg border border-gray-300 px-4 text-base focus:border-pink-500 focus:ring-2 focus:ring-pink-200"
        />
        {#if form?.errors?.last_name}
          <span class="text-xs text-red-500">{form.errors.last_name}</span>
        {/if}
      </div>

      <div class="flex flex-col gap-1">
        <Label for="email">Email</Label>
        <Input
          id="email"
          name="email"
          type="email"
          placeholder="nama@email.com"
          bind:value={email}
          required
          class="h-12 rounded-lg border border-gray-300 px-4 text-base focus:border-pink-500 focus:ring-2 focus:ring-pink-200"
        />
        {#if form?.errors?.email}
          <span class="text-xs text-red-500">{form.errors.email}</span>
        {/if}
      </div>

      <div class="flex flex-col gap-1">
        <Label for="phone">Telepon</Label>
        <Input
          id="phone"
          name="phone"
          type="tel"
          placeholder="081234567890"
          bind:value={phone}
          required
          class="h-12 rounded-lg border border-gray-300 px-4 text-base focus:border-pink-500 focus:ring-2 focus:ring-pink-200"
        />
        {#if form?.errors?.phone}
          <span class="text-xs text-red-500">{form.errors.phone}</span>
        {/if}
      </div>

      <div class="flex flex-col gap-1">
        <Label for="password">Password</Label>
        <Input
          id="password"
          name="password"
          type="password"
          placeholder="Password"
          bind:value={password}
          required
          class="h-12 rounded-lg border border-gray-300 px-4 text-base focus:border-pink-500 focus:ring-2 focus:ring-pink-200"
        />
        {#if form?.errors?.password}
          <span class="text-xs text-red-500">{form.errors.password}</span>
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
          Mendaftar...
        {:else}
          Daftar
        {/if}
      </Button>
      <div class="mt-2 text-center text-sm text-gray-600">
        Sudah punya akun?
        <a href="/login" class="text-pink-700 hover:underline">Masuk</a>
      </div>
    </CardFooter>
  </form>
</section>

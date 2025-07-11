<script lang="ts">
  import { Button } from '$lib/components/ui/button';
  import { CardContent, CardFooter } from '$lib/components/ui/card';
  import { Checkbox } from '$lib/components/ui/checkbox';
  import { Input } from '$lib/components/ui/input';
  import * as Alert from '$lib/components/ui/alert/index.js';
  // Form state and action as props
  export let form: {
    errors?: Record<string, string>;
    name?: string;
    email?: string;
    [key: string]: any;
  } = {};
  export let action: string = '';

  // Local state for input binding only (no client validation)
  let name = form?.name ?? '';
  let ownerName = form?.ownerName ?? '';
  let email = form?.email ?? '';
  let password = '';
  let confirmPassword = '';
  let agree = false;
</script>

<form method="POST" {action} autocomplete="off" class="w-full">
  <CardContent class="mx-auto flex max-w-2xl flex-col gap-6 px-6 py-8 sm:px-10 sm:py-10">
    <!-- Success or Error box at the top -->
    {#if form?.error}
      <Alert.Root
        class="mx-auto mb-6 max-w-2xl border border-red-200 bg-red-50 px-4 py-3 shadow-sm"
      >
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
        class="mx-auto mb-6 max-w-2xl border border-green-200 bg-green-50 px-4 py-3 shadow-sm"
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
      <label for="ownerName" class="mb-1 block text-base font-semibold text-gray-800"
        >Nama Pemilik MUA</label
      >
      <Input
        id="ownerName"
        name="ownerName"
        placeholder="Masukkan nama lengkap Anda (pemilik MUA)"
        bind:value={ownerName}
        aria-invalid={!!form?.errors?.ownerName}
        aria-describedby="ownerName-error"
        required
        autocomplete="name"
        class="h-12 rounded-lg border border-gray-300 px-4 text-base transition focus:border-pink-500 focus:ring-2 focus:ring-pink-200"
      />
      {#if form?.errors?.ownerName}
        <span id="ownerName-error" class="mt-1 text-xs text-red-500">{form.errors.ownerName}</span>
      {/if}
    </div>
    <div class="flex flex-col gap-1">
      <label for="name" class="mb-1 block text-base font-semibold text-gray-800">Nama MUA</label>
      <Input
        id="name"
        name="name"
        placeholder="Masukkan nama MUA Anda"
        bind:value={name}
        aria-invalid={!!form?.errors?.name}
        aria-describedby="name-error"
        required
        autocomplete="name"
        class="h-12 rounded-lg border border-gray-300 px-4 text-base transition focus:border-pink-500 focus:ring-2 focus:ring-pink-200"
      />
      {#if form?.errors?.name}
        <span id="name-error" class="mt-1 text-xs text-red-500">{form.errors.name}</span>
      {/if}
    </div>
    <div class="flex flex-col gap-1">
      <label for="email" class="mb-1 block text-base font-semibold text-gray-800">Email</label>
      <Input
        id="email"
        name="email"
        type="email"
        placeholder="Masukkan email aktif"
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
      <label for="password" class="mb-1 block text-base font-semibold text-gray-800">Password</label
      >
      <Input
        id="password"
        name="password"
        type="password"
        placeholder="Minimal 8 karakter"
        bind:value={password}
        aria-invalid={!!form?.errors?.password}
        aria-describedby="password-error"
        required
        autocomplete="new-password"
        class="h-12 rounded-lg border border-gray-300 px-4 text-base transition focus:border-pink-500 focus:ring-2 focus:ring-pink-200"
      />
      {#if form?.errors?.password}
        <span id="password-error" class="mt-1 text-xs text-red-500">{form.errors.password}</span>
      {/if}
    </div>
    <div class="flex flex-col gap-1">
      <label for="confirmPassword" class="mb-1 block text-base font-semibold text-gray-800"
        >Konfirmasi Password</label
      >
      <Input
        id="confirmPassword"
        name="confirmPassword"
        type="password"
        placeholder="Ulangi password"
        bind:value={confirmPassword}
        aria-invalid={!!form?.errors?.confirmPassword}
        aria-describedby="confirmPassword-error"
        required
        autocomplete="new-password"
        class="h-12 rounded-lg border border-gray-300 px-4 text-base transition focus:border-pink-500 focus:ring-2 focus:ring-pink-200"
      />
      {#if form?.errors?.confirmPassword}
        <span id="confirmPassword-error" class="mt-1 text-xs text-red-500"
          >{form.errors.confirmPassword}</span
        >
      {/if}
    </div>
    <div class="mt-2 flex items-start gap-3">
      <Checkbox
        id="agree"
        name="agree"
        bind:checked={agree}
        aria-describedby="agree-error"
        required
        class="mt-1"
      />
      <label for="agree" class="text-sm leading-snug text-gray-700 select-none">
        Saya setuju dengan <a
          href="/syarat-ketentuan"
          class="font-semibold text-pink-600 underline hover:text-pink-700"
          target="_blank"
          rel="noopener">syarat & ketentuan TemuRias</a
        >
      </label>
    </div>
    {#if form?.errors?.agree}
      <span id="agree-error" class="mt-1 text-xs text-red-500">{form.errors.agree}</span>
    {/if}
  </CardContent>
  <CardFooter class="mx-auto flex max-w-2xl flex-col gap-4 px-6 pb-8 sm:px-10 sm:pb-10">
    <Button
      type="submit"
      class="h-12 w-full rounded-lg bg-pink-600 text-base font-bold text-white shadow-md transition hover:bg-pink-700 focus:ring-2 focus:ring-pink-300 focus:outline-none"
    >
      Lanjutkan
    </Button>
    <!-- Hidden real submit for progressive enhancement and server POST -->
    <button id="real-submit" type="submit" class="hidden" tabindex="-1" aria-hidden="true"></button>
  </CardFooter>
</form>

<script lang="ts">
  import { Button } from '$lib/components/ui/button';
  import {
    DropdownMenu,
    DropdownMenuTrigger,
    DropdownMenuContent,
    DropdownMenuItem
  } from '$lib/components/ui/dropdown-menu';
  import Logout from '$lib/components/forms/logout/logout.svelte';
  import type { UserRole } from '$lib/models/users';

  let { isLoggedIn, role }: { isLoggedIn: boolean; role: UserRole } = $props();
  let isMenuOpen = false;

  function handleLogout() {
    // Redirect to /logout route to handle logout
    window.location.href = '/logout';
  }
</script>

<header class="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-4 sm:py-6">
  <a
    href="/"
    class="flex items-center gap-2 rounded-lg transition hover:opacity-80 focus:ring-2 focus:ring-pink-300 focus:outline-none"
  >
    <img src="/logo.svg" alt="Logo TemuRias" class="hidden h-8 w-8 sm:block" />
    <span class="text-2xl font-extrabold tracking-tight text-pink-600">TemuRias</span>
  </a>

  <!-- Desktop Navigation -->
  <nav class="hidden items-center gap-2 sm:flex md:gap-4">
    {#if isLoggedIn}
      {#if role === 'mua' || role === 'admin'}
        <a
          href="/mua/my-profile"
          class="rounded-lg px-3 py-2 font-medium text-pink-600 transition hover:bg-pink-50 hover:text-pink-700 focus:ring-2 focus:ring-pink-300 focus:outline-none"
        >
          Profil Saya
        </a>
      {/if}
      <Logout />
    {:else}
      <a
        href="/mua/register"
        class="rounded-lg px-3 py-2 font-medium text-gray-700 transition hover:bg-pink-50 hover:text-pink-600 focus:ring-2 focus:ring-pink-300 focus:outline-none"
        >Daftar MUA</a
      >
      <Button
        href="/login"
        variant="outline"
        class="ml-2 border-pink-600 text-pink-600 hover:border-pink-700 hover:bg-pink-50 focus:ring-2 focus:ring-pink-300"
      >
        Masuk
      </Button>
    {/if}
  </nav>
  <!-- Mobile Navigation -->
  <div class="flex items-center sm:hidden">
    <DropdownMenu bind:open={isMenuOpen}>
      <DropdownMenuTrigger
        as="button"
        class="inline-flex items-center justify-center rounded-lg p-2 text-gray-700 hover:bg-pink-50 focus:ring-2 focus:ring-pink-300 focus:outline-none"
        aria-label="Buka menu navigasi"
      >
        <svg
          class="h-6 w-6"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        class="mt-2 w-44 rounded-xl bg-white shadow-lg ring-1 ring-gray-200"
      >
        <DropdownMenuItem
          as="a"
          href="/search"
          class="font-medium text-gray-700 hover:text-pink-600">Cari MUA</DropdownMenuItem
        >
        <DropdownMenuItem
          as="a"
          href="#register"
          class="font-medium text-gray-700 hover:text-pink-600">Daftar MUA</DropdownMenuItem
        >
        {#if isLoggedIn}
          <DropdownMenuItem
            as="button"
            class="font-medium text-pink-600 hover:text-pink-700"
            onclick={handleLogout}>Logout</DropdownMenuItem
          >
        {:else}
          <DropdownMenuItem
            as="a"
            href="/login"
            class="font-medium text-pink-600 hover:text-pink-700">Masuk</DropdownMenuItem
          >
        {/if}
      </DropdownMenuContent>
    </DropdownMenu>
  </div>
</header>

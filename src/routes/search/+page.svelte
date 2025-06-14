<script lang="ts">
  import type { PageProps } from './$types';
  import MuaCard from '$lib/components/common/mua-card.svelte';
  import Search from '$lib/components/forms/search/search.svelte';

  let { data }: PageProps = $props();
  let keyword = data.keyword ?? '';
  let city: string | null = data.city ?? '';
  let service: string | null = data.service ?? '';
</script>

<section class="min-h-[calc(100vh-150px)] bg-gradient-to-b from-pink-50 to-white py-10">
  <div class="mx-auto max-w-7xl px-4">
    <h1 class="mb-2 text-center text-3xl font-bold text-pink-700">Cari Makeup Artist</h1>
    <p class="mb-8 text-center text-gray-600">
      Temukan MUA terbaik di kotamu berdasarkan nama, kota, atau layanan.
    </p>
    <Search {keyword} {city} {service} />

    {#if data.searched}
      {#if data.error}
        <div class="py-10 text-center text-red-500" role="alert">
          {data.error}
        </div>
      {:else if data.results && data.results.length > 0}
        <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {#each data.results as mua}
            <MuaCard {mua} />
          {/each}
        </div>
      {:else}
        <div class="py-10 text-center text-gray-500">
          Tidak ada MUA yang ditemukan. Coba kata kunci atau filter lain.
        </div>
      {/if}
    {/if}
  </div>
</section>

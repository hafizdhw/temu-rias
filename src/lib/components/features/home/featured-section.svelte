<script lang="ts">
  // Import the type for MUAs from the schema for type safety
  import type { Database } from '$lib/server/database/schema';

  // Props: featuredMUAs (array of MUA objects)
  // Use the type from schema, and add 'avatar' as a UI-only field (not in DB)
  export let featuredMUAs: Database['public']['Tables']['muas']['Row'][] = [];

  import MuaCard from '$lib/components/common/mua-card.svelte';
</script>

<section class="bg-white py-20" id="featured">
  <div class="mx-auto max-w-7xl px-4">
    <h2 class="mb-12 text-center text-3xl font-extrabold tracking-tight text-gray-900">
      Featured MUAs
    </h2>
    <div class="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-4">
      {#each featuredMUAs as mua}
        <MuaCard {mua} />
      {/each}
    </div>
  </div>
</section>

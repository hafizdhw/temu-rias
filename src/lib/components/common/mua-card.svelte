<script lang="ts">
  import * as Card from '$lib/components/ui/card/index.js';
  import { Button } from '$lib/components/ui/button';
  import type { Database } from '$lib/server/database/schema';

  type MuaType = Database['public']['Tables']['muas']['Row'];

  export let mua: MuaType;
  export let profileHref: string = `/mua/${mua.id}`;

  // Helper to format price in IDR
  function formatPrice(price: number) {
    return 'Rp' + price.toLocaleString('id-ID');
  }
</script>

<Card.Root>
  <Card.Header class="flex flex-row items-center gap-4">
    <img
      src={mua.portfolio && mua.portfolio[0] ? mua.portfolio[0] : '/placeholder-avatar.png'}
      alt={`Foto ${mua.name}`}
      class="h-16 w-16 rounded-full border-2 border-pink-200 object-cover"
      loading="lazy"
      width="64"
      height="64"
    />
    <div>
      <div class="text-lg font-bold text-pink-700">{mua.name}</div>
      <div class="text-sm text-gray-500">{mua.city}</div>
      <div class="mt-1 flex items-center gap-1 text-xs text-yellow-500" aria-label="Rating">
        <svg class="inline h-4 w-4" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
          <path
            d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.967a1 1 0 00.95.69h4.175c.969 0 1.371 1.24.588 1.81l-3.38 2.455a1 1 0 00-.364 1.118l1.287 3.966c.3.922-.755 1.688-1.54 1.118l-3.38-2.454a1 1 0 00-1.175 0l-3.38 2.454c-.784.57-1.838-.196-1.54-1.118l1.287-3.966a1 1 0 00-.364-1.118L2.05 9.394c-.783-.57-.38-1.81.588-1.81h4.175a1 1 0 00.95-.69l1.286-3.967z"
          />
        </svg>
        <span>{mua.overall_rating}</span>
        <span class="text-gray-400">({mua.total_reviews})</span>
      </div>
      {#if mua.price}
        <div class="mt-1 text-xs font-semibold text-green-700">
          Mulai dari {formatPrice(mua.price)}
        </div>
      {/if}
    </div>
  </Card.Header>
  <Card.Content>
    <div class="mb-2 text-sm text-gray-700">{mua.bio}</div>
    <div class="mt-2 flex flex-wrap gap-2" aria-label="Layanan">
      {#each mua.services as s}
        <span class="rounded bg-pink-100 px-2 py-0.5 text-xs text-pink-700">{s}</span>
      {/each}
    </div>
  </Card.Content>
  <Card.Footer>
    <Button
      href={profileHref}
      class="w-full bg-pink-600 text-white hover:bg-pink-700"
      variant="default"
      aria-label={`Lihat profil ${mua.name}`}
    >
      Lihat Profil
    </Button>
  </Card.Footer>
</Card.Root>

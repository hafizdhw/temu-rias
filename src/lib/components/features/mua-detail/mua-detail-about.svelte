<script lang="ts">
  import * as Card from '$lib/components/ui/card/index.js';
  export let mua: any;
</script>

<Card.Root>
  <Card.Header>
    <Card.Title class="text-lg font-semibold text-pink-700">Tentang Saya</Card.Title>
  </Card.Header>
  <Card.Content>
    <div class="text-gray-700">{mua.bio}</div>
    {#if mua.main_services && mua.main_services.length > 0}
      <div class="mt-3 flex flex-wrap gap-2">
        {#each mua.main_services as s}
          <span class="rounded bg-pink-50 px-2 py-0.5 text-xs text-pink-700">{s}</span>
        {/each}
      </div>
    {/if}
  </Card.Content>
</Card.Root>

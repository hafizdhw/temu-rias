<script lang="ts">
  import * as Card from '$lib/components/ui/card/index.js';
  export let mua: any;
</script>

<Card.Root>
  <Card.Header>
    <Card.Title class="text-lg font-semibold text-pink-700">Portofolio</Card.Title>
  </Card.Header>
  <Card.Content>
    {#if mua.portfolio && mua.portfolio.length > 0}
      <div class="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-5">
        {#each mua.portfolio as img, i (img)}
          <img
            src={img}
            alt={`Portofolio ${i + 1} ${mua.name}`}
            class="aspect-square w-full rounded-lg border border-pink-100 object-cover"
            loading="lazy"
          />
        {/each}
      </div>
    {:else}
      <div class="text-sm text-gray-400">Belum ada portofolio.</div>
    {/if}
  </Card.Content>
</Card.Root>

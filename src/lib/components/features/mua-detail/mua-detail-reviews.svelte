<script lang="ts">
  import * as Card from '$lib/components/ui/card/index.js';
  import { Button } from '$lib/components/ui/button';
  import { toast } from 'svelte-sonner';
  export let mua: any;
</script>

<Card.Root>
  <Card.Header>
    <Card.Title class="text-lg font-semibold text-pink-700">Ulasan Klien</Card.Title>
  </Card.Header>
  <Card.Content>
    {#if mua.reviewList && mua.reviewList.length > 0}
      <div class="space-y-3">
        {#each mua.reviewList.slice(0, 3) as review}
          <div class="rounded bg-pink-50 p-3">
            <div class="mb-1 flex items-center gap-2">
              <span class="font-bold text-pink-700">{review.user}</span>
              <span class="flex items-center gap-0.5 text-xs text-yellow-500">
                <svg
                  class="inline h-3 w-3"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                  aria-hidden="true"
                >
                  <path
                    d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.967a1 1 0 00.95.69h4.175c.969 0 1.371 1.24.588 1.81l-3.38 2.455a1 1 0 00-.364 1.118l1.287 3.966c.3.922-.755 1.688-1.54 1.118l-3.38-2.454a1 1 0 00-1.175 0l-3.38 2.454c-.784.57-1.838-.196-1.54-1.118l1.287-3.966a1 1 0 00-.364-1.118L2.05 9.394c-.783-.57-.38-1.81.588-1.81h4.175a1 1 0 00.95-.69l1.286-3.967z"
                  />
                </svg>
                {review.rating}
              </span>
            </div>
            <div class="text-sm text-gray-700">{review.comment}</div>
          </div>
        {/each}
        {#if mua.reviewList.length > 3}
          <div class="pt-2">
            <Button
              class="w-full"
              variant="outline"
              onclick={() => toast.info('Fitur lihat semua ulasan coming soon!')}
            >
              Lihat Semua Ulasan
            </Button>
          </div>
        {/if}
      </div>
    {:else}
      <div class="text-sm text-gray-400">Belum ada ulasan.</div>
    {/if}
  </Card.Content>
</Card.Root>

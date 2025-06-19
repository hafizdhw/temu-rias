<script lang="ts">
  import * as Card from '$lib/components/ui/card/index.js';
  import { Button } from '$lib/components/ui/button';
  import { Label } from '$lib/components/ui/label';
  import { toast } from 'svelte-sonner';
  import type { Database } from '$lib/server/database/schema';
  import type { ActionData } from '../../../../routes/mua/[id]/$types';

  const {
    mua,
    canAddReview = false,
    reviewForm
  }: {
    mua: Database['public']['Tables']['muas']['Row'] & {
      reviewList: Database['public']['Tables']['mua_reviews']['Row'][];
    };
    canAddReview?: boolean;
    reviewForm?: ActionData;
  } = $props();
</script>

<Card.Root>
  <Card.Header>
    <Card.Title class="text-lg font-semibold text-pink-700">Ulasan Klien</Card.Title>
  </Card.Header>
  <Card.Content>
    {#if mua.reviewList.length > 0}
      <div class="space-y-3">
        {#each mua.reviewList.slice(0, 3) as review (review.id)}
          <div class="rounded bg-pink-50 p-3">
            <div class="mb-1 flex items-center gap-2">
              <span class="font-bold text-pink-700">{review.user_name}</span>
              <span class="flex items-center gap-0.5 text-xs text-yellow-500">
                ★ {review.rating}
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

{#if canAddReview}
  <form method="POST" action="?/review" autocomplete="off" class="mt-6 space-y-4">
    <input type="hidden" name="mua_id" value={mua.id} />

    {#if reviewForm?.error}
      <div class="rounded bg-red-100 px-3 py-2 text-sm text-red-700 mb-2">
        {reviewForm.error}
      </div>
    {/if}

    <div class="flex flex-col gap-1">
      <Label for="rating">Rating</Label>
      <select
        id="rating"
        name="rating"
        required
        class="h-10 w-full rounded-lg border border-gray-300 px-3 focus:border-pink-500 focus:ring-2 focus:ring-pink-200"
      >
        <option value="" disabled selected>Pilih rating</option>
        {#each [1, 2, 3, 4, 5] as r}
          <option value={r}>{r} ★</option>
        {/each}
      </select>
      {#if reviewForm?.errors?.rating}
        <div class="text-xs text-red-600 mt-1">{reviewForm.errors.rating}</div>
      {/if}
    </div>
    <div class="flex flex-col gap-1">
      <Label for="comment">Komentar</Label>
      <textarea
        id="comment"
        name="comment"
        rows="3"
        required
        class="w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-pink-500 focus:ring-2 focus:ring-pink-200"
        placeholder="Tulis ulasan Anda..."
      ></textarea>
      {#if reviewForm?.errors?.comment}
        <div class="text-xs text-red-600 mt-1">{reviewForm.errors.comment}</div>
      {/if}
    </div>
    <Button type="submit" variant="default" class="bg-pink-600 text-white hover:bg-pink-700">
      Kirim Ulasan
    </Button>
  </form>
{/if}

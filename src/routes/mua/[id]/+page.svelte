<script lang="ts">
  import { Card, CardHeader, CardContent, CardFooter } from '$lib/components/ui/card';
  import { Button } from '$lib/components/ui/button';
  import { Skeleton } from '$lib/components/ui/skeleton';
  import { toast } from 'svelte-sonner';
  import type { PageProps } from './$types';

  // Svelte Data Loading Rule: use $props() and PageProps
  let { data }: PageProps = $props();

  // MUA data and error from server load
  const mua = data.mua;
  const error = data.error;

  function formatPrice(price: number) {
    return 'Rp' + price.toLocaleString('id-ID');
  }

  function handleBook() {
    toast.success('Fitur booking coming soon!');
  }
</script>

<section class="min-h-[calc(100vh-150px)] bg-gradient-to-b from-pink-50 to-white py-10">
  <div class="mx-auto max-w-2xl px-4">
    {#if !mua && !error}
      <Card>
        <CardHeader class="flex flex-row items-center gap-4">
          <Skeleton class="h-20 w-20 rounded-full" />
          <div class="flex-1">
            <Skeleton class="mb-2 h-6 w-32" />
            <Skeleton class="h-4 w-20" />
          </div>
        </CardHeader>
        <CardContent>
          <Skeleton class="mb-2 h-4 w-full" />
          <Skeleton class="h-4 w-2/3" />
          <div class="mt-4 flex gap-2">
            <Skeleton class="h-6 w-16 rounded" />
            <Skeleton class="h-6 w-16 rounded" />
          </div>
        </CardContent>
      </Card>
    {:else if mua}
      <Card>
        <CardHeader class="flex flex-col items-center gap-4 sm:flex-row sm:items-start">
          <img
            src={mua.portfolio && mua.portfolio[0] ? mua.portfolio[0] : '/placeholder-avatar.png'}
            alt={`Foto ${mua.name}`}
            class="h-20 w-20 rounded-full border-2 border-pink-200 object-cover"
            loading="lazy"
          />
          <div class="flex-1">
            <div class="text-2xl font-bold text-pink-700">{mua.name}</div>
            <div class="text-sm text-gray-500">{mua.city}</div>
            <div class="mt-1 flex items-center gap-1 text-xs text-yellow-500">
              <svg
                class="inline h-4 w-4"
                fill="currentColor"
                viewBox="0 0 20 20"
                aria-hidden="true"
              >
                <path
                  d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.967a1 1 0 00.95.69h4.175c.969 0 1.371 1.24.588 1.81l-3.38 2.455a1 1 0 00-.364 1.118l1.287 3.966c.3.922-.755 1.688-1.54 1.118l-3.38-2.454a1 1 0 00-1.175 0l-3.38 2.454c-.784.57-1.838-.196-1.54-1.118l1.287-3.966a1 1 0 00-.364-1.118L2.05 9.394c-.783-.57-.38-1.81.588-1.81h4.175a1 1 0 00.95-.69l1.286-3.967z"
                />
              </svg>
              <span>{mua.rating}</span>
              <span class="text-gray-400">({mua.reviews} ulasan)</span>
            </div>
            <div class="mt-1 text-xs font-semibold text-green-700">
              {#if mua.price}
                Mulai dari {formatPrice(mua.price)}
              {/if}
            </div>
            <div class="mt-2 flex flex-wrap gap-2">
              {#each mua.services as s}
                <span class="rounded bg-pink-100 px-2 py-0.5 text-xs text-pink-700">{s}</span>
              {/each}
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div class="mb-4 text-gray-700">{mua.bio}</div>
          {#if mua.portfolio && mua.portfolio.length > 1}
            <div class="mb-4 flex gap-3">
              {#each mua.portfolio as img, i (img)}
                {#if i > 0}
                  <img
                    src={img}
                    alt={`Portfolio ${i + 1} ${mua.name}`}
                    class="h-16 w-16 rounded-lg border border-pink-100 object-cover"
                    loading="lazy"
                  />
                {/if}
              {/each}
            </div>
          {/if}
          <div class="mb-2 font-semibold text-gray-800">Ulasan Pelanggan</div>
          {#if mua.reviewList && mua.reviewList.length > 0}
            <div class="space-y-3">
              {#each mua.reviewList as review}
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
            </div>
          {:else}
            <div class="text-sm text-gray-400">Belum ada ulasan.</div>
          {/if}
        </CardContent>
        <CardFooter>
          <Button
            class="w-full bg-pink-600 text-white hover:bg-pink-700"
            variant="default"
            on:click={handleBook}
          >
            Booking Sekarang
          </Button>
        </CardFooter>
      </Card>
    {:else}
      <div class="py-10 text-center text-gray-500">{error ?? 'MUA tidak ditemukan.'}</div>
    {/if}
  </div>
</section>

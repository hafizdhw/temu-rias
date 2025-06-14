<script lang="ts">
  import MuaDetailProfileHeader from '$lib/components/features/mua-detail/mua-detail-profile-header.svelte';
  import MuaDetailAbout from '$lib/components/features/mua-detail/mua-detail-about.svelte';
  import MuaDetailPortfolio from '$lib/components/features/mua-detail/mua-detail-portfolio.svelte';
  import MuaDetailServicesTable from '$lib/components/features/mua-detail/mua-detail-services-table.svelte';
  import MuaDetailReviews from '$lib/components/features/mua-detail/mua-detail-reviews.svelte';
  import { Button } from '$lib/components/ui/button';
  import { toast } from 'svelte-sonner';
  import type { PageProps } from './$types';

  let { data }: PageProps = $props();

  const { mua } = data;
  const error = data.error;
  const session = data.session;
</script>

<section class="min-h-[calc(100vh-150px)] bg-gradient-to-b from-pink-50 to-white py-6 sm:py-10">
  <div class="mx-auto w-full max-w-7xl px-2 sm:px-4">
    {#if !mua && !error}
      <!-- Loading Skeleton -->
      <div class="py-10 text-center text-gray-500">Memuat data MUA...</div>
    {:else if mua}
      <div class="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div class="flex flex-col gap-6 lg:col-span-2">
          <div class="relative rounded border bg-white p-4 shadow-sm">
            <MuaDetailProfileHeader {mua} />
          </div>

          <div class="relative rounded border bg-white p-4 shadow-sm">
            <MuaDetailAbout {mua} />
          </div>

          <div class="relative rounded border bg-white p-4 shadow-sm">
            <MuaDetailPortfolio {mua} />
          </div>
        </div>

        <div class="flex flex-col gap-6">
          <div class="relative rounded border bg-white p-4 shadow-sm">
            <MuaDetailServicesTable {mua} />
          </div>

          <MuaDetailReviews {mua} />

          <div class="rounded bg-pink-50 p-4 text-center">
            <div class="mb-2 font-semibold text-pink-700">
              Tertarik dengan layanan ini? Hubungi MUA sekarang!
            </div>
            <div class="flex flex-col gap-2">
              <Button
                class="w-full bg-green-600 text-white hover:bg-green-700"
                variant="default"
                onclick={() => window.open(`https://wa.me/${mua.whatsapp ?? ''}`, '_blank')}
              >
                Chat via WhatsApp
              </Button>
              <Button
                class="w-full bg-pink-600 text-white hover:bg-pink-700"
                variant="default"
                onclick={() => toast.success('Fitur booking coming soon!')}
              >
                Booking Sekarang
              </Button>
            </div>
          </div>

          <div class="rounded bg-pink-50 p-4">
            <div class="mb-2">
              <span class="font-semibold text-gray-700">Lokasi:</span>
              {#if mua.location_url}
                <a
                  href={mua.location_url}
                  target="_blank"
                  rel="noopener"
                  class="ml-1 text-pink-700 underline hover:text-pink-900">Lihat di Google Maps</a
                >
              {:else if mua.city}
                <span class="ml-1 text-gray-600">{mua.city}</span>
              {:else}
                <span class="ml-1 text-gray-400">Tidak tersedia</span>
              {/if}
            </div>
            <div class="mb-2">
              <span class="font-semibold text-gray-700">Media Sosial:</span>
              <div class="mt-1 flex flex-wrap gap-2">
                {#if mua.instagram}
                  <a
                    href={mua.instagram}
                    target="_blank"
                    rel="noopener"
                    class="text-pink-700 hover:underline">Instagram</a
                  >
                {/if}
                {#if mua.tiktok}
                  <a
                    href={mua.tiktok}
                    target="_blank"
                    rel="noopener"
                    class="text-pink-700 hover:underline">TikTok</a
                  >
                {/if}
                {#if mua.other_socials && Array.isArray(mua.other_socials)}
                  {#each mua.other_socials as soc, i (i)}
                    {#if soc && typeof soc === 'object' && 'url' in soc && 'label' in soc}
                      <a
                        href={String(soc.url)}
                        target="_blank"
                        rel="noopener"
                        class="text-pink-700 hover:underline">{String(soc.label)}</a
                      >
                    {/if}
                  {/each}
                {/if}
                {#if !mua.instagram && !mua.tiktok && (!mua.other_socials || (Array.isArray(mua.other_socials) && mua.other_socials.length === 0))}
                  <span class="text-gray-400">Tidak tersedia</span>
                {/if}
              </div>
            </div>
            {#if mua.availability}
              <div>
                <span class="font-semibold text-gray-700">Ketersediaan:</span>
                <span class="ml-1 text-gray-600">{mua.availability}</span>
              </div>
            {/if}
          </div>
        </div>
      </div>
    {:else}
      <div class="py-10 text-center text-gray-500">{error ?? 'MUA tidak ditemukan.'}</div>
    {/if}
  </div>
</section>

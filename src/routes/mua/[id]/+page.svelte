<script lang="ts">
  import * as Card from '$lib/components/ui/card/index.js';
  import { Button } from '$lib/components/ui/button';
  import { Skeleton } from '$lib/components/ui/skeleton';
  import { toast } from 'svelte-sonner';
  import type { PageProps } from './$types';

  let { data }: PageProps = $props();

  const { mua } = data;
  const error = data.error;

  function formatPrice(price: number) {
    return 'Rp' + price.toLocaleString('id-ID');
  }

  function handleBook() {
    toast.success('Fitur booking coming soon!');
  }
</script>

<section class="min-h-[calc(100vh-150px)] bg-gradient-to-b from-pink-50 to-white py-6 sm:py-10">
  <div class="mx-auto w-full max-w-7xl px-2 sm:px-4">
    {#if !mua && !error}
      <!-- Loading Skeleton -->
      <div class="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <Card.Root>
          <Card.Header class="flex flex-row items-center gap-4">
            <Skeleton class="h-20 w-20 rounded-full" />
            <div class="flex-1">
              <Skeleton class="mb-2 h-6 w-32" />
              <Skeleton class="h-4 w-20" />
            </div>
          </Card.Header>
          <Card.Content>
            <Skeleton class="mb-2 h-4 w-full" />
            <Skeleton class="h-4 w-2/3" />
            <div class="mt-4 flex gap-2">
              <Skeleton class="h-6 w-16 rounded" />
              <Skeleton class="h-6 w-16 rounded" />
            </div>
          </Card.Content>
        </Card.Root>
        <Card.Root>
          <Card.Header>
            <Skeleton class="mb-2 h-6 w-32" />
          </Card.Header>
          <Card.Content>
            <Skeleton class="mb-2 h-4 w-full" />
            <Skeleton class="h-4 w-2/3" />
          </Card.Content>
        </Card.Root>
      </div>
    {:else if mua}
      <div class="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <!-- Kiri: Profil, Bio, Portofolio -->
        <div class="flex flex-col gap-6 lg:col-span-2">
          <!-- 1. Header Profil MUA -->
          <Card.Root>
            <Card.Header class="flex flex-col items-center gap-4 sm:flex-row sm:items-start">
              <img
                src={mua.avatar ??
                  (mua.portfolio && mua.portfolio[0]
                    ? mua.portfolio[0]
                    : '/placeholder-avatar.png')}
                alt={`Foto ${mua.name}`}
                class="h-20 w-20 rounded-full border-2 border-pink-200 object-cover"
                loading="lazy"
              />
              <div class="w-full flex-1">
                <div class="flex items-center gap-2">
                  <div class="text-2xl font-bold text-pink-700">{mua.name}</div>
                  {#if mua.verified}
                    <span
                      class="ml-1 rounded bg-green-100 px-2 py-0.5 text-xs font-semibold text-green-700"
                      >Terverifikasi</span
                    >
                  {/if}
                </div>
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
                  <span>{mua.overall_rating}</span>
                  <span class="text-gray-400">({mua.total_reviews} ulasan)</span>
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
            </Card.Header>
          </Card.Root>

          <!-- 2. Deskripsi & Bio -->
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

          <!-- 3. Portofolio -->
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
        </div>

        <!-- Kanan: Layanan, Harga, Ulasan, CTA, Info Tambahan -->
        <div class="flex flex-col gap-6">
          <!-- 4. Daftar Layanan & Harga -->
          <Card.Root>
            <Card.Header>
              <Card.Title class="text-lg font-semibold text-pink-700">Layanan & Harga</Card.Title>
            </Card.Header>
            <Card.Content>
              {#if mua.services_list && mua.services_list.length > 0}
                <div class="overflow-x-auto">
                  <table class="w-full border-separate border-spacing-0 rounded-lg text-[15px]">
                    <thead>
                      <tr class="text-left text-gray-500">
                        <th class="py-2 pr-2 font-semibold">Layanan</th>
                        <th class="py-2 pr-2 font-semibold">Deskripsi</th>
                        <th class="py-2 pr-2 font-semibold">Harga</th>
                        <th class="py-2 font-semibold">Promo</th>
                      </tr>
                    </thead>
                    <tbody>
                      {#each mua.services_list as svc, i}
                        <tr class="group border-b transition last:border-0 hover:bg-pink-50">
                          <td class="py-2 pr-2 align-top font-bold whitespace-nowrap text-gray-800">
                            {svc.name}
                          </td>
                          <td class="py-2 pr-2 align-top text-gray-700">
                            <span class="block whitespace-pre-line">{svc.desc}</span>
                          </td>
                          <td
                            class="py-2 pr-2 align-top font-semibold whitespace-nowrap text-pink-700"
                          >
                            {formatPrice(svc.price)}
                          </td>
                          <td class="py-2 align-top">
                            {#if svc.promo}
                              <span
                                class="inline-block rounded bg-yellow-100 px-2 py-0.5 text-xs font-semibold text-yellow-800 shadow-sm"
                                >Promo</span
                              >
                            {/if}
                          </td>
                        </tr>
                      {/each}
                    </tbody>
                  </table>
                </div>
              {:else}
                <div class="text-sm text-gray-400">Belum ada daftar layanan.</div>
              {/if}
            </Card.Content>
          </Card.Root>

          <!-- 5. Ulasan & Testimoni -->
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
                        on:click={() => toast.info('Fitur lihat semua ulasan coming soon!')}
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

          <!-- 6. Call to Action (CTA) -->
          <Card.Root>
            <Card.Content>
              <div class="rounded bg-pink-50 p-4 text-center">
                <div class="mb-2 font-semibold text-pink-700">
                  Tertarik dengan layanan ini? Hubungi MUA sekarang!
                </div>
                <div class="flex flex-col gap-2">
                  <Button
                    class="w-full bg-green-600 text-white hover:bg-green-700"
                    variant="default"
                    on:click={() => window.open(`https://wa.me/${mua.whatsapp ?? ''}`, '_blank')}
                  >
                    Chat via WhatsApp
                  </Button>
                  <Button
                    class="w-full bg-pink-600 text-white hover:bg-pink-700"
                    variant="default"
                    on:click={handleBook}
                  >
                    Booking Sekarang
                  </Button>
                </div>
              </div>
            </Card.Content>
          </Card.Root>

          <!-- 7. Info Tambahan -->
          <Card.Root>
            <Card.Header>
              <Card.Title class="text-lg font-semibold text-pink-700">Info Tambahan</Card.Title>
            </Card.Header>
            <Card.Content>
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
                  {#if mua.other_socials}
                    {#each mua.other_socials as soc}
                      <a
                        href={soc.url}
                        target="_blank"
                        rel="noopener"
                        class="text-pink-700 hover:underline">{soc.label}</a
                      >
                    {/each}
                  {/if}
                  {#if !mua.instagram && !mua.tiktok && (!mua.other_socials || mua.other_socials.length === 0)}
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
            </Card.Content>
          </Card.Root>
        </div>
      </div>
    {:else}
      <div class="py-10 text-center text-gray-500">{error ?? 'MUA tidak ditemukan.'}</div>
    {/if}
  </div>
</section>

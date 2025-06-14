<script lang="ts">
  import MuaDetailProfileHeader from '$lib/components/features/mua-detail/mua-detail-profile-header.svelte';
  import MuaDetailAbout from '$lib/components/features/mua-detail/mua-detail-about.svelte';
  import MuaDetailPortfolio from '$lib/components/features/mua-detail/mua-detail-portfolio.svelte';
  import MuaDetailServicesTable from '$lib/components/features/mua-detail/mua-detail-services-table.svelte';
  import MuaDetailReviews from '$lib/components/features/mua-detail/mua-detail-reviews.svelte';
  import ProfileModal from '$lib/components/features/mua-profile-edit/profile-modal.svelte';
  import AboutModal from '$lib/components/features/mua-profile-edit/about-modal.svelte';
  import PortfolioModal from '$lib/components/features/mua-profile-edit/portfolio-modal.svelte';
  import ServicesModal from '$lib/components/features/mua-profile-edit/services-modal.svelte';
  import { Button } from '$lib/components/ui/button';
  import { toast } from 'svelte-sonner';
  import { cn } from '$lib/utils';
  import type { PageProps } from './$types';
  import Pencil from '@lucide/svelte/icons/pencil';

  let { data }: PageProps = $props();

  const { mua } = data;
  const error = data.error;

  // Modal visibility states
  let showProfileModal = $state(false);
  let showAboutModal = $state(false);
  let showPortfolioModal = $state(false);
  let showServicesModal = $state(false);

  // Removed unused editable state variables and effect since passing mua directly to modals
  $effect(() => {});

  function openProfileModal() {
    showProfileModal = true;
  }
  function openAboutModal() {
    showAboutModal = true;
  }
  function openPortfolioModal() {
    showPortfolioModal = true;
  }
  function openServicesModal() {
    showServicesModal = true;
  }
</script>

<section class="min-h-[calc(100vh-150px)] bg-gradient-to-b from-pink-50 to-white py-6 sm:py-10">
  <div class="mx-auto w-full max-w-7xl px-2 sm:px-4">
    {#if !mua && !error}
      <div class={cn('py-10 text-center text-gray-500')}>Memuat data profil MUA Anda...</div>
    {:else if mua}
      <div class={cn('grid grid-cols-1 gap-6 lg:grid-cols-3')}>
        <div class={cn('flex flex-col gap-6 lg:col-span-2')}>
          <div class={cn('relative rounded border bg-white p-4 shadow-sm')}>
            <Button
              class={cn('absolute top-4 right-4 h-10 w-10 p-2 rounded-md shadow-sm transition-colors duration-200 ease-in-out hover:bg-pink-700 focus:ring-2 focus:ring-pink-500 flex items-center justify-center')}
              variant="default"
              onclick={openProfileModal}
              aria-label="Edit Profil"
              title="Edit Profil"
            >
              <Pencil class="h-5 w-5 text-white" />
            </Button>
            <MuaDetailProfileHeader mua={mua} />
          </div>

          <div class={cn('relative rounded border bg-white p-4 shadow-sm')}>
            <Button
              class={cn('absolute top-4 right-4 h-10 w-10 p-2 rounded-md shadow-sm transition-colors duration-200 ease-in-out hover:bg-pink-700 focus:ring-2 focus:ring-pink-500 flex items-center justify-center')}
              variant="default"
              onclick={openAboutModal}
              aria-label="Edit Tentang Saya"
              title="Edit Tentang Saya"
            >
              <Pencil class="h-5 w-5 text-white" />
            </Button>
            <MuaDetailAbout mua={mua} />
          </div>

          <div class={cn('relative rounded border bg-white p-4 shadow-sm')}>
            <Button
              class={cn('absolute top-4 right-4 h-10 w-10 p-2 rounded-md shadow-sm transition-colors duration-200 ease-in-out hover:bg-pink-700 focus:ring-2 focus:ring-pink-500 flex items-center justify-center')}
              variant="default"
              onclick={openPortfolioModal}
              aria-label="Edit Portofolio"
              title="Edit Portofolio"
            >
              <Pencil class="h-5 w-5 text-white" />
            </Button>
            <MuaDetailPortfolio mua={mua} />
          </div>
        </div>

        <div class={cn('flex flex-col gap-6')}>
          <div class={cn('relative rounded border bg-white p-4 shadow-sm')}>
            <Button
              class={cn('absolute top-4 right-4 h-10 w-10 p-2 rounded-md shadow-sm transition-colors duration-200 ease-in-out hover:bg-pink-700 focus:ring-2 focus:ring-pink-500 flex items-center justify-center')}
              variant="default"
              onclick={openServicesModal}
              aria-label="Edit Layanan"
              title="Edit Layanan"
            >
              <Pencil class="h-5 w-5 text-white" />
            </Button>
            <MuaDetailServicesTable mua={mua} />
          </div>

          <MuaDetailReviews mua={mua} />

          <div class={cn('rounded bg-pink-50 p-4 text-center')}>
            <div class={cn('mb-2 font-semibold text-pink-700')}>
              Tertarik dengan layanan Anda? Bagikan profil Anda ke calon klien!
            </div>
            <div class={cn('flex flex-col gap-2')}>
              <Button
                class={cn('w-full bg-green-600 text-white hover:bg-green-700')}
                variant="default"
                onclick={() => window.open(`https://wa.me/${mua.whatsapp ?? ''}`, '_blank')}
              >
                Chat via WhatsApp
              </Button>
              <Button
                class={cn('w-full bg-pink-600 text-white hover:bg-pink-700')}
                variant="default"
                onclick={() => toast.success('Fitur booking coming soon!')}
              >
                Booking Sekarang
              </Button>
            </div>
          </div>

          <div class={cn('rounded bg-pink-50 p-4')}>
            <div class={cn('mb-2')}>
              <span class={cn('font-semibold text-gray-700')}>Lokasi:</span>
              {#if mua.location_url}
                <a
                  href={mua.location_url}
                  target="_blank"
                  rel="noopener"
                  class={cn('ml-1 text-pink-700 underline hover:text-pink-900')}>Lihat di Google Maps</a
                >
              {:else if mua.city}
                <span class={cn('ml-1 text-gray-600')}>{mua.city}</span>
              {:else}
                <span class={cn('ml-1 text-gray-400')}>Tidak tersedia</span>
              {/if}
            </div>
            <div class={cn('mb-2')}>
              <span class={cn('font-semibold text-gray-700')}>Media Sosial:</span>
              <div class={cn('mt-1 flex flex-wrap gap-2')}>
                {#if mua.instagram}
                  <a
                    href={mua.instagram}
                    target="_blank"
                    rel="noopener"
                    class={cn('text-pink-700 hover:underline')}>Instagram</a
                  >
                {/if}
                {#if mua.tiktok}
                  <a
                    href={mua.tiktok}
                    target="_blank"
                    rel="noopener"
                    class={cn('text-pink-700 hover:underline')}>TikTok</a
                  >
                {/if}
                {#if mua.other_socials && Array.isArray(mua.other_socials)}
                  {#each mua.other_socials as soc, i (i)}
                    {#if soc && typeof soc === 'object' && 'url' in soc && 'label' in soc}
                      <a
                        href={String(soc.url)}
                        target="_blank"
                        rel="noopener"
                        class={cn('text-pink-700 hover:underline')}>{String(soc.label)}</a
                      >
                    {/if}
                  {/each}
                {/if}
                {#if !mua.instagram && !mua.tiktok && (!mua.other_socials || (Array.isArray(mua.other_socials) && mua.other_socials.length === 0))}
                  <span class={cn('text-gray-400')}>Tidak tersedia</span>
                {/if}
              </div>
            </div>
            {#if mua.availability}
              <div>
                <span class={cn('font-semibold text-gray-700')}>Ketersediaan:</span>
                <span class={cn('ml-1 text-gray-600')}>{mua.availability}</span>
              </div>
            {/if}
          </div>
        </div>
      </div>
    {:else}
      <div class={cn('py-10 text-center text-gray-500')}>{error ?? 'Profil MUA tidak ditemukan.'}</div>
    {/if}
  </div>

  <!-- Profile Modal -->
  <ProfileModal
    open={showProfileModal}
    onopenchange={(open: boolean) => showProfileModal = open}
    mua={mua}
  />
  <!-- About Modal -->
  <AboutModal
    open={showAboutModal}
    onopenchange={(open: boolean) => (showAboutModal = open)}
    mua={mua}
  />

  <!-- Portfolio Modal -->
  <PortfolioModal
    open={showPortfolioModal}
    onopenchange={(open: boolean) => (showPortfolioModal = open)}
    mua={mua}
  />

  <!-- Services Modal -->
  <ServicesModal
    open={showServicesModal}
    onopenchange={(open: boolean) => (showServicesModal = open)}
    mua={mua}
  />
</section>

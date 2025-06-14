<script lang="ts">
  import MuaDetailProfileHeader from '$lib/components/features/mua-detail/mua-detail-profile-header.svelte';
  import MuaDetailAbout from '$lib/components/features/mua-detail/mua-detail-about.svelte';
  import MuaDetailPortfolio from '$lib/components/features/mua-detail/mua-detail-portfolio.svelte';
  import MuaDetailServicesTable from '$lib/components/features/mua-detail/mua-detail-services-table.svelte';
  import MuaDetailReviews from '$lib/components/features/mua-detail/mua-detail-reviews.svelte';
  import { Button } from '$lib/components/ui/button';
  import { toast } from 'svelte-sonner';
  import { onMount } from 'svelte';
  import type { PageProps } from './$types';

  import ProfileModal from '$lib/components/features/mua-profile-edit/profile-modal.svelte';
  import AboutModal from '$lib/components/features/mua-profile-edit/about-modal.svelte';
  import PortfolioModal from '$lib/components/features/mua-profile-edit/portfolio-modal.svelte';
  import ServicesModal from '$lib/components/features/mua-profile-edit/services-modal.svelte';

  let { data }: PageProps = $props();

  const { mua } = data;
  const error = data.error;

  // Modal visibility states
  let showProfileModal = $state(false);
  let showAboutModal = $state(false);
  let showPortfolioModal = $state(false);
  let showServicesModal = $state(false);

  // Editable fields for Profile
  let editableName = $state('');
  let editableCity = $state('');
  let editableBioProfile = $state('');
  let editableWhatsapp = $state('');

  // Editable fields for About
  let editableBioAbout = $state('');
  let editableAvailability = $state('');
  let editableInstagram = $state('');
  let editableTiktok = $state('');
  let editableOtherSocials = $state(''); // JSON string

  // Editable fields for Portfolio
  let editablePortfolio = $state<string[]>([]);

  // Editable fields for Services
  let editableServices = $state<string[]>([]);
  let editablePrice = $state<number | null>(null);
  let editableMainServices = $state<string[]>([]);
  let editableServicesList = $state(''); // JSON string

  onMount(() => {
    if (mua) {
      // Profile
      editableName = mua.name ?? '';
      editableCity = mua.city ?? '';
      editableBioProfile = mua.bio ?? '';
      editableWhatsapp = mua.whatsapp ?? '';

      // About
      editableBioAbout = mua.bio ?? '';
      editableAvailability = mua.availability ?? '';
      editableInstagram = mua.instagram ?? '';
      editableTiktok = mua.tiktok ?? '';
      editableOtherSocials = mua.other_socials ? JSON.stringify(mua.other_socials) : '';

      // Portfolio
      editablePortfolio = mua.portfolio ?? [];

      // Services
      editableServices = mua.services ?? [];
      editablePrice = mua.price ?? null;
      editableMainServices = mua.main_services ?? [];
      editableServicesList = mua.services_list ? JSON.stringify(mua.services_list) : '';
    }
  });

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
      <div class="py-10 text-center text-gray-500">Memuat data profil MUA Anda...</div>
    {:else if mua}
      <div class="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div class="flex flex-col gap-6 lg:col-span-2">
          <div class="relative rounded border bg-white p-4 shadow-sm">
            <Button
              class="absolute top-4 right-4"
              variant="default"
              onclick={openProfileModal}
              aria-label="Edit Profil"
            >
              Edit Profil
            </Button>
            <MuaDetailProfileHeader {mua} />
          </div>

          <div class="relative rounded border bg-white p-4 shadow-sm">
            <Button
              class="absolute top-4 right-4"
              variant="default"
              onclick={openAboutModal}
              aria-label="Edit Tentang Saya"
            >
              Edit Tentang Saya
            </Button>
            <MuaDetailAbout {mua} />
          </div>

          <div class="relative rounded border bg-white p-4 shadow-sm">
            <Button
              class="absolute top-4 right-4"
              variant="default"
              onclick={openPortfolioModal}
              aria-label="Edit Portofolio"
            >
              Edit Portofolio
            </Button>
            <MuaDetailPortfolio {mua} />
          </div>
        </div>

        <div class="flex flex-col gap-6">
          <div class="relative rounded border bg-white p-4 shadow-sm">
            <Button
              class="absolute top-4 right-4"
              variant="default"
              onclick={openServicesModal}
              aria-label="Edit Layanan"
            >
              Edit Layanan
            </Button>
            <MuaDetailServicesTable {mua} />
          </div>

          <MuaDetailReviews {mua} />

          <div class="rounded bg-pink-50 p-4 text-center">
            <div class="mb-2 font-semibold text-pink-700">
              Tertarik dengan layanan Anda? Bagikan profil Anda ke calon klien!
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
      <div class="py-10 text-center text-gray-500">{error ?? 'Profil MUA tidak ditemukan.'}</div>
    {/if}
  </div>

  <!-- Profile Modal -->
  <ProfileModal
    bind:open={showProfileModal}
    initialName={editableName}
    initialCity={editableCity}
    initialBio={editableBioProfile}
    initialWhatsapp={editableWhatsapp}
  />
  <!-- About Modal -->
  <AboutModal
    bind:open={showAboutModal}
    initialBio={editableBioAbout}
    initialAvailability={editableAvailability}
    initialInstagram={editableInstagram}
    initialTiktok={editableTiktok}
    initialOtherSocials={editableOtherSocials}
  />

  <!-- Portfolio Modal -->
  <PortfolioModal bind:open={showPortfolioModal} initialPortfolio={editablePortfolio} />

  <!-- Services Modal -->
  <ServicesModal
    bind:open={showServicesModal}
    initialServices={editableServices}
    initialPrice={editablePrice}
    initialMainServices={editableMainServices}
    initialServicesList={editableServicesList}
  />
</section>

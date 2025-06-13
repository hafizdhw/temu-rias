<script lang="ts">
  import * as Alert from '$lib/components/ui/alert/index.js';

  const howItWorks = [
    {
      icon: `<svg class="h-8 w-8" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M12 11c1.657 0 3-1.343 3-3S13.657 5 12 5 9 6.343 9 8s1.343 3 3 3zm0 2c-2.67 0-8 1.337-8 4v3h16v-3c0-2.663-5.33-4-8-4z"/></svg>`,
      title: '1. Cari MUA',
      desc: 'Temukan MUA berdasarkan kota, layanan, atau kata kunci.'
    },
    {
      icon: `<svg class="h-8 w-8" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M12 8c-2.21 0-4 1.79-4 4 0 2.21 1.79 4 4 4s4-1.79 4-4c0-2.21-1.79-4-4-4zm0 10c-4.418 0-8-1.79-8-4V6c0-2.21 3.582-4 8-4s8 1.79 8 4v8c0 2.21-3.582 4-8 4z"/></svg>`,
      title: '2. Lihat Portofolio',
      desc: 'Lihat portofolio dan ulasan sebelum memilih.'
    },
    {
      icon: `<svg class="h-8 w-8" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M17 9V7a5 5 0 00-10 0v2a2 2 0 00-2 2v7a2 2 0 002 2h12a2 2 0 002-2v-7a2 2 0 00-2-2zm-6 8v-4h2v4"/></svg>`,
      title: '3. Pesan/Hubungi',
      desc: 'Pesan atau hubungi MUA yang kamu pilih secara langsung.'
    }
  ];
</script>

<!-- Bagian Cara Kerja (menggunakan Alert sebagai alternatif Card) -->
<section class="bg-white py-20" id="how-it-works">
  <div class="mx-auto max-w-6xl px-4">
    <h2 class="mb-14 text-center text-3xl font-extrabold tracking-tight text-pink-700 drop-shadow">
      Cara Kerja TemuRias
    </h2>
    <div class="grid grid-cols-1 gap-10 md:grid-cols-3">
      {#each howItWorks as step, i}
        <Alert.Root
          class="flex flex-col items-center rounded-2xl border border-pink-200 bg-gradient-to-b from-pink-50 via-white to-white p-8 text-center shadow-md transition-transform hover:-translate-y-1 hover:shadow-xl"
        >
          <div
            class="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-pink-100 shadow ring-2 ring-pink-200"
          >
            {@html step.icon}
          </div>
          <Alert.Title class="mb-1 text-lg font-bold text-pink-700">
            {step.title}
          </Alert.Title>
          <Alert.Description>
            <p class="text-base text-gray-600">{step.desc}</p>
          </Alert.Description>
        </Alert.Root>
      {/each}
    </div>
  </div>
</section>

<script lang="ts">
  import { Card, CardHeader, CardTitle } from '$lib/components/ui/card';
  import MuaRegister from '$lib/components/forms/mua-register/mua-register.svelte';
  import type { PageProps } from './$types';

  // Svelte 5 data loading pattern (see @temu-rias.txt)
  let { form }: PageProps = $props();
</script>

<section
  class="flex min-h-[calc(100vh-120px)] items-center justify-center bg-gradient-to-b from-pink-50 to-white py-10"
>
  <Card class="w-full max-w-md shadow-lg">
    <CardHeader class="text-center">
      <CardTitle class="text-2xl font-bold text-pink-700">Daftar Sebagai Makeup Artist</CardTitle>
      <p class="mt-2 text-gray-600">
        Tampil di pencarian TemuRias<br />
        Dapatkan klien baru dengan mudah<br />
        Gratis, tanpa biaya pendaftaran
      </p>
      <!-- Optional: Ilustrasi/ikon -->
      <div class="mt-4 flex justify-center">
        <svg width="48" height="48" fill="none" viewBox="0 0 48 48" aria-hidden="true">
          <circle cx="24" cy="24" r="24" fill="#F9A8D4" fill-opacity="0.2" />
          <path
            d="M24 14a6 6 0 1 1 0 12 6 6 0 0 1 0-12zm0 16c5.33 0 10 2.67 10 6v2H14v-2c0-3.33 4.67-6 10-6z"
            fill="#EC4899"
          />
        </svg>
      </div>
    </CardHeader>
    <MuaRegister form={form ?? undefined} />
  </Card>
</section>

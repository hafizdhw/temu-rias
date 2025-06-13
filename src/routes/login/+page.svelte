<script lang="ts">
  import LoginForm from '$lib/components/forms/login/login.svelte';
  import type { PageProps } from './$types';

  let { form }: PageProps = $props();
</script>

<section
  class="flex min-h-[calc(100vh-120px)] items-center justify-center bg-gradient-to-b from-pink-50 to-white py-10"
>
  <div class="w-full max-w-md shadow-lg">
    <div class="text-center">
      <div class="text-2xl font-bold text-pink-700">Masuk ke TemuRias</div>
      <p class="mt-2 text-gray-600">
        Temukan dan hubungi Makeup Artist terbaik di kotamu.<br />
        Silakan login untuk melanjutkan.
      </p>
      <div class="mt-4 flex justify-center">
        <svg width="48" height="48" fill="none" viewBox="0 0 48 48" aria-hidden="true">
          <circle cx="24" cy="24" r="24" fill="#F9A8D4" fill-opacity="0.2" />
          <path
            d="M24 14a6 6 0 1 1 0 12 6 6 0 0 1 0-12zm0 16c5.33 0 10 2.67 10 6v2H14v-2c0-3.33 4.67-6 10-6z"
            fill="#EC4899"
          />
        </svg>
      </div>
    </div>
    <LoginForm form={form ?? undefined} />
  </div>
</section>

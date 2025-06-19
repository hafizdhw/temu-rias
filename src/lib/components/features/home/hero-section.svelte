<script lang="ts">
  import Search from '$lib/components/forms/search/search.svelte';
</script>

<main
  class="mx-auto flex max-w-6xl flex-1 flex-col items-center justify-center gap-10 px-4 py-16 sm:flex-row sm:items-center sm:justify-between"
>
  <div class="flex-1 text-center sm:text-left">
    <h1 class="mb-4 text-4xl leading-tight font-extrabold text-gray-900 sm:text-5xl">
      Temukan <span class="text-pink-600">Makeup Artist</span> Terbaik di Indonesia
    </h1>
    <p class="mb-8 max-w-xl text-lg text-gray-600 sm:text-xl">
      TemuRias membantu kamu mencari dan membandingkan MUA profesional di kotamu. Cari, bandingkan,
      dan pesan layanan makeup untuk berbagai acara dengan mudah dan aman!
    </p>
    <Search action="/search" city={[]} service={[]} keyword={''} />
  </div>
  <!-- Optional: Tambahkan ilustrasi atau gambar hero di sini jika diinginkan -->
</main>

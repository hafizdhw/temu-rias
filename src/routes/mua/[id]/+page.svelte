<script lang="ts">
  import MuaDetailPage from '$lib/components/features/mua-detail/mua-detail-page.svelte';
  import type { PageProps } from './$types';

  let { data, form: reviewForm }: PageProps = $props();

  const { mua, role } = data;
  const error = data.error;
</script>

{#if !mua && !error}
  <div class="py-10 text-center text-gray-500">Memuat data MUA...</div>
{:else if mua}
  <MuaDetailPage {mua} {role} {reviewForm} />
{:else}
  <div class="py-10 text-center text-gray-500">{error ?? 'MUA tidak ditemukan.'}</div>
{/if}

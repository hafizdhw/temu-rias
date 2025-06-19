<script lang="ts">
  import MuaDetailPage from '$lib/components/features/mua-detail/mua-detail-page.svelte';
  import type { PageProps } from './$types';

  let { data }: PageProps = $props();

  const { mua, role, isOwner } = data;
  const error = data.error;
</script>

{#if !mua && !error}
  <div class="py-10 text-center text-gray-500">Memuat data profil MUA Anda...</div>
{:else if mua}
  <MuaDetailPage {mua} {role} {isOwner} />
{:else}
  <div class="py-10 text-center text-gray-500">{error ?? 'Profil MUA tidak ditemukan.'}</div>
{/if}

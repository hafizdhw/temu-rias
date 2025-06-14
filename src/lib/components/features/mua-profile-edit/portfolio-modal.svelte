<script lang="ts">
  import { Button } from '$lib/components/ui/button';
  import * as Dialog from '$lib/components/ui/dialog';
  import { onMount } from 'svelte';

  import type { Database } from '$lib/server/database/schema';

  type MuaType = Database['public']['Tables']['muas']['Row'];

  let modalOpen = $state(false);

  let {
    open,
    onopenchange,
    mua
  }: {
    open: boolean;
    onopenchange?: (open: boolean) => void;
    mua: MuaType;
  } = $props();

  let portfolio = mua.portfolio ?? [];

  $effect(() => {
    modalOpen = open;
  });

  function addPortfolioUrl() {
    portfolio = [...portfolio, ''];
  }

  function close() {
    modalOpen = false;
    onopenchange?.(false);
  }
</script>

<Dialog.Root bind:open={modalOpen} onOpenChange={(open: boolean) => {
  if (!open) {
    onopenchange?.(false);
  }
}}>
  <Dialog.Overlay class="fixed inset-0 bg-black/50" />
  <Dialog.Content
    class="fixed top-1/2 left-1/2 max-h-[90vh] w-[90vw] max-w-lg -translate-x-1/2 -translate-y-1/2 overflow-auto rounded-md bg-white p-6 shadow-lg focus:outline-none"
  >
    <Dialog.Title class="mb-4 text-lg font-semibold">Edit Portofolio</Dialog.Title>
    <form method="POST" action="?/updatePortfolio">
      <div class="mb-4">
        <label class="mb-1 block font-semibold">URL Portofolio</label>
        {#each portfolio as url, i (i)}
          <input
            type="text"
            name="portfolio"
            class="mb-2 w-full rounded border border-gray-300 px-3 py-2"
            bind:value={portfolio[i]}
          />
        {/each}
        <Button
          type="button"
          variant="outline"
          onclick={addPortfolioUrl}
          class="mt-2"
        >
          Tambah URL
        </Button>
      </div>
      <div class="flex justify-end gap-2">
        <Button type="submit" variant="default">Simpan</Button>
        <Button type="button" variant="outline" onclick={close}>Batal</Button>
      </div>
    </form>
  </Dialog.Content>
</Dialog.Root>

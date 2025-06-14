<script lang="ts">
  import { Button } from '$lib/components/ui/button';
  import * as Dialog from '$lib/components/ui/dialog';
  import { onMount } from 'svelte';

  let modalOpen = $state(false);

  let {
    open,
    initialServices = [],
    initialPrice = null,
    initialMainServices = [],
    initialServicesList = '',
    services = [],
    price = null,
    mainServices = [],
    servicesList = ''
  } = $props();

  onMount(() => {
    services = initialServices.length ? [...initialServices] : [''];
    price = initialPrice;
    mainServices = initialMainServices.length ? [...initialMainServices] : [''];
    servicesList = initialServicesList;
    modalOpen = open;
  });

  // Tidak ada sinkronisasi reaktif antara open dan modalOpen, rely on bind:open dari parent.

  function addService() {
    services = [...services, ''];
  }
  function addMainService() {
    mainServices = [...mainServices, ''];
  }
  function close() {
    modalOpen = false;
  }
</script>

<Dialog.Root bind:open={modalOpen}>
  <Dialog.Overlay class="fixed inset-0 bg-black/50" />
  <Dialog.Content
    class="fixed top-1/2 left-1/2 max-h-[90vh] w-[90vw] max-w-lg -translate-x-1/2 -translate-y-1/2 overflow-auto rounded-md bg-white p-6 shadow-lg focus:outline-none"
  >
    <Dialog.Title class="mb-4 text-lg font-semibold">Edit Layanan</Dialog.Title>
    <form method="POST" action="?/updateServices">
      <div class="mb-4">
        <label class="mb-1 block font-semibold">Layanan</label>
        {#each services as service, i (i)}
          <input
            type="text"
            name="services"
            class="mb-2 w-full rounded border border-gray-300 px-3 py-2"
            bind:value={services[i]}
          />
        {/each}
        <Button
          type="button"
          variant="outline"
          onclick={addService}
          class="mb-4"
        >
          Tambah Layanan
        </Button>
      </div>
      <div class="mb-4">
        <label for="price" class="mb-1 block font-semibold">Harga</label>
        <input
          id="price"
          name="price"
          type="number"
          min="0"
          class="w-full rounded border border-gray-300 px-3 py-2"
          bind:value={price}
        />
      </div>
      <div class="mb-4">
        <label class="mb-1 block font-semibold">Layanan Utama</label>
        {#each mainServices as mainService, i (i)}
          <input
            type="text"
            name="main_services"
            class="mb-2 w-full rounded border border-gray-300 px-3 py-2"
            bind:value={mainServices[i]}
          />
        {/each}
        <Button
          type="button"
          variant="outline"
          onclick={addMainService}
          class="mb-4"
        >
          Tambah Layanan Utama
        </Button>
      </div>
      <div class="mb-4">
        <label for="services_list" class="mb-1 block font-semibold">Daftar Layanan (JSON)</label>
        <textarea
          id="services_list"
          name="services_list"
          rows="6"
          class="w-full rounded border border-gray-300 px-3 py-2 font-mono text-sm"
          bind:value={servicesList}
        ></textarea>
      </div>
      <div class="flex justify-end gap-2">
        <Button type="submit" variant="default">Simpan</Button>
        <Button type="button" variant="outline" onclick={close}>Batal</Button>
      </div>
    </form>
  </Dialog.Content>
</Dialog.Root>

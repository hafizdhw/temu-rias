<script lang="ts">
  import { Button } from '$lib/components/ui/button';
  import * as Dialog from '$lib/components/ui/dialog';

  import type { Database } from '$lib/server/database/schema';

  type MuaType = Database['public']['Tables']['muas']['Row'];

  let {
    open,
    onopenchange,
    mua
  }: { open: boolean; onopenchange?: (open: boolean) => void; mua: MuaType } = $props();

  let name = mua.name ?? '';
  let city = mua.city ?? '';
  let bio = mua.bio ?? '';
  let whatsapp = mua.whatsapp ?? '';

  function close() {
    open = false;
    onopenchange?.(false);
  }
</script>

<Dialog.Root
  bind:open
  onOpenChange={(open: boolean) => {
    if (!open) {
      onopenchange?.(false);
    }
  }}
>
  <Dialog.Overlay class="fixed inset-0 bg-black/50" />
  <Dialog.Content
    class="fixed top-1/2 left-1/2 max-h-[90vh] w-[90vw] max-w-lg -translate-x-1/2 -translate-y-1/2 overflow-auto rounded-md bg-white p-6 shadow-lg focus:outline-none"
  >
    <Dialog.Title class="mb-4 text-lg font-semibold">Edit Profil</Dialog.Title>
    <form method="POST" action="?/updateProfile">
      <div class="mb-4">
        <label for="name" class="mb-1 block font-semibold">Nama</label>
        <input
          id="name"
          name="name"
          type="text"
          class="w-full rounded border border-gray-300 px-3 py-2"
          bind:value={name}
          required
        />
      </div>
      <div class="mb-4">
        <label for="city" class="mb-1 block font-semibold">Kota</label>
        <input
          id="city"
          name="city"
          type="text"
          class="w-full rounded border border-gray-300 px-3 py-2"
          bind:value={city}
          required
        />
      </div>
      <div class="mb-4">
        <label for="bio" class="mb-1 block font-semibold">Bio</label>
        <textarea
          id="bio"
          name="bio"
          rows="4"
          class="w-full rounded border border-gray-300 px-3 py-2"
          bind:value={bio}
        ></textarea>
      </div>
      <div class="mb-4">
        <label for="whatsapp" class="mb-1 block font-semibold">WhatsApp</label>
        <input
          id="whatsapp"
          name="whatsapp"
          type="text"
          class="w-full rounded border border-gray-300 px-3 py-2"
          bind:value={whatsapp}
        />
      </div>
      <div class="flex justify-end gap-2">
        <Button type="submit" variant="default">Simpan</Button>
        <Button type="button" variant="outline" onclick={close}>Batal</Button>
      </div>
    </form>
  </Dialog.Content>
</Dialog.Root>

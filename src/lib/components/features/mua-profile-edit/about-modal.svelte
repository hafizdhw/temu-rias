<script lang="ts">
  import { Button } from '$lib/components/ui/button';
  import * as Dialog from '$lib/components/ui/dialog';

  let {
    open,
    initialBio = '',
    initialAvailability = '',
    initialInstagram = '',
    initialTiktok = '',
    initialOtherSocials = ''
  } = $props() as {
    open: boolean;
    initialBio?: string;
    initialAvailability?: string;
    initialInstagram?: string;
    initialTiktok?: string;
    initialOtherSocials?: string;
  };

  let modalOpen = $state(open);

  let bio = initialBio;
  let availability = initialAvailability;
  let instagram = initialInstagram;
  let tiktok = initialTiktok;
  let otherSocials = initialOtherSocials;

  function close() {
    open = false;
  }
</script>

<Dialog.Root bind:open>
  <Dialog.Overlay class="fixed inset-0 bg-black/50" />
  <Dialog.Content
    class="fixed top-1/2 left-1/2 max-h-[90vh] w-[90vw] max-w-lg -translate-x-1/2 -translate-y-1/2 overflow-auto rounded-md bg-white p-6 shadow-lg focus:outline-none"
  >
    <Dialog.Title class="mb-4 text-lg font-semibold">Edit Tentang Saya</Dialog.Title>
    <form method="POST" action="?/updateAbout">
      <div class="mb-4">
        <label for="bioAbout" class="mb-1 block font-semibold">Bio</label>
        <textarea
          id="bioAbout"
          name="bio"
          rows="4"
          class="w-full rounded border border-gray-300 px-3 py-2"
          bind:value={bio}
        ></textarea>
      </div>
      <div class="mb-4">
        <label for="availability" class="mb-1 block font-semibold">Ketersediaan</label>
        <input
          id="availability"
          name="availability"
          type="text"
          class="w-full rounded border border-gray-300 px-3 py-2"
          bind:value={availability}
        />
      </div>
      <div class="mb-4">
        <label for="instagram" class="mb-1 block font-semibold">Instagram</label>
        <input
          id="instagram"
          name="instagram"
          type="text"
          class="w-full rounded border border-gray-300 px-3 py-2"
          bind:value={instagram}
        />
      </div>
      <div class="mb-4">
        <label for="tiktok" class="mb-1 block font-semibold">TikTok</label>
        <input
          id="tiktok"
          name="tiktok"
          type="text"
          class="w-full rounded border border-gray-300 px-3 py-2"
          bind:value={tiktok}
        />
      </div>
      <div class="mb-4">
        <label for="other_socials" class="mb-1 block font-semibold">Media Sosial Lain (JSON)</label>
        <textarea
          id="other_socials"
          name="other_socials"
          rows="4"
          class="w-full rounded border border-gray-300 px-3 py-2 font-mono text-sm"
          bind:value={otherSocials}
        ></textarea>
      </div>
      <div class="flex justify-end gap-2">
        <Button type="submit" variant="default">Simpan</Button>
        <Button type="button" variant="outline" onclick={close}>Batal</Button>
      </div>
    </form>
  </Dialog.Content>
</Dialog.Root>

<Dialog.Root bind:open={modalOpen}>
  <Dialog.Overlay class="fixed inset-0 bg-black/50" />
  <Dialog.Content
    class="fixed top-1/2 left-1/2 max-h-[90vh] w-[90vw] max-w-lg -translate-x-1/2 -translate-y-1/2 overflow-auto rounded-md bg-white p-6 shadow-lg focus:outline-none"
  >
    <Dialog.Title class="mb-4 text-lg font-semibold">Edit Tentang Saya</Dialog.Title>
    <form method="POST" action="?/updateAbout">
      <div class="mb-4">
        <label for="bioAbout" class="mb-1 block font-semibold">Bio</label>
        <textarea
          id="bioAbout"
          name="bio"
          rows="4"
          class="w-full rounded border border-gray-300 px-3 py-2"
          bind:value={bio}
        ></textarea>
      </div>
      <div class="mb-4">
        <label for="availability" class="mb-1 block font-semibold">Ketersediaan</label>
        <input
          id="availability"
          name="availability"
          type="text"
          class="w-full rounded border border-gray-300 px-3 py-2"
          bind:value={availability}
        />
      </div>
      <div class="mb-4">
        <label for="instagram" class="mb-1 block font-semibold">Instagram</label>
        <input
          id="instagram"
          name="instagram"
          type="text"
          class="w-full rounded border border-gray-300 px-3 py-2"
          bind:value={instagram}
        />
      </div>
      <div class="mb-4">
        <label for="tiktok" class="mb-1 block font-semibold">TikTok</label>
        <input
          id="tiktok"
          name="tiktok"
          type="text"
          class="w-full rounded border border-gray-300 px-3 py-2"
          bind:value={tiktok}
        />
      </div>
      <div class="mb-4">
        <label for="other_socials" class="mb-1 block font-semibold">Media Sosial Lain (JSON)</label>
        <textarea
          id="other_socials"
          name="other_socials"
          rows="4"
          class="w-full rounded border border-gray-300 px-3 py-2 font-mono text-sm"
          bind:value={otherSocials}
        ></textarea>
      </div>
      <div class="flex justify-end gap-2">
        <Button type="submit" variant="default">Simpan</Button>
        <Button type="button" variant="outline" onclick={close}>Batal</Button>
      </div>
    </form>
  </Dialog.Content>
</Dialog.Root>

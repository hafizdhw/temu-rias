<script lang="ts">
  import * as Card from '$lib/components/ui/card/index.js';
  import { formatPrice } from '$lib/utils/formatPrice';
  export let mua: any;
</script>

<Card.Root>
  <Card.Header>
    <Card.Title class="text-lg font-semibold text-pink-700">Layanan & Harga</Card.Title>
  </Card.Header>
  <Card.Content>
    {#if mua.services_list && mua.services_list.length > 0}
      <div class="overflow-x-auto">
        <table class="w-full border-separate border-spacing-0 rounded-lg text-[15px]">
          <thead>
            <tr class="text-left text-gray-500">
              <th class="py-2 pr-2 font-semibold">Layanan</th>
              <th class="py-2 pr-2 font-semibold">Deskripsi</th>
              <th class="py-2 pr-2 font-semibold">Harga</th>
              <th class="py-2 font-semibold">Promo</th>
            </tr>
          </thead>
          <tbody>
            {#each mua.services_list as svc, i}
              <tr class="group border-b transition last:border-0 hover:bg-pink-50">
                <td class="py-2 pr-2 align-top font-bold whitespace-nowrap text-gray-800">
                  {svc.name}
                </td>
                <td class="py-2 pr-2 align-top text-gray-700">
                  <span class="block whitespace-pre-line">{svc.desc}</span>
                </td>
                <td class="py-2 pr-2 align-top font-semibold whitespace-nowrap text-pink-700">
                  {formatPrice(svc.price)}
                </td>
                <td class="py-2 align-top">
                  {#if svc.promo}
                    <span
                      class="inline-block rounded bg-yellow-100 px-2 py-0.5 text-xs font-semibold text-yellow-800 shadow-sm"
                      >Promo</span
                    >
                  {/if}
                </td>
              </tr>
            {/each}
          </tbody>
        </table>
      </div>
    {:else}
      <div class="text-sm text-gray-400">Belum ada daftar layanan.</div>
    {/if}
  </Card.Content>
</Card.Root>

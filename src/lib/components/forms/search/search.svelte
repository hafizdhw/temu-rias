<script lang="ts">
  import { Input } from '$lib/components/ui/input';
  import { Button } from '$lib/components/ui/button';
  import { Select, SelectTrigger, SelectContent, SelectItem } from '$lib/components/ui/select';
  import { cities, services } from '$lib/constants/common';

  export let keyword: string = '';
  export let city: string | null = '';
  export let service: string | null = '';
  export let action: string = ''; // submit url as prop, default empty (current page)
</script>

<form
  class="mx-auto mb-8 flex max-w-5xl flex-col items-center justify-center"
  method="GET"
  {action}
  aria-label="Form pencarian MUA"
>
  <div
    class="flex w-full flex-col gap-3 rounded-xl bg-white/80 p-[0.75rem] shadow-md ring-1 ring-gray-200 sm:flex-row sm:items-center sm:gap-2"
  >
    <Input
      placeholder="Nama atau kata kunci"
      name="keyword"
      bind:value={keyword}
      class="min-w-[10rem] flex-1 rounded-lg border border-gray-300 bg-white p-[1rem] py-[0.5rem] text-base shadow-sm transition focus:border-pink-500 focus:ring-2 focus:ring-pink-100"
      aria-label="Cari nama atau kata kunci"
      autocomplete="off"
    />
    <Select bind:selected={city} name="city" aria-label="Pilih kota">
      <SelectTrigger
        class="w-[20%] rounded-lg border border-gray-300 bg-white p-[1rem] py-[0.5rem] text-base shadow-sm transition focus:border-pink-500 focus:ring-2 focus:ring-pink-100"
      >
        {city ? city : 'Kota'}
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="">Semua Kota</SelectItem>
        {#each cities as c}
          <SelectItem value={c}>{c}</SelectItem>
        {/each}
      </SelectContent>
    </Select>
    <Select bind:selected={service} name="service" aria-label="Pilih layanan">
      <SelectTrigger
        class="w-[20%] rounded-lg border border-gray-300 bg-white p-[1rem] py-[0.5rem] text-base shadow-sm transition focus:border-pink-500 focus:ring-2 focus:ring-pink-100"
      >
        {service ? service : 'Layanan'}
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="">Semua Layanan</SelectItem>
        {#each services as s}
          <SelectItem value={s}>{s}</SelectItem>
        {/each}
      </SelectContent>
    </Select>
    <Button
      type="submit"
      class="mt-2 w-full rounded-lg bg-pink-600 p-[2rem] py-[0.5rem] font-semibold text-white shadow-sm transition hover:bg-pink-700 focus:ring-2 focus:ring-pink-200 sm:mt-0 sm:w-auto"
    >
      Cari MUA
    </Button>
  </div>
</form>

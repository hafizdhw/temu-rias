<script lang="ts">
  import { Input } from '$lib/components/ui/input';
  import { Button } from '$lib/components/ui/button';
  import { Select, SelectTrigger, SelectContent, SelectItem } from '$lib/components/ui/select';
  import { cities, services } from '$lib/constants/common';

  let {
    keyword,
    city,
    service,
    action
  }: { keyword: string; city: string[]; service: string[]; action?: string } = $props();

  let selectedCity = $state(city);
  let selectedService = $state(service);

  // When "Semua Kota" is selected, select all cities
  function handleCityChange(val: string[]) {
    // If "all" is missing from val but selectedCity is exactly ["all"], uncheck all
    if (!val.includes('all') && selectedCity.length === cities.length) {
      selectedCity = [];
      return;
    }
    if (val.includes('all')) {
      if (selectedCity.length !== cities.length) {
        selectedCity = [...cities, 'all'];
      } else {
        selectedCity = [];
      }
    } else {
      selectedCity = val;
    }
  }

  // When "Semua Layanan" is selected, select all services
  function handleServiceChange(val: string[]) {
    // If "all" is missing from val but selectedService is exactly ["all"], uncheck all
    if (!val.includes('all') && selectedService.length === services.length) {
      selectedService = [];
      return;
    }
    if (val.includes('all')) {
      if (selectedService.length !== services.length) {
        selectedService = [...services, 'all'];
      } else {
        selectedService = [];
      }
    } else {
      selectedService = val;
    }
  }

  // Helper to get label for city select
  function getCityLabel() {
    if (selectedCity.length === 0 || (selectedCity.length === 1 && !selectedCity[0])) {
      return 'Kota';
    }
    if (selectedCity.length === 1) {
      return selectedCity[0];
    }
    if (selectedCity.length === cities.length + 1 && selectedCity.includes('all')) {
      return 'Semua Kota';
    }
    return `${selectedCity.length} kota dipilih`;
  }

  // Helper to get label for service select
  function getServiceLabel() {
    if (selectedService.length === 0 || (selectedService.length === 1 && !selectedService[0])) {
      return 'Layanan';
    }
    if (selectedService.length === 1) {
      return selectedService[0];
    }
    if (selectedService.length === services.length + 1 && selectedService.includes('all')) {
      return 'Semua Layanan';
    }
    return `${selectedService.length} layanan dipilih`;
  }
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
    <Select
      bind:value={selectedCity}
      name="city"
      type="multiple"
      onValueChange={(value) => handleCityChange(value)}
    >
      <SelectTrigger
        class="w-[20%] rounded-lg border border-gray-300 bg-white p-[1rem] py-[0.5rem] text-base shadow-sm transition focus:border-pink-500 focus:ring-2 focus:ring-pink-100"
      >
        {getCityLabel()}
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="all">Semua Kota</SelectItem>
        {#each cities as c}
          <SelectItem value={c}>{c}</SelectItem>
        {/each}
      </SelectContent>
    </Select>
    <Select
      bind:value={selectedService}
      name="service"
      type="multiple"
      onValueChange={(value) => handleServiceChange(value)}
    >
      <SelectTrigger
        class="w-[20%] rounded-lg border border-gray-300 bg-white p-[1rem] py-[0.5rem] text-base shadow-sm transition focus:border-pink-500 focus:ring-2 focus:ring-pink-100"
      >
        {getServiceLabel()}
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="all">Semua Layanan</SelectItem>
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

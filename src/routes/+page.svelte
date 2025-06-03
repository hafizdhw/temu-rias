<script lang="ts">
  import HeroSection from '$lib/components/features/home/hero-section.svelte';
  import FeaturedSection from '$lib/components/features/home/featured-section.svelte';
  import HowItWorks from '$lib/components/features/home/how-it-works.svelte';
  import type { PageProps } from './$types';

  // Svelte 5 data loading pattern (see @temu-rias.txt)
  let { data }: PageProps = $props();

  // How It Works steps (static, as before)
  const howItWorks = [
    {
      icon: `<svg class="h-8 w-8" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M12 11c1.657 0 3-1.343 3-3S13.657 5 12 5 9 6.343 9 8s1.343 3 3 3zm0 2c-2.67 0-8 1.337-8 4v3h16v-3c0-2.663-5.33-4-8-4z"/></svg>`,
      title: '1. Search MUAs',
      desc: 'Find MUAs by city, service, or keyword.'
    },
    {
      icon: `<svg class="h-8 w-8" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M12 8c-2.21 0-4 1.79-4 4 0 2.21 1.79 4 4 4s4-1.79 4-4c0-2.21-1.79-4-4-4zm0 10c-4.418 0-8-1.79-8-4V6c0-2.21 3.582-4 8-4s8 1.79 8 4v8c0 2.21-3.582 4-8 4z"/></svg>`,
      title: '2. View Portfolio',
      desc: 'See portfolios and reviews before you choose.'
    },
    {
      icon: `<svg class="h-8 w-8" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M17 9V7a5 5 0 00-10 0v2a2 2 0 00-2 2v7a2 2 0 002 2h12a2 2 0 002-2v-7a2 2 0 00-2-2zm-6 8v-4h2v4"/></svg>`,
      title: '3. Book/Contact',
      desc: 'Book or contact your chosen MUA directly.'
    }
  ];
</script>

<HeroSection />

<FeaturedSection featuredMUAs={data.featuredMUAs} />

<HowItWorks {howItWorks} />

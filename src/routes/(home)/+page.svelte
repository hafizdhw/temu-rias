<script lang="ts">
  import HeroSection from '$lib/components/features/home/hero-section.svelte';
  import FeaturedSection from '$lib/components/features/home/featured-section.svelte';
  import HowItWorks from '$lib/components/features/home/how-it-works.svelte';
  import type { PageProps } from '../$types';

  // Svelte 5 data loading pattern (see @temu-rias.txt)
  let { data }: PageProps = $props();
</script>

<HeroSection />

<FeaturedSection featuredMUAs={data.featuredMUAs} />

<HowItWorks />

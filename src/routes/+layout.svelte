<script lang="ts">
  import '../app.css';

  import { Toaster } from '$lib/components/ui/sonner/index.js';
  import Header from '$lib/components/features/layout/header.svelte';
  import Footer from '$lib/components/features/layout/footer.svelte';

  let { data, children } = $props();
  let { session, role } = $derived(data);
</script>

<Toaster />

<section class="flex min-h-screen flex-col justify-between bg-gradient-to-b from-pink-50 to-white">
  <Header isLoggedIn={!!session} role={role} />
  {@render children()}

  <Footer />
</section>


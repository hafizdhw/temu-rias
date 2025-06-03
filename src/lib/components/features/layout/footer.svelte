<script lang="ts">
  import { Card } from '$lib/components/ui/card';

  // No props needed for now
</script>

<!-- Footer Section -->
<footer class="mt-8 bg-pink-100 py-8">
  <Card
    class="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 border-none bg-pink-100 px-4 shadow-none sm:flex-row"
  >
    <div class="text-sm text-gray-600">
      &copy; {new Date().getFullYear()} TemuRias. All rights reserved.
    </div>
    <nav class="flex gap-6 text-sm">
      <a href="/about" class="text-pink-700 hover:underline">About</a>
      <a href="/contact" class="text-pink-700 hover:underline">Contact</a>
      <a href="/privacy" class="text-pink-700 hover:underline">Privacy</a>
    </nav>
  </Card>
</footer>

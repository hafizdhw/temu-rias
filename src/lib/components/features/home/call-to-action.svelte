<script lang="ts">
  import { Alert } from '$lib/components/ui/alert';
  import { Button } from '$lib/components/ui/button';
</script>

<!-- Call to Action for MUAs -->
<section id="register" class="bg-white py-16">
  <div class="mx-auto max-w-3xl px-4 text-center">
    <Alert class="mb-6 border-pink-200 bg-pink-50 text-pink-700">
      <span slot="icon">
        <svg
          class="h-6 w-6 text-pink-600"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          viewBox="0 0 24 24"
        >
          <path
            d="M12 11c1.657 0 3-1.343 3-3S13.657 5 12 5 9 6.343 9 8s1.343 3 3 3zm0 2c-2.67 0-8 1.337-8 4v3h16v-3c0-2.663-5.33-4-8-4z"
          />
        </svg>
      </span>
      <span>
        <strong>Are you a Makeup Artist?</strong> Register now, showcase your portfolio, and get more
        clients from all over Indonesia.
      </span>
    </Alert>
    <Button
      href="/register"
      class="rounded-lg bg-pink-600 px-8 py-3 font-semibold text-white shadow hover:bg-pink-700"
    >
      Join as MUA
    </Button>
  </div>
</section>

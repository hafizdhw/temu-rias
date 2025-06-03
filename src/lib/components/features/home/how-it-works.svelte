<script lang="ts">
  import * as Alert from '$lib/components/ui/alert/index.js';

  export let howItWorks: {
    icon: string;
    title: string;
    desc: string;
  }[] = [];
</script>

<!-- How It Works Section (using Alert as alternative to Card) -->
<section class="bg-white py-20" id="how-it-works">
  <div class="mx-auto max-w-6xl px-4">
    <h2 class="mb-14 text-center text-3xl font-extrabold tracking-tight text-pink-700 drop-shadow">
      How It Works
    </h2>
    <div class="grid grid-cols-1 gap-10 md:grid-cols-3">
      {#each howItWorks as step, i}
        <Alert.Root
          class="flex flex-col items-center rounded-2xl border border-pink-200 bg-gradient-to-b from-pink-50 via-white to-white p-8 text-center shadow-md transition-transform hover:-translate-y-1 hover:shadow-xl"
        >
          <div
            class="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-pink-100 shadow ring-2 ring-pink-200"
          >
            {@html step.icon}
          </div>
          <Alert.Title class="mb-1 text-lg font-bold text-pink-700">
            {step.title}
          </Alert.Title>
          <Alert.Description>
            <p class="text-base text-gray-600">{step.desc}</p>
          </Alert.Description>
        </Alert.Root>
      {/each}
    </div>
  </div>
</section>

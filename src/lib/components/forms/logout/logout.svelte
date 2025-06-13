<script lang="ts">
  import { Button } from '$lib/components/ui/button';
</script>

<form method="POST" action="/logout" class="flex w-full justify-center">
  <Button
    type="submit"
    variant="outline"
    class="border-pink-600 text-pink-600 hover:border-pink-700 hover:bg-pink-50 focus:ring-2 focus:ring-pink-300"
  >
    Logout
  </Button>
</form>

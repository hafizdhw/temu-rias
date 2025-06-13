/**
 * How to use Card
 * 
 * Import the Card components and use them as shown below:
 * 
 * Example:
 * 
 * <script lang="ts">
 *  import * as Card from "$lib/components/ui/card/index.js";
 * </script>
 * 
 * <Card.Root>
 *  <Card.Header>
 *   <Card.Title>Card Title</Card.Title>
 *   <Card.Description>Card Description</Card.Description>
 *  </Card.Header>
 *  <Card.Content>
 *   <p>Card Content</p>
 *  </Card.Content>
 *  <Card.Footer>
 *   <p>Card Footer</p>
 *  </Card.Footer>
 * </Card.Root>
 * 
 */

// Example usage:
<script lang="ts">
 import * as Card from "$lib/components/ui/card/index.js";
</script>
 
<Card.Root>
 <Card.Header>
  <Card.Title>Card Title</Card.Title>
  <Card.Description>Card Description</Card.Description>
 </Card.Header>
 <Card.Content>
  <p>Card Content</p>
 </Card.Content>
 <Card.Footer>
  <p>Card Footer</p>
 </Card.Footer>
</Card.Root>

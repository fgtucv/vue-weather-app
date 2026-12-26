<script setup lang="ts">
defineProps<{ label: string }>()
</script>

<template>
  <section role="status" class="panel flex min-h-48 items-center justify-center gap-3 text-muted">
    <span aria-hidden="true" class="size-6 rounded-full border-3 border-ocean/15 border-t-ocean motion-safe:animate-spin" />
    <span class="font-semibold">{{ label }}…</span>
  </section>
</template>

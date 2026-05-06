<script setup lang="ts">
defineProps<{
  title: string
}>()
</script>

<template>
  <section class="group">
    <h3 class="group-title">{{ title }}</h3>
    <div class="group-body glass">
      <slot />
    </div>
  </section>
</template>

<style scoped>
.group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.group-title {
  font-size: 11px;
  font-weight: 600;
  color: var(--color-text-muted);
  text-transform: uppercase;
  letter-spacing: 1.2px;
  padding: 0 4px;
}

.group-body {
  padding: 4px 16px;
}
</style>

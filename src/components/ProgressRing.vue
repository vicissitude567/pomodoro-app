<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(defineProps<{
  progress: number     // 0–1
  size?: number
  strokeWidth?: number
  accent?: boolean     // true = accent color, false = break (green)
}>(), {
  size: 240,
  strokeWidth: 6,
  accent: true,
})

const CIRC = computed(() => 2 * Math.PI * ((props.size - props.strokeWidth) / 2))
const offset = computed(() => CIRC.value * (1 - Math.min(1, Math.max(0, props.progress))))
const cx = computed(() => props.size / 2)
const r = computed(() => (props.size - props.strokeWidth) / 2)
</script>

<template>
  <svg
    :width="size"
    :height="size"
    :viewBox="`0 0 ${size} ${size}`"
    class="progress-ring"
  >
    <circle
      :cx="cx"
      :cy="cx"
      :r="r"
      fill="none"
      :stroke="accent ? 'var(--color-ring-bg)' : 'var(--color-ring-bg)'"
      :stroke-width="strokeWidth"
    />
    <circle
      :cx="cx"
      :cy="cx"
      :r="r"
      fill="none"
      :stroke="accent ? 'var(--color-accent)' : 'var(--color-break)'"
      :stroke-width="strokeWidth"
      stroke-linecap="round"
      :stroke-dasharray="CIRC"
      :stroke-dashoffset="offset"
      class="ring-fg"
    />
  </svg>
</template>

<style scoped>
.progress-ring {
  transform: rotate(-90deg);
}

.ring-fg {
  transition: stroke-dashoffset 0.35s cubic-bezier(0.4, 0, 0.2, 1);
}
</style>

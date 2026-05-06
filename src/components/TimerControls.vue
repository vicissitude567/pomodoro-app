<script setup lang="ts">
import { useTimerStore } from '@/stores/timer'

const emit = defineEmits<{
  start: []
  reset: []
  skip: []
}>()

const timer = useTimerStore()
</script>

<template>
  <div class="controls">
    <button
      class="btn-primary"
      @click="emit('start')"
    >
      {{ timer.isRunning ? '暂停' : timer.remaining < timer.total ? '继续' : '开始' }}
    </button>

    <button
      class="btn-secondary"
      @click="emit('reset')"
      :disabled="timer.remaining === timer.total && !timer.isRunning"
    >
      重置
    </button>

    <button
      class="btn-ghost"
      @click="emit('skip')"
    >
      跳过
    </button>
  </div>
</template>

<style scoped>
.controls {
  display: flex;
  gap: 10px;
  justify-content: center;
}

.btn-primary {
  min-width: 100px;
  padding: 10px 24px;
  border-radius: var(--radius-lg);
  background: var(--color-accent);
  color: #fff;
  font-size: 14px;
  font-weight: 600;
  transition: background 0.15s, transform 0.1s;
}
.btn-primary:hover { background: var(--color-accent-hover); }
.btn-primary:active { transform: scale(0.97); }

.btn-secondary {
  min-width: 80px;
  padding: 10px 18px;
  border-radius: var(--radius-lg);
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  color: var(--color-text-secondary);
  font-size: 13px;
  font-weight: 500;
  transition: all 0.15s;
}
.btn-secondary:hover:not(:disabled) {
  background: var(--color-surface-hover);
  color: var(--color-text-primary);
}
.btn-secondary:disabled {
  opacity: 0.35;
  cursor: default;
}

.btn-ghost {
  min-width: 70px;
  padding: 10px 14px;
  border-radius: var(--radius-lg);
  color: var(--color-text-muted);
  font-size: 13px;
  transition: all 0.15s;
}
.btn-ghost:hover {
  color: var(--color-text-secondary);
  background: var(--color-border);
}
</style>

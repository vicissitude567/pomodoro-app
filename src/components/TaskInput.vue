<script setup lang="ts">
import { useTimerStore } from '@/stores/timer'

const timer = useTimerStore()
</script>

<template>
  <div class="task-input-wrap">
    <input
      type="text"
      class="task-field"
      v-model="timer.sessionTask"
      placeholder="添加任务备注..."
      maxlength="60"
      :disabled="timer.isRunning"
    />
    <span v-if="timer.sessionTask" class="char-count">
      {{ timer.sessionTask.length }}/60
    </span>
  </div>
</template>

<style scoped>
.task-input-wrap {
  position: relative;
  width: 100%;
}

.task-field {
  width: 100%;
  padding: 10px 14px;
  border-radius: var(--radius-md);
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  color: var(--color-text-primary);
  font-size: 13px;
  transition: border-color 0.15s;
}
.task-field::placeholder {
  color: var(--color-text-muted);
}
.task-field:focus {
  border-color: var(--color-accent);
}
.task-field:disabled {
  opacity: 0.5;
  cursor: default;
}

.char-count {
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  font-size: 10px;
  color: var(--color-text-muted);
}
</style>

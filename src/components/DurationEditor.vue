<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  modelValue: number   // total seconds
  label: string
  min?: number         // min minutes
  max?: number         // max minutes
}>()

const emit = defineEmits<{
  'update:modelValue': [value: number]
}>()

const minutes = computed({
  get: () => Math.round(props.modelValue / 60),
  set: (v) => {
    const clamped = Math.max(props.min ?? 1, Math.min(props.max ?? 120, v))
    emit('update:modelValue', clamped * 60)
  },
})
</script>

<template>
  <div class="editor">
    <label class="label">{{ label }}</label>
    <div class="input-group">
      <button
        class="stepper"
        @click="minutes = minutes - 1"
        :disabled="minutes <= (min ?? 1)"
      >−</button>
      <input
        type="number"
        class="value"
        v-model.number="minutes"
        :min="min ?? 1"
        :max="max ?? 120"
      />
      <span class="unit">分钟</span>
      <button
        class="stepper"
        @click="minutes = minutes + 1"
        :disabled="minutes >= (max ?? 120)"
      >+</button>
    </div>
  </div>
</template>

<style scoped>
.editor {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 0;
}

.label {
  font-size: 14px;
  color: var(--color-text-secondary);
  font-weight: 500;
}

.input-group {
  display: flex;
  align-items: center;
  gap: 6px;
}

.stepper {
  width: 28px;
  height: 28px;
  border-radius: var(--radius-sm);
  background: var(--color-ring-bg);
  color: var(--color-text-secondary);
  font-size: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.15s;
}
.stepper:hover:not(:disabled) {
  background: var(--color-border);
  color: var(--color-text-primary);
}
.stepper:disabled {
  opacity: 0.3;
  cursor: default;
}

.value {
  width: 44px;
  padding: 4px 6px;
  text-align: center;
  font-size: 14px;
  font-weight: 600;
  color: var(--color-text-primary);
  background: var(--color-ring-bg);
  border-radius: var(--radius-sm);
  -moz-appearance: textfield;
}
.value::-webkit-outer-spin-button,
.value::-webkit-inner-spin-button {
  -webkit-appearance: none;
}

.unit {
  font-size: 12px;
  color: var(--color-text-muted);
}
</style>

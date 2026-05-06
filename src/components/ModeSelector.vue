<script setup lang="ts">
import type { TimerMode } from '@/types'
import { useTimerStore } from '@/stores/timer'
import { useSettingsStore } from '@/stores/settings'
import { formatTime } from '@/utils/format'

const timer = useTimerStore()
const settings = useSettingsStore()

const modes: { key: TimerMode; label: string }[] = [
  { key: 'work', label: '专注' },
  { key: 'short', label: '短休' },
  { key: 'long', label: '长休' },
]

function select(mode: TimerMode) {
  if (timer.isRunning) return // Don't allow switching while running
  timer.setMode(mode)
  timer.applyDurations(
    settings.workDuration,
    settings.shortDuration,
    settings.longDuration,
  )
}

function displayTotal(mode: TimerMode): string {
  const map: Record<TimerMode, number> = {
    work: settings.workDuration,
    short: settings.shortDuration,
    long: settings.longDuration,
  }
  return formatTime(map[mode])
}
</script>

<template>
  <div class="mode-selector">
    <button
      v-for="m in modes"
      :key="m.key"
      :class="['mode-tab', { active: timer.mode === m.key }]"
      :disabled="timer.isRunning"
      @click="select(m.key)"
    >
      <span class="mode-label">{{ m.label }}</span>
      <span class="mode-time">{{ displayTotal(m.key) }}</span>
    </button>
  </div>
</template>

<style scoped>
.mode-selector {
  display: flex;
  gap: 4px;
  padding: 3px;
  border-radius: var(--radius-md);
  background: var(--color-ring-bg);
}

.mode-tab {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  padding: 8px 6px;
  border-radius: 12px;
  color: var(--color-text-muted);
  transition: all 0.2s;
}
.mode-tab:hover:not(:disabled) {
  color: var(--color-text-secondary);
}
.mode-tab:disabled {
  cursor: default;
}

.mode-tab.active {
  background: var(--color-surface);
  box-shadow: 0 1px 3px var(--color-shadow);
}

.mode-tab.active .mode-label {
  color: var(--color-accent);
  font-weight: 600;
}
.mode-tab.active .mode-time {
  color: var(--color-text-secondary);
}

.mode-label {
  font-size: 12px;
  letter-spacing: 0.5px;
}
.mode-time {
  font-size: 11px;
  font-family: var(--font-mono);
}
</style>

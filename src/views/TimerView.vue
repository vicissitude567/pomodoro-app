<script setup lang="ts">
import { useTimerStore } from '@/stores/timer'
import { useTimer } from '@/composables/useTimer'
import { formatTime } from '@/utils/format'
import ProgressRing from '@/components/ProgressRing.vue'
import TimerControls from '@/components/TimerControls.vue'
import ModeSelector from '@/components/ModeSelector.vue'
import TaskInput from '@/components/TaskInput.vue'

const timer = useTimerStore()
const { start, reset, skip } = useTimer()

const isBreak = () => timer.mode !== 'work'
</script>

<template>
  <div class="timer-view">
    <!-- Navigation -->
    <nav class="nav-bar">
      <span class="app-title">番茄钟</span>
      <div class="nav-links">
        <router-link to="/" class="nav-link">计时</router-link>
        <router-link to="/statistics" class="nav-link">统计</router-link>
        <router-link to="/settings" class="nav-link">设置</router-link>
      </div>
    </nav>

    <!-- Timer area -->
    <div class="timer-area">
      <div class="ring-wrap">
        <ProgressRing
          :progress="timer.progress"
          :size="240"
          :stroke-width="6"
          :accent="!isBreak()"
        />
        <div class="time-overlay">
          <span class="time-text">{{ formatTime(timer.remaining) }}</span>
          <span class="phase-label">{{ timer.modeLabel }}</span>
        </div>
      </div>
    </div>

    <!-- Mode selector -->
    <div class="section">
      <ModeSelector />
    </div>

    <!-- Task input -->
    <div class="section">
      <TaskInput />
    </div>

    <!-- Controls -->
    <div class="section">
      <TimerControls @start="start" @reset="reset" @skip="skip" />
    </div>

    <!-- Pomodoro counter -->
    <div class="counter-row">
      <span class="counter-badge">
        完成 <strong>{{ timer.pomodoroCount }}</strong> 个番茄
      </span>
    </div>
  </div>
</template>

<style scoped>
.timer-view {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 0 20px 20px;
  gap: 14px;
  overflow-y: auto;
}

.app-title {
  font-size: 14px;
  font-weight: 600;
  color: var(--color-text-primary);
  letter-spacing: 0.5px;
}

.nav-links {
  display: flex;
  gap: 4px;
}

.timer-area {
  display: flex;
  justify-content: center;
  padding: 8px 0;
}

.ring-wrap {
  position: relative;
  display: inline-flex;
}

.time-overlay {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;
}

.time-text {
  font-size: 48px;
  font-weight: 700;
  font-family: var(--font-mono);
  font-variant-numeric: tabular-nums;
  color: var(--color-text-primary);
  letter-spacing: -1px;
}

.phase-label {
  font-size: 12px;
  font-weight: 500;
  color: var(--color-text-muted);
  letter-spacing: 2px;
  text-transform: uppercase;
}

.section {
  width: 100%;
  max-width: 280px;
}

.counter-row {
  margin-top: auto;
  padding: 8px 0;
}

.counter-badge {
  font-size: 12px;
  color: var(--color-text-muted);
}
.counter-badge strong {
  color: var(--color-accent);
  font-weight: 700;
}
</style>

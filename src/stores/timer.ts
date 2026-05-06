import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { TimerMode } from '@/types'
import { DEFAULT_WORK, DEFAULT_SHORT, DEFAULT_LONG } from '@/types'

export const useTimerStore = defineStore('timer', () => {
  // --- State ---
  const mode = ref<TimerMode>('work')
  const remaining = ref(DEFAULT_WORK)
  const total = ref(DEFAULT_WORK)
  const isRunning = ref(false)
  const pomodoroCount = ref(0)
  const cycleCount = ref(1)            // current work count in this cycle (1-indexed)
  const sessionTask = ref('')
  const startedAt = ref<number | null>(null)  // timestamp when current session started

  // --- Getters ---
  const progress = computed(() => {
    if (total.value === 0) return 0
    return 1 - remaining.value / total.value
  })

  const modeLabel = computed(() => {
    const labels: Record<TimerMode, string> = { work: '专注', short: '短休', long: '长休' }
    return labels[mode.value]
  })

  // --- Actions ---
  function setMode(m: TimerMode) {
    pause()
    mode.value = m
    const durations: Record<TimerMode, number> = {
      work: DEFAULT_WORK,
      short: DEFAULT_SHORT,
      long: DEFAULT_LONG,
    }
    remaining.value = durations[m]
    total.value = durations[m]
  }

  function start() {
    if (remaining.value <= 0) return
    isRunning.value = true
    if (!startedAt.value) {
      startedAt.value = Date.now()
    }
  }

  function pause() {
    isRunning.value = false
    startedAt.value = null
  }

  function reset() {
    pause()
    remaining.value = total.value
  }

  /** Skip current phase — move to the next logical phase */
  function skip() {
    pause()
    if (mode.value === 'work') {
      pomodoroCount.value++
      if (cycleCount.value % 4 === 0) {
        setMode('long')
      } else {
        setMode('short')
      }
    } else {
      // Rest -> Work
      cycleCount.value++
      setMode('work')
    }
  }

  /** Called every second by the timer composable */
  function tick() {
    if (!isRunning.value || remaining.value <= 0) return
    remaining.value--
    if (remaining.value <= 0) {
      completeSession()
    }
  }

  /** Handle session completion */
  function completeSession() {
    pause()
    if (mode.value === 'work') {
      pomodoroCount.value++
    }
  }

  /** Advance to the next phase based on cycle rules */
  function advancePhase(longInterval: number) {
    if (mode.value === 'work') {
      if (pomodoroCount.value % longInterval === 0 && pomodoroCount.value > 0) {
        setMode('long')
      } else {
        setMode('short')
      }
    } else {
      cycleCount.value++
      setMode('work')
    }
  }

  /** Apply custom durations from settings */
  function applyDurations(work: number, short: number, long: number) {
    const durations: Record<TimerMode, number> = { work, short, long }
    total.value = durations[mode.value]
    if (!isRunning.value) {
      remaining.value = durations[mode.value]
    }
  }

  return {
    mode, remaining, total, isRunning, pomodoroCount, cycleCount,
    sessionTask, startedAt, progress, modeLabel,
    setMode, start, pause, reset, skip, tick, completeSession,
    advancePhase, applyDurations,
  }
})

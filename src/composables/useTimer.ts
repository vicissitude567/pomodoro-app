import { ref, onUnmounted } from 'vue'
import { useTimerStore } from '@/stores/timer'
import { useSettingsStore } from '@/stores/settings'
import { useStatisticsStore } from '@/stores/statistics'
import { today } from '@/utils/format'
import { useSound } from './useSound'

/**
 * Core timer engine.
 * Manages the setInterval tick, visibility-change time compensation,
 * and session lifecycle (start → complete → advance → next phase).
 */
export function useTimer() {
  const timer = useTimerStore()
  const settings = useSettingsStore()
  const stats = useStatisticsStore()
  const { play } = useSound()

  let intervalId: ReturnType<typeof setInterval> | null = null
  let hiddenAt: number | null = null
  const tickInterval = ref(1000)

  function clear() {
    if (intervalId !== null) {
      clearInterval(intervalId)
      intervalId = null
    }
  }

  function tick() {
    if (timer.remaining <= 0) return
    timer.tick()

    if (timer.remaining <= 0) {
      handleComplete()
    }
  }

  function handleComplete() {
    clear()
    timer.completeSession()

    // Record session for statistics
    if (timer.mode === 'work') {
      stats.addRecord({
        date: today(),
        mode: 'work',
        duration: timer.total - timer.remaining,
        task: timer.sessionTask,
        timestamp: Date.now(),
      })
    } else {
      stats.addRecord({
        date: today(),
        mode: timer.mode,
        duration: timer.total - timer.remaining,
        task: '',
        timestamp: Date.now(),
      })
    }

    // Sound notification
    if (settings.soundEnabled) {
      play(timer.mode)
    }

    // System notification (via Tauri if available, or fallback)
    notifySystem()

    // Advance phase
    timer.advancePhase(settings.longInterval)

    // Apply custom durations from settings for the new mode
    timer.applyDurations(
      settings.workDuration,
      settings.shortDuration,
      settings.longDuration,
    )

    // Auto-start next phase
    const shouldAutoStart =
      (timer.mode === 'work' && settings.autoStartWork) ||
      (timer.mode !== 'work' && settings.autoStartBreak)

    if (shouldAutoStart) {
      timer.start()
      startInterval()
    }
  }

  function notifySystem() {
    const title = timer.mode === 'work' ? '时间到！' : '休息结束'
    const body = timer.mode === 'work'
      ? '专注时间结束，休息一下吧 ☕'
      : '休息结束，继续加油！'

    // Try Tauri notification
    try {
      // Dynamic import to avoid build issues when not in Tauri
      import('@tauri-apps/api/core').then(({ invoke }) => {
        invoke('send_notification', { title, body }).catch(() => {
          // Fallback: browser Notification API
          browserNotify(title, body)
        })
      }).catch(() => browserNotify(title, body))
    } catch {
      browserNotify(title, body)
    }
  }

  function browserNotify(title: string, body: string) {
    if (!('Notification' in window)) return
    if (Notification.permission === 'granted') {
      new Notification(title, { body, icon: '' })
    }
  }

  function startInterval() {
    clear()
    intervalId = setInterval(tick, tickInterval.value)
  }

  function handleVisibilityChange() {
    if (document.hidden) {
      hiddenAt = Date.now()
    } else if (hiddenAt !== null && timer.isRunning) {
      // Compensate for time spent hidden
      const elapsed = Math.floor((Date.now() - hiddenAt) / 1000)
      if (elapsed > 0) {
        const compensated = Math.max(0, timer.remaining - elapsed)
        if (compensated <= 0) {
          timer.remaining = 0
          handleComplete()
        } else {
          timer.remaining = compensated
        }
      }
      hiddenAt = null
    }
  }

  function start() {
    if (timer.isRunning) {
      // Pause
      timer.pause()
      clear()
    } else {
      if (timer.remaining <= 0) {
        timer.reset()
      }
      // Request notification permission
      if ('Notification' in window && Notification.permission === 'default') {
        Notification.requestPermission()
      }
      timer.start()
      startInterval()
    }
  }

  function reset() {
    clear()
    timer.reset()
  }

  function skip() {
    clear()
    // Record current session as incomplete
    timer.skip()
    timer.applyDurations(
      settings.workDuration,
      settings.shortDuration,
      settings.longDuration,
    )
  }

  // Setup visibility listener
  if (typeof document !== 'undefined') {
    document.addEventListener('visibilitychange', handleVisibilityChange)
  }

  // Expose global functions for tray menu
  if (typeof window !== 'undefined') {
    ;(window as any).__pomodoro_start = () => { if (!timer.isRunning) start() }
    ;(window as any).__pomodoro_pause = () => { if (timer.isRunning) start() }
    ;(window as any).__pomodoro_reset = () => reset()
  }

  onUnmounted(() => {
    clear()
    if (typeof document !== 'undefined') {
      document.removeEventListener('visibilitychange', handleVisibilityChange)
    }
  })

  return { start, reset, skip }
}

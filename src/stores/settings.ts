import { defineStore } from 'pinia'
import { ref, watch } from 'vue'
import type { UserSettings } from '@/types'
import { DEFAULT_WORK, DEFAULT_SHORT, DEFAULT_LONG, DEFAULT_LONG_INTERVAL } from '@/types'
import { loadJSON, saveJSON } from '@/utils/storage'

const SETTINGS_KEY = 'pomodoro-settings'

function defaults(): UserSettings {
  return {
    workDuration: DEFAULT_WORK,
    shortDuration: DEFAULT_SHORT,
    longDuration: DEFAULT_LONG,
    longInterval: DEFAULT_LONG_INTERVAL,
    theme: 'system',
    soundEnabled: true,
    autoStartBreak: false,
    autoStartWork: false,
    alwaysOnTop: false,
  }
}

export const useSettingsStore = defineStore('settings', () => {
  const saved = loadJSON<UserSettings>(SETTINGS_KEY, defaults())

  const workDuration = ref(saved.workDuration)
  const shortDuration = ref(saved.shortDuration)
  const longDuration = ref(saved.longDuration)
  const longInterval = ref(saved.longInterval)
  const theme = ref(saved.theme)
  const soundEnabled = ref(saved.soundEnabled)
  const autoStartBreak = ref(saved.autoStartBreak)
  const autoStartWork = ref(saved.autoStartWork)
  const alwaysOnTop = ref(saved.alwaysOnTop)

  function toJSON(): UserSettings {
    return {
      workDuration: workDuration.value,
      shortDuration: shortDuration.value,
      longDuration: longDuration.value,
      longInterval: longInterval.value,
      theme: theme.value,
      soundEnabled: soundEnabled.value,
      autoStartBreak: autoStartBreak.value,
      autoStartWork: autoStartWork.value,
      alwaysOnTop: alwaysOnTop.value,
    }
  }

  function persist() {
    saveJSON(SETTINGS_KEY, toJSON())
  }

  // Auto-persist on any change
  watch(
    [workDuration, shortDuration, longDuration, longInterval, theme, soundEnabled, autoStartBreak, autoStartWork, alwaysOnTop],
    persist,
    { deep: false }
  )

  function resetDefaults() {
    const d = defaults()
    workDuration.value = d.workDuration
    shortDuration.value = d.shortDuration
    longDuration.value = d.longDuration
    longInterval.value = d.longInterval
    theme.value = d.theme
    soundEnabled.value = d.soundEnabled
    autoStartBreak.value = d.autoStartBreak
    autoStartWork.value = d.autoStartWork
    alwaysOnTop.value = d.alwaysOnTop
  }

  return {
    workDuration, shortDuration, longDuration, longInterval,
    theme, soundEnabled, autoStartBreak, autoStartWork, alwaysOnTop,
    resetDefaults, persist, toJSON,
  }
})

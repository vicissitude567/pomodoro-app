import { watch, onMounted } from 'vue'
import { useSettingsStore } from '@/stores/settings'

/**
 * Theme manager: applies data-theme attribute to <html>,
 * watches system preference changes, and syncs with settings store.
 */
export function useTheme() {
  const settings = useSettingsStore()

  function apply(theme: 'light' | 'dark' | 'system') {
    let resolved: 'light' | 'dark'
    if (theme === 'system') {
      resolved = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
    } else {
      resolved = theme
    }
    document.documentElement.setAttribute('data-theme', resolved)
  }

  // Apply on settings change
  watch(() => settings.theme, (t) => apply(t))

  // Apply on system preference change (when set to 'system')
  const mq = window.matchMedia('(prefers-color-scheme: dark)')
  mq.addEventListener('change', () => {
    if (settings.theme === 'system') {
      apply('system')
    }
  })

  onMounted(() => {
    apply(settings.theme)
  })

  return {
    apply,
  }
}

/**
 * Type-safe localStorage wrapper with JSON serialization.
 * Falls back gracefully when localStorage is unavailable (SSR / Tauri constraints).
 */

const STORAGE_AVAILABLE = (() => {
  try {
    const key = '__storage_test__'
    localStorage.setItem(key, key)
    localStorage.removeItem(key)
    return true
  } catch {
    return false
  }
})()

export function loadJSON<T>(key: string, fallback: T): T {
  if (!STORAGE_AVAILABLE) return fallback
  try {
    const raw = localStorage.getItem(key)
    if (raw === null) return fallback
    return JSON.parse(raw) as T
  } catch {
    return fallback
  }
}

export function saveJSON<T>(key: string, value: T): void {
  if (!STORAGE_AVAILABLE) return
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // Storage full or unavailable — silently ignore
  }
}

export function removeKey(key: string): void {
  if (!STORAGE_AVAILABLE) return
  try {
    localStorage.removeItem(key)
  } catch {
    // ignore
  }
}

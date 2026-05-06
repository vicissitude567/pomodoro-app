/**
 * Format seconds to mm:ss display string
 */
export function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60)
  const s = seconds % 60
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}

/**
 * Format seconds to human-readable duration (e.g. "25min")
 */
export function formatDuration(seconds: number): string {
  const m = Math.round(seconds / 60)
  if (m >= 60) {
    const h = Math.floor(m / 60)
    const rm = m % 60
    return rm > 0 ? `${h}h ${rm}m` : `${h}h`
  }
  return `${m}min`
}

/**
 * Format total seconds to hours + minutes string
 */
export function formatTotalFocus(seconds: number): string {
  const h = Math.floor(seconds / 3600)
  const m = Math.floor((seconds % 3600) / 60)
  if (h > 0) return `${h} 小时 ${m} 分钟`
  return `${m} 分钟`
}

/**
 * Get today's date string YYYY-MM-DD
 */
export function today(): string {
  return new Date().toISOString().slice(0, 10)
}

/**
 * Format a Unix ms timestamp to HH:MM
 */
export function formatTimestamp(ms: number): string {
  const d = new Date(ms)
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`
}

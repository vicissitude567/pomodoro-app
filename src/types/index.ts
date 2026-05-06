/** Timer mode */
export type TimerMode = 'work' | 'short' | 'long'

/** A single pomodoro session record */
export interface SessionRecord {
  date: string       // YYYY-MM-DD
  mode: TimerMode
  duration: number   // actual seconds completed
  task: string       // task note
  timestamp: number  // Unix ms
}

/** Daily statistics aggregate */
export interface DailyStats {
  date: string
  pomodoroCount: number
  totalFocusSeconds: number
  records: SessionRecord[]
}

/** User settings persisted to localStorage */
export interface UserSettings {
  workDuration: number      // seconds, default 25*60
  shortDuration: number     // seconds, default 5*60
  longDuration: number      // seconds, default 15*60
  longInterval: number      // work sessions before long break, default 4
  theme: 'light' | 'dark' | 'system'
  soundEnabled: boolean
  autoStartBreak: boolean
  autoStartWork: boolean
  alwaysOnTop: boolean
}

/** Default durations in seconds */
export const DEFAULT_WORK = 25 * 60
export const DEFAULT_SHORT = 5 * 60
export const DEFAULT_LONG = 15 * 60
export const DEFAULT_LONG_INTERVAL = 4

import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { SessionRecord, DailyStats } from '@/types'
import { today } from '@/utils/format'
import { loadJSON, saveJSON } from '@/utils/storage'

const RECORDS_KEY = 'pomodoro-records'

export const useStatisticsStore = defineStore('statistics', () => {
  const records = ref<SessionRecord[]>(loadJSON<SessionRecord[]>(RECORDS_KEY, []))

  function persist() {
    saveJSON(RECORDS_KEY, records.value)
  }

  /** Add a completed session record */
  function addRecord(record: SessionRecord) {
    records.value.push(record)
    persist()
  }

  /** Get today's stats */
  const todayStats = computed<DailyStats>(() => {
    const d = today()
    const todayRecords = records.value.filter(r => r.date === d)
    return {
      date: d,
      pomodoroCount: todayRecords.filter(r => r.mode === 'work').length,
      totalFocusSeconds: todayRecords
        .filter(r => r.mode === 'work')
        .reduce((sum, r) => sum + r.duration, 0),
      records: todayRecords,
    }
  })

  /** Get stats for the last 7 days */
  const weeklyStats = computed<DailyStats[]>(() => {
    const result: DailyStats[] = []
    for (let i = 6; i >= 0; i--) {
      const d = new Date()
      d.setDate(d.getDate() - i)
      const dateStr = d.toISOString().slice(0, 10)
      const dayRecords = records.value.filter(r => r.date === dateStr)
      result.push({
        date: dateStr,
        pomodoroCount: dayRecords.filter(r => r.mode === 'work').length,
        totalFocusSeconds: dayRecords
          .filter(r => r.mode === 'work')
          .reduce((sum, r) => sum + r.duration, 0),
        records: dayRecords,
      })
    }
    return result
  })

  /** Total all-time focus seconds */
  const totalFocusSeconds = computed(() =>
    records.value
      .filter(r => r.mode === 'work')
      .reduce((sum, r) => sum + r.duration, 0)
  )

  /** Total all-time pomodoro count */
  const totalPomodoros = computed(() =>
    records.value.filter(r => r.mode === 'work').length
  )

  return {
    records,
    addRecord,
    todayStats,
    weeklyStats,
    totalFocusSeconds,
    totalPomodoros,
    persist,
  }
})

<script setup lang="ts">
import { computed } from 'vue'
import { useStatisticsStore } from '@/stores/statistics'
import { formatTime, formatDuration, formatTimestamp } from '@/utils/format'
import StatsCards from '@/components/StatsCards.vue'

const stats = useStatisticsStore()

const recentSessions = computed(() => {
  return [...stats.records].reverse().slice(0, 20)
})

const weekBars = computed(() => {
  const max = Math.max(1, ...stats.weeklyStats.map(d => d.totalFocusSeconds))
  return stats.weeklyStats.map(d => ({
    ...d,
    pct: (d.totalFocusSeconds / max) * 100,
    day: d.date.slice(5), // MM-DD
  }))
})

const modeLabel = (m: string) => m === 'work' ? '专注' : m === 'short' ? '短休' : '长休'
</script>

<template>
  <div class="stats-view">
    <nav class="nav-bar">
      <span class="app-title">统计</span>
      <div class="nav-links">
        <router-link to="/" class="nav-link">← 返回</router-link>
      </div>
    </nav>

    <div class="page">
      <!-- Summary cards -->
      <StatsCards />

      <!-- Weekly chart -->
      <section class="chart-section glass">
        <h3 class="section-title">近 7 天专注趋势</h3>
        <div class="bar-chart">
          <div v-for="bar in weekBars" :key="bar.date" class="bar-col">
            <div class="bar-track">
              <div
                class="bar-fill"
                :style="{ height: bar.pct + '%' }"
              />
            </div>
            <span class="bar-label">{{ bar.day }}</span>
          </div>
        </div>
        <div class="chart-summary">
          <span>本周累计 {{ stats.weeklyStats.reduce((s, d) => s + d.totalFocusSeconds, 0) > 0 ? formatDuration(stats.weeklyStats.reduce((s, d) => s + d.totalFocusSeconds, 0)) : '—' }}</span>
          <span>完成 {{ stats.weeklyStats.reduce((s, d) => s + d.pomodoroCount, 0) }} 个番茄</span>
        </div>
      </section>

      <!-- Recent sessions -->
      <section v-if="recentSessions.length > 0" class="recent-section glass">
        <h3 class="section-title">最近记录</h3>
        <div class="session-list">
          <div
            v-for="(r, i) in recentSessions"
            :key="i"
            class="session-row"
          >
            <span class="session-mode" :class="r.mode">{{ modeLabel(r.mode) }}</span>
            <span class="session-task">{{ r.task || '—' }}</span>
            <span class="session-time">{{ formatTimestamp(r.timestamp) }}</span>
            <span class="session-dur">{{ formatTime(r.duration) }}</span>
          </div>
        </div>
      </section>

      <div v-else class="empty glass">
        <p>暂无记录</p>
        <p class="sub">完成一个番茄后将在此显示统计</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.stats-view {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.section-title {
  font-size: 11px;
  font-weight: 600;
  color: var(--color-text-muted);
  text-transform: uppercase;
  letter-spacing: 1.2px;
  margin-bottom: 12px;
}

/* Bar chart */
.chart-section {
  padding: 16px;
}
.bar-chart {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  height: 100px;
  gap: 4px;
}
.bar-col {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  height: 100%;
}
.bar-track {
  flex: 1;
  width: 100%;
  max-width: 28px;
  background: var(--color-ring-bg);
  border-radius: 4px 4px 0 0;
  position: relative;
  overflow: hidden;
}
.bar-fill {
  position: absolute;
  bottom: 0;
  width: 100%;
  background: var(--color-accent);
  border-radius: 4px;
  min-height: 1px;
  transition: height 0.4s ease;
}
.bar-label {
  font-size: 9px;
  color: var(--color-text-muted);
  font-family: var(--font-mono);
}

.chart-summary {
  display: flex;
  justify-content: space-between;
  margin-top: 10px;
  font-size: 11px;
  color: var(--color-text-muted);
}

/* Session list */
.recent-section {
  padding: 16px;
}
.session-list {
  display: flex;
  flex-direction: column;
  max-height: 260px;
  overflow-y: auto;
}
.session-row {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 0;
  font-size: 12px;
}
.session-row + .session-row {
  border-top: 1px solid var(--color-border);
}
.session-mode {
  padding: 2px 6px;
  border-radius: 4px;
  font-size: 10px;
  font-weight: 600;
  min-width: 32px;
  text-align: center;
}
.session-mode.work { background: var(--color-accent-soft); color: var(--color-accent); }
.session-mode.short { background: var(--color-break-soft); color: var(--color-break); }
.session-mode.long { background: var(--color-break-soft); color: var(--color-break); }

.session-task {
  flex: 1;
  color: var(--color-text-secondary);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.session-time {
  color: var(--color-text-muted);
  font-family: var(--font-mono);
  font-size: 11px;
}
.session-dur {
  color: var(--color-text-muted);
  font-family: var(--font-mono);
  font-size: 11px;
  min-width: 36px;
  text-align: right;
}

.empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 40px 20px;
  gap: 6px;
  color: var(--color-text-secondary);
  font-size: 14px;
}
.empty .sub {
  font-size: 12px;
  color: var(--color-text-muted);
}
</style>

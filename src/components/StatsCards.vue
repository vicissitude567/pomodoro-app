<script setup lang="ts">
import { computed } from 'vue'
import { useStatisticsStore } from '@/stores/statistics'
import { formatTotalFocus } from '@/utils/format'

const stats = useStatisticsStore()

const cards = computed(() => [
  {
    label: '今日番茄',
    value: String(stats.todayStats.pomodoroCount),
    unit: '个',
  },
  {
    label: '今日专注',
    value: formatTotalFocus(stats.todayStats.totalFocusSeconds),
    unit: '',
  },
  {
    label: '累计番茄',
    value: String(stats.totalPomodoros),
    unit: '个',
  },
  {
    label: '累计专注',
    value: formatTotalFocus(stats.totalFocusSeconds),
    unit: '',
  },
])
</script>

<template>
  <div class="cards">
    <div v-for="card in cards" :key="card.label" class="card glass">
      <span class="card-value">{{ card.value }}</span>
      <span v-if="card.unit" class="card-unit">{{ card.unit }}</span>
      <span class="card-label">{{ card.label }}</span>
    </div>
  </div>
</template>

<style scoped>
.cards {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}

.card {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 16px 10px;
  gap: 4px;
}

.card-value {
  font-size: 28px;
  font-weight: 700;
  font-family: var(--font-mono);
  color: var(--color-text-primary);
}

.card-unit {
  font-size: 12px;
  color: var(--color-text-muted);
  margin-top: -4px;
  margin-bottom: 4px;
}

.card-label {
  font-size: 11px;
  color: var(--color-text-muted);
  letter-spacing: 0.5px;
}
</style>

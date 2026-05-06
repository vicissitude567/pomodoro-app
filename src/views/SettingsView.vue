<script setup lang="ts">
import { useSettingsStore } from '@/stores/settings'
import { useTheme } from '@/composables/useTheme'
import DurationEditor from '@/components/DurationEditor.vue'
import SettingsGroup from '@/components/SettingsGroup.vue'

const settings = useSettingsStore()
const { apply } = useTheme()

function onThemeChange(e: Event) {
  const v = (e.target as HTMLSelectElement).value as 'light' | 'dark' | 'system'
  settings.theme = v
  apply(v)
}
</script>

<template>
  <div class="settings-view">
    <nav class="nav-bar">
      <span class="app-title">设置</span>
      <div class="nav-links">
        <router-link to="/" class="nav-link">← 返回</router-link>
      </div>
    </nav>

    <div class="page">
      <SettingsGroup title="时长设置">
        <DurationEditor
          v-model="settings.workDuration"
          label="专注时长"
          :min="1"
          :max="120"
        />
        <DurationEditor
          v-model="settings.shortDuration"
          label="短休息"
          :min="1"
          :max="30"
        />
        <DurationEditor
          v-model="settings.longDuration"
          label="长休息"
          :min="1"
          :max="60"
        />
      </SettingsGroup>

      <SettingsGroup title="循环设置">
        <div class="row">
          <span class="label">长休息间隔</span>
          <div class="input-group">
            <input
              type="number"
              class="num-input"
              v-model.number="settings.longInterval"
              min="1"
              max="10"
            />
            <span class="unit">轮</span>
          </div>
        </div>
      </SettingsGroup>

      <SettingsGroup title="外观">
        <div class="row">
          <span class="label">主题</span>
          <select
            class="select"
            :value="settings.theme"
            @change="onThemeChange"
          >
            <option value="system">跟随系统</option>
            <option value="light">浅色</option>
            <option value="dark">深色</option>
          </select>
        </div>
      </SettingsGroup>

      <SettingsGroup title="行为">
        <div class="row">
          <span class="label">音效提醒</span>
          <button
            :class="['toggle', { on: settings.soundEnabled }]"
            @click="settings.soundEnabled = !settings.soundEnabled"
          >
            <span class="toggle-knob" />
          </button>
        </div>
        <div class="row">
          <span class="label">休息后自动开始专注</span>
          <button
            :class="['toggle', { on: settings.autoStartWork }]"
            @click="settings.autoStartWork = !settings.autoStartWork"
          >
            <span class="toggle-knob" />
          </button>
        </div>
        <div class="row">
          <span class="label">专注后自动开始休息</span>
          <button
            :class="['toggle', { on: settings.autoStartBreak }]"
            @click="settings.autoStartBreak = !settings.autoStartBreak"
          >
            <span class="toggle-knob" />
          </button>
        </div>
        <div class="row">
          <span class="label">窗口置顶</span>
          <button
            :class="['toggle', { on: settings.alwaysOnTop }]"
            @click="settings.alwaysOnTop = !settings.alwaysOnTop"
          >
            <span class="toggle-knob" />
          </button>
        </div>
      </SettingsGroup>

      <div class="reset-area">
        <button class="btn-reset" @click="settings.resetDefaults()">
          恢复默认设置
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.settings-view {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 0;
}
.row + .row {
  border-top: 1px solid var(--color-border);
}

.label {
  font-size: 14px;
  color: var(--color-text-secondary);
}

.unit {
  font-size: 12px;
  color: var(--color-text-muted);
}

.num-input {
  width: 44px;
  padding: 4px 6px;
  text-align: center;
  font-size: 14px;
  font-weight: 600;
  color: var(--color-text-primary);
  background: var(--color-ring-bg);
  border-radius: var(--radius-sm);
  -moz-appearance: textfield;
}
.num-input::-webkit-outer-spin-button,
.num-input::-webkit-inner-spin-button {
  -webkit-appearance: none;
}

.input-group {
  display: flex;
  align-items: center;
  gap: 6px;
}

.select {
  padding: 6px 10px;
  border-radius: var(--radius-sm);
  background: var(--color-ring-bg);
  color: var(--color-text-primary);
  border: none;
  font-size: 13px;
  cursor: pointer;
  outline: none;
}

/* Toggle switch */
.toggle {
  position: relative;
  width: 40px;
  height: 22px;
  border-radius: 11px;
  background: var(--color-ring-bg);
  transition: background 0.2s;
}
.toggle.on {
  background: var(--color-accent);
}
.toggle-knob {
  position: absolute;
  top: 2px;
  left: 2px;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: #fff;
  transition: transform 0.2s;
  box-shadow: 0 1px 2px rgba(0,0,0,0.15);
}
.toggle.on .toggle-knob {
  transform: translateX(18px);
}

.reset-area {
  display: flex;
  justify-content: center;
  padding: 20px 0;
}

.btn-reset {
  padding: 8px 20px;
  border-radius: var(--radius-lg);
  font-size: 13px;
  color: var(--color-text-muted);
  border: 1px solid var(--color-border);
  transition: all 0.15s;
}
.btn-reset:hover {
  color: var(--color-accent);
  border-color: var(--color-accent);
}
</style>

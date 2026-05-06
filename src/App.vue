<script setup lang="ts">
import { useTheme } from '@/composables/useTheme'

// Initialize theme on mount
useTheme()
</script>

<template>
  <router-view />
</template>

<style>
#app {
  width: 100%;
  height: 100vh;
  display: flex;
  flex-direction: column;
}
</style>

<template>
  <div class="scroll-progress" id="scrollProgress"></div>
  <div class="cursor-dot"></div>
  <div class="cursor-outline"></div>
  <button class="theme-toggle" @click="toggleTheme">
    <i class="fas" :class="isDark ? 'fa-sun' : 'fa-moon'"></i>
  </button>
</template>

<script setup>
import { useTheme } from '../Composables/useThemes'

const { isDark, toggleTheme } = useTheme()
</script>
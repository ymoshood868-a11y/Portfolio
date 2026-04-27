<template>
  <footer>
    <div class="social-links">
      <a v-for="social in socials" :key="social.name" :href="social.link">
        <i :class="`fab fa-${social.icon}`"></i>
      </a>
    </div>
    <p style="margin-top: 1.5rem; font-weight: 500;">
      © 2025 Moshood Yusuf — Infinite creativity, zero limits.
    </p>
  </footer>
</template>

<script setup>
import { ref } from 'vue'

const socials = ref([
  { name: 'GitHub', icon: 'github', link: '#' },
  { name: 'LinkedIn', icon: 'linkedin', link: '#' },
  { name: 'Twitter', icon: 'twitter', link: '#' },
  { name: 'Dribbble', icon: 'dribbble', link: '#' }
])
</script>

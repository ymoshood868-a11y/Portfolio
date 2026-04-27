<template>
  <nav class="navbar" id="navbar">
    <div class="nav-container">
      <div class="logo">Moshood.Portolio</div>
      <ul class="nav-links" :class="{ active: isMobileOpen }">
        <li v-for="item in navItems" :key="item.link">
          <a :href="item.link" @click="closeMobile">{{ item.name }}</a>
        </li>
      </ul>
      <div class="mobile-menu" id="mobileMenuBtn" @click="toggleMobile">
        <i class="fas" :class="isMobileOpen ? 'fa-times' : 'fa-bars'"></i>
      </div>
    </div>
  </nav>
</template>

<script setup>
import useNavigation from '../Composables/useNavigation'

const { navItems, isMobileOpen, toggleMobile } = useNavigation()

const closeMobile = () => {
  isMobileOpen.value = false
}
</script>
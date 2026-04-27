<template>
  <section id="services" class="section" style="background: var(--bg-secondary);">
    <div class="container">
      <h2 class="section-title" data-aos="fade-up">What I Deliver ✨</h2>
      <div class="services-grid">
        <div 
          v-for="(service, index) in services" 
          :key="service.title" 
          class="service-card" 
          data-aos="flip-up" 
          :data-aos-delay="index * 100"
        >
          <i :class="`fas fa-${service.icon} fa-3x`" :style="service.style"></i>
          <h3>{{ service.title }}</h3>
          <p style="font-weight: 500;">{{ service.description }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import AOS from 'aos'

const services = ref([
  {
    icon: 'cube',
    title: '3D & Interactive',
    description: 'Three.js, WebGL, immersive storytelling & scroll-triggered animations.',
    style: 'color:var(--accent)'
  },
  {
    icon: 'mobile-alt',
    title: 'Responsive Perfection',
    description: 'Pixel-perfect across all devices with fluid layouts.',
    style: ''
  },
  {
    icon: 'rocket',
    title: 'Performance First',
    description: 'Lightning speed, SEO optimized, Core Web Vitals ready.',
    style: ''
  },
  {
    icon: 'paintbrush',
    title: 'UI/UX Strategy',
    description: 'User flows, wireframes, prototypes, and design systems.',
    style: ''
  }
])

onMounted(() => {
  AOS.init({ duration: 800, once: false, mirror: true })
})
</script>
<template>
  <section id="skills" class="section">
    <div class="container">
      <h2 class="section-title" data-aos="fade-up">Tech Arsenal</h2>
      <div class="skills-advanced" style="display:grid; gap:2rem">
        <div v-for="skill in skills" :key="skill.name">
          <span style="font-weight: 700;">{{ skill.name }}</span>
          <div class="skill-bar">
            <div class="skill-fill" style="width:0%" :data-width="skill.level"></div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import AOS from 'aos'

const skills = ref([
  { name: 'React/Next.js', level: 95 },
  { name: 'Vue/Nuxt', level: 88 },
  { name: 'UI/UX Design', level: 92 },
  { name: 'GSAP/Animations', level: 96 },
  { name: 'Tailwind/CSS', level: 98 }
])

onMounted(() => {
  AOS.init({ duration: 800, once: false, mirror: true })
  
  gsap.registerPlugin(ScrollTrigger)

  document.querySelectorAll('.skill-fill').forEach((fill) => {
    ScrollTrigger.create({
      trigger: fill,
      start: 'top 80%',
      onEnter: () => {
        fill.style.width = fill.dataset.width + '%'
      },
      once: true
    })
  })
})
</script>
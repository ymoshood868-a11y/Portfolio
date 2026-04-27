<template>
  <section id="about" class="section">
    <div class="container">
      <h2 class="section-title" data-aos="fade-up">About Me <i class="fas fa-user-astronaut"></i></h2>
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 3rem;">
        <div data-aos="fade-right">
          <h3 style="font-weight: 700;">Moshood Yusuf — Creative Technologist</h3>
          <p style="font-weight: 500; margin-top: 1rem;">
            I'm a front-end developer & designer who believes in the fusion of code and art. 
            Over the past 7 years, I've helped startups, agencies, and global brands craft 
            interfaces that are both functional and delightful.
          </p>
          <p style="font-weight: 500; margin-top: 1rem;">
            My toolkit includes React, Vue, GSAP, Tailwind, and I always stay curious about 
            WebGL and immersive metaverse experiences.
          </p>
          <div style="display: flex; gap: 2rem; margin-top: 2rem; flex-wrap: wrap; font-weight: 600;">
            <div><i class="fas fa-code"></i> 150+ Projects</div>
            <div><i class="fas fa-users"></i> 80+ Clients</div>
            <div><i class="fas fa-award"></i> 12 Awards</div>
          </div>
        </div>
        <div data-aos="fade-left">
          <div class="timeline">
            <div v-for="item in timeline" :key="item.year" class="timeline-item">
              <strong>{{ item.icon }} {{ item.year }}</strong> — {{ item.text }}
            </div>
          </div>
        </div>
      </div>
      <div class="stats-grid" data-aos="fade-up">
        <div v-for="stat in stats" :key="stat.label" class="stat-circle">
          <div class="counter" :data-target="stat.value">0</div>
          <p style="font-weight: 600;">{{ stat.label }}</p>
        </div>
      </div>
    </div>
  </section>
  <section class="section" style="background: var(--bg-secondary); padding: 4rem 2rem;">
    <div class="container">
      <h2 class="section-title" data-aos="fade-up">Trusted By</h2>
      <div class="client-logos" data-aos="fade-up">
        <i v-for="logo in clientLogos" :key="logo" :class="`fab fa-${logo} client-logo fa-2x`"></i>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import AOS from 'aos'

const timeline = ref([
  { year: '2024', icon: '🏆', text: 'Forbes 30 under 30 (Web category)' },
  { year: '2023', icon: '🚀', text: 'Launched AI-driven design system' },
  { year: '2021', icon: '🎨', text: 'Started moshood.dev studio' },
  { year: '2025', icon: '🌟', text: 'Reached 100+ global clients' }
])

const stats = ref([
  { value: 98, label: 'Client Satisfaction' },
  { value: 247, label: 'Happy Deliveries' },
  { value: 35, label: 'Global Partners' }
])

const clientLogos = ref(['google', 'microsoft', 'amazon', 'slack', 'dropbox', 'airbnb'])

onMounted(() => {
  AOS.init({ duration: 800, once: false, mirror: true })

  // Counter animation
  const counters = document.querySelectorAll('.counter')
  
  const animate = (el) => {
    const target = +el.dataset.target
    let current = 0
    const step = target / 70

    const update = () => {
      if (current < target) {
        current += step
        el.innerText = Math.ceil(current)
        requestAnimationFrame(update)
      } else {
        el.innerText = target
      }
    }
    update()
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) animate(entry.target)
    })
  })

  counters.forEach((c) => observer.observe(c))
})
</script>
<template>
  <section id="client-projects" class="section">
    <div class="container">
      <h2 class="section-title" data-aos="fade-up">📁 Client Projects Showcase</h2>
      <p style="text-align: center; margin-bottom: 2rem; color: var(--text-secondary); font-weight: 500;">
        Here are some of the projects I've delivered for amazing clients — real results, real impact.
      </p>
      <div class="project-showcase-grid">
        <div 
          v-for="(project, index) in projects" 
          :key="project.title" 
          class="project-showcase-card" 
          data-aos="flip-left" 
          :data-aos-delay="index * 100"
        >
          <div 
            class="project-showcase-img" 
            :style="{ backgroundImage: `url(${project.image})`, backgroundSize: 'cover' }"
          >
            <div class="project-showcase-overlay">
              <a :href="project.link" class="btn btn-primary">Live Demo →</a>
            </div>
          </div>
          <div class="project-showcase-info">
            <h3>{{ project.title }}</h3>
            <p style="font-weight: 500;">{{ project.description }}</p>
            <div class="project-tech-stack">
              <span v-for="tech in project.tech" :key="tech" class="project-tech">{{ tech }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import AOS from 'aos'

const projects = ref([
  {
    title: 'Agrilegacy',
    description: "Building Tomorrow's Farms Today — Since 1985.",
    image: '/Images/Project 1.png',
    link: 'https://ymoshood868-a11y.github.io/Agrilegacy/',
    tech: ['React', 'Stripe', 'GSAP']
  },
  {
    title: 'Restoria Restaurant',
    description: 'Fine dining restaurant website with elegant design.',
    image: '/Images/Restoria.png',
    link: 'https://ymoshood868-a11y.github.io/Restoria-Restaurant/',
    tech: ['Vue.js', 'Bootstrap']
  },
  {
    title: 'FinTech Dashboard',
    description: 'Real-time analytics platform for investment tracking.',
    image: 'https://images.pexels.com/photos/6476269/pexels-photo-6476269.jpeg?auto=compress&cs=tinysrgb&w=600',
    link: '#',
    tech: ['Next.js', 'D3.js']
  }
])

onMounted(() => {
  AOS.init({ duration: 800, once: false, mirror: true })
})
</script>
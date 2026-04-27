<template>
  <section class="hero" id="home">
    <div class="container hero-grid">
      <div class="photo-frame" data-aos="zoom-in-up">
        <div class="personal-img">
          <img src="/src/assets/WhatsApp Image 2026-04-27 at 10.48.33 AM.jpeg"
            alt="Moshood Yusuf Profile Picture" id="profileImg">
        </div>
        <div style="text-align:center; margin-top:1rem">
          <span style="background: var(--accent); padding: 0.3rem 1rem; border-radius: 30px; color: white; font-weight: 700;">
            📸 Moshood Yusuf · Creative Dev
          </span>
        </div>
      </div>
      <div class="hero-text" data-aos="fade-left">
        <div class="greeting-text">✨ HI World, I am</div>
        <h1>Moshood <span class="hero-name">Yusuf</span></h1>
        <div class="hero-tagline">
          <span id="typed-output" class="typed-output"></span>
        </div>
        <p class="hero-description">
          Front-End Architect & UI/UX Alchemist — 7+ years of turning ideas into
          immersive web experiences that users love.
        </p>
        <div class="cta-group" style="display: flex; gap: 1rem; flex-wrap: wrap;">
          <a href="#contact" class="btn btn-primary">Start a project <i class="fas fa-arrow-right"></i></a>
          <a href="#client-projects" class="btn btn-outline">View My Work <i class="fas fa-globe"></i></a>
        </div>
      </div>
    </div>
  </section>
  <div class="marquee">
    <div class="marquee-content">
      ✦ REACT • VUE • NEXT.JS • THREE.JS • GSAP • WEB3 • UI/UX • ANIMATION ✦ REACT • VUE • NEXT.JS • THREE.JS • GSAP • WEB3 • UI/UX • ANIMATION ✦
    </div>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import Typed from 'typed.js'
import AOS from 'aos'
import 'aos/dist/aos.css'

onMounted(() => {
  // Initialize AOS
  AOS.init({ duration: 800, once: false, mirror: true })

  // Initialize Typed.js
  new Typed('#typed-output', {
    strings: [
      'Front-End Developer',
      'UI/UX Designer',
      'Creative Technologist',
      'Animation Expert'
    ],
    typeSpeed: 70,
    backSpeed: 40,
    loop: true
  })
})
</script>
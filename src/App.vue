<template>
  <div>
    <Navbar />
    <Hero />
    <Services />
    <About />
    <Skills />
    <Projects />
    <Contact />
    <Footer />
    <ThemeToggle />
  </div>
</template>

<script setup>
import Navbar from './components/Navbar.vue'
import Hero from './components/Hero.vue'
import Services from './components/Services.vue'
import About from './components/About.vue'
import Skills from './components/Skills.vue'
import Projects from './components/Projects.vue'
import Contact from './components/Contact.vue'
import Footer from './components/Footer.vue'
import ThemeToggle from './components/Theme.Toggle.vue'

import useCursor from './Composables/useCursor'
import useScroll from './Composables/useScroll'

// Initialize global composables
useCursor()
useScroll()
</script>
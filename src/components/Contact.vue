<template>
  <section id="contact" class="section">
    <div class="container">
      <div class="contact-upgraded" data-aos="fade-up">
        <div class="contact-upgraded-inner">
          <div class="contact-info-premium">
            <h3>Let's create something <br>extraordinary</h3>
            <p style="font-weight: 500;">
              Have a project in mind? I'm just one message away. Whether it's a startup, 
              brand, or creative idea — let's bring it to life with elegance and precision.
            </p>
            <div class="contact-details-premium">
              <div v-for="detail in contactDetails" :key="detail.text" class="contact-detail-premium">
                <i :class="`fas fa-${detail.icon}`"></i>
                <span>{{ detail.text }}</span>
              </div>
            </div>
          </div>
          <div class="contact-form-premium">
            <form @submit.prevent="handleSubmit">
              <div class="form-premium-group">
                <input v-model="form.name" type="text" placeholder="Full name" required>
              </div>
              <div class="form-premium-group">
                <input v-model="form.email" type="email" placeholder="Email address" required>
              </div>
              <div class="form-premium-group">
                <textarea v-model="form.message" rows="4" placeholder="Tell me about your vision..." required></textarea>
              </div>
              <button type="submit" class="btn-premium-submit">
                Send Message <i class="fas fa-arrow-right"></i>
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import AOS from 'aos'

const contactDetails = ref([
  { icon: 'envelope', text: 'hello@moshood.dev' },
  { icon: 'map-marker-alt', text: 'Remote · Worldwide' },
  { icon: 'clock', text: 'Response within 24h' }
])

const form = reactive({
  name: '',
  email: '',
  message: ''
})

const handleSubmit = () => {
  console.log('Form submitted:', form)
  alert('Thank you for your message! I will get back to you soon.')
  // Reset form
  form.name = ''
  form.email = ''
  form.message = ''
}

onMounted(() => {
  AOS.init({ duration: 800, once: false, mirror: true })
})
</script>
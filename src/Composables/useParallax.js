import { onMounted, onUnmounted } from 'vue'

export function useParallax() {
  const handleScroll = () => {
    const scrolled = window.pageYOffset
    const shapes = document.querySelectorAll('.shape')

    shapes.forEach((shape, index) => {
      const speed = 0.3 + index * 0.2
      shape.style.transform = `translateY(${scrolled * speed}px)`
    })
  }

  onMounted(() => {
    window.addEventListener('scroll', handleScroll)
  })

  onUnmounted(() => {
    window.removeEventListener('scroll', handleScroll)
  })
}
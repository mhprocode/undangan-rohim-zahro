import { createApp } from 'vue'
import App from './App.vue'
import './assets/styles/main.css'

const app = createApp(App)

// Global custom directive for elegant non-jittery multi-variant scroll-reveal animation
app.directive('reveal', {
  mounted(el, binding) {
    el.classList.add('reveal-base')

    // Determine animation variant: fade-up (default), fade-down, fade-left, fade-right, zoom, flip, draw
    let animType = 'fade-up'
    let delay = 0
    let duration = null

    // Check binding argument e.g. v-reveal:fade-left or v-reveal:zoom
    if (binding.arg) {
      animType = binding.arg
    }

    // Check binding value e.g. v-reveal="{ type: 'fade-right', delay: 150 }" or v-reveal="150" or v-reveal="'zoom'"
    if (typeof binding.value === 'object' && binding.value !== null) {
      if (binding.value.type) animType = binding.value.type
      if (binding.value.delay) delay = binding.value.delay
      if (binding.value.duration) duration = binding.value.duration
    } else if (typeof binding.value === 'number') {
      delay = binding.value
    } else if (typeof binding.value === 'string') {
      animType = binding.value
    }

    el.classList.add(`reveal-${animType}`)

    if (delay) {
      el.style.setProperty('--reveal-delay', `${delay}ms`)
      el.style.transitionDelay = `${delay}ms`
    }
    if (duration) {
      el.style.setProperty('--reveal-duration', `${duration}ms`)
      el.style.transitionDuration = `${duration}ms`
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            el.classList.add('is-revealed')
            el.classList.add('revealed') // backwards-compatible
            observer.unobserve(el)
          }
        })
      },
      {
        threshold: 0.08,
        rootMargin: '0px 0px -30px 0px'
      }
    )
    observer.observe(el)
  }
})

app.mount('#app')

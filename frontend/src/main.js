import { createApp } from 'vue'
import App from './App.vue'
import './assets/styles/main.css'

const app = createApp(App)

app.directive('reveal', {
  mounted(el, binding) {
    el.classList.add('reveal-base')

    let animType = 'fade-up'
    let delay = 0
    let duration = null

    if (binding.arg) {
      animType = binding.arg
    }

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
            el.classList.add('revealed')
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

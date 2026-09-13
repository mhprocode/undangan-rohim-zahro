<template>
  <div>
    <!-- Falling Canvas -->
    <canvas 
      v-show="isEnabled" 
      ref="canvasRef" 
      class="fixed inset-0 pointer-events-none z-30 w-full h-full"
    ></canvas>

    <!-- Floating Toggle Button -->
    <button 
      type="button"
      class="fixed bottom-20 md:bottom-8 left-5 z-40 h-10 px-3 rounded-full bg-white/95 backdrop-blur-md text-charcoal-700 border border-[#e2dcd2] shadow-[0_4px_18px_rgba(0,0,0,0.06)] flex items-center gap-2 cursor-pointer transition-all duration-300 hover:scale-105 hover:border-gold-500 text-xs font-cinzel font-medium"
      :class="{ 'text-gold-700 border-gold-400': isEnabled }"
      @click="togglePetals"
      :title="isEnabled ? 'Nonaktifkan Efek Kelopak Melati' : 'Aktifkan Efek Kelopak Melati'"
      aria-label="Toggle Efek Kelopak Melati"
    >
      <span class="text-sm">🌸</span>
      <span class="hidden sm:inline">{{ isEnabled ? 'Kelopak On' : 'Kelopak Off' }}</span>
    </button>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const canvasRef = ref(null)
const isEnabled = ref(true)
let animationFrameId = null
let particles = []

// Particle Class for Soft White Jasmine Petals & Golden Sparkles
class Petal {
  constructor(w, h, isFirst = false) {
    this.reset(w, h, isFirst)
  }

  reset(w, h, isFirst = false) {
    this.x = Math.random() * w
    this.y = isFirst ? Math.random() * h : -20
    this.size = Math.random() * 8 + 6 // Petal length
    this.widthRatio = Math.random() * 0.4 + 0.35 // Aspect ratio
    this.speedY = Math.random() * 0.8 + 0.4 // Very slow fall
    this.speedX = (Math.random() - 0.5) * 0.4 // Gentle drift
    this.rotation = Math.random() * Math.PI * 2
    this.rotationSpeed = (Math.random() - 0.5) * 0.015
    this.oscillationSpeed = Math.random() * 0.02 + 0.01
    this.oscillationDistance = Math.random() * 1.5 + 0.5
    this.oscillationStep = Math.random() * Math.PI * 2
    this.opacity = Math.random() * 0.4 + 0.3
    this.isGoldSparkle = Math.random() < 0.25 // 25% golden glow particle
  }

  update(w, h) {
    this.oscillationStep += this.oscillationSpeed
    this.x += Math.sin(this.oscillationStep) * this.oscillationDistance + this.speedX
    this.y += this.speedY
    this.rotation += this.rotationSpeed

    // Reset when off screen
    if (this.y > h + 20 || this.x < -30 || this.x > w + 30) {
      this.reset(w, h)
    }
  }

  draw(ctx) {
    ctx.save()
    ctx.translate(this.x, this.y)
    ctx.rotate(this.rotation)

    if (this.isGoldSparkle) {
      // Golden Sparkle
      ctx.beginPath()
      ctx.arc(0, 0, this.size * 0.25, 0, Math.PI * 2)
      ctx.fillStyle = `rgba(197, 160, 89, ${this.opacity * 0.85})`
      ctx.shadowColor = 'rgba(218, 185, 115, 0.6)'
      ctx.shadowBlur = 6
      ctx.fill()
    } else {
      // White Jasmine Petal shape
      ctx.beginPath()
      const rx = this.size * this.widthRatio
      const ry = this.size
      ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2)
      // Soft pearlescent white/ivory with gradient
      const gradient = ctx.createLinearGradient(0, -ry, 0, ry)
      gradient.addColorStop(0, `rgba(255, 255, 255, ${this.opacity})`)
      gradient.addColorStop(0.7, `rgba(247, 244, 237, ${this.opacity * 0.85})`)
      gradient.addColorStop(1, `rgba(235, 227, 212, ${this.opacity * 0.6})`)
      ctx.fillStyle = gradient
      ctx.fill()
    }

    ctx.restore()
  }
}

const initCanvas = () => {
  const canvas = canvasRef.value
  if (!canvas) return
  const ctx = canvas.getContext('2d')
  if (!ctx) return

  let width = (canvas.width = window.innerWidth)
  let height = (canvas.height = window.innerHeight)

  const handleResize = () => {
    if (!canvasRef.value) return
    width = canvasRef.value.width = window.innerWidth
    height = canvasRef.value.height = window.innerHeight
  }
  window.addEventListener('resize', handleResize)

  // Create 35 elegant petals
  particles = Array.from({ length: 35 }, () => new Petal(width, height, true))

  const render = () => {
    if (!isEnabled.value) {
      animationFrameId = requestAnimationFrame(render)
      return
    }

    ctx.clearRect(0, 0, width, height)
    for (let i = 0; i < particles.length; i++) {
      particles[i].update(width, height)
      particles[i].draw(ctx)
    }
    animationFrameId = requestAnimationFrame(render)
  }

  render()
}

const togglePetals = () => {
  isEnabled.value = !isEnabled.value
}

onMounted(() => {
  initCanvas()
})

onUnmounted(() => {
  if (animationFrameId) cancelAnimationFrame(animationFrameId)
})
</script>

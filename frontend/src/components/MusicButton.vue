<template>
  <div class="fixed bottom-20 md:bottom-8 right-4 md:right-8 z-40">
    <button 
      id="btn-music-toggle"
      type="button"
      class="group flex items-center gap-2.5 px-3.5 py-2 rounded-full bg-white/95 backdrop-blur-md border border-[#e2dcd2] shadow-[0_6px_25px_rgba(0,0,0,0.08)] cursor-pointer transition-all duration-300 hover:scale-105 hover:border-gold-500 hover:shadow-lg"
      :class="{ 'ring-2 ring-gold-400/30 border-gold-400': isPlaying }"
      @click="toggleMusic"
      :title="isPlaying ? 'Hentikan Musik' : 'Putar Musik'"
      aria-label="Kontrol Pemutar Musik"
    >
      <!-- Animated Equalizer Bars when playing -->
      <div v-if="isPlaying" class="flex items-end gap-[2px] h-4 w-4">
        <span class="w-[2.5px] bg-gold-600 rounded-full animate-equalizer-1"></span>
        <span class="w-[2.5px] bg-gold-500 rounded-full animate-equalizer-2"></span>
        <span class="w-[2.5px] bg-gold-600 rounded-full animate-equalizer-3"></span>
        <span class="w-[2.5px] bg-gold-500 rounded-full animate-equalizer-4"></span>
      </div>
      <!-- Static Disc Icon when paused -->
      <div v-else class="w-4 h-4 flex items-center justify-center text-charcoal-400">
        <i class="fa-solid fa-play text-xs"></i>
      </div>

      <!-- Track Name & Status -->
      <div class="text-left leading-tight hidden sm:block">
        <span class="font-cinzel text-[10px] font-bold tracking-wider text-charcoal-800 block">
          Rohim & Zahro
        </span>
        <span class="font-sans text-[9px] text-gold-700 font-medium tracking-wide">
          {{ isPlaying ? 'Musik Berputar' : 'Musik Jeda' }}
        </span>
      </div>

      <!-- Play / Pause Icon -->
      <span class="text-gold-700 group-hover:text-gold-900 transition-colors text-xs ml-0.5">
        <i :class="isPlaying ? 'fa-solid fa-circle-pause' : 'fa-solid fa-circle-play'"></i>
      </span>
    </button>
  </div>
</template>

<script setup>
import { useMusic } from '../composables/useMusic'

const { isPlaying, toggleMusic } = useMusic()
</script>

<style scoped>
@keyframes eq1 {
  0%, 100% { height: 4px; }
  50% { height: 15px; }
}

@keyframes eq2 {
  0%, 100% { height: 14px; }
  50% { height: 6px; }
}

@keyframes eq3 {
  0%, 100% { height: 6px; }
  50% { height: 16px; }
}

@keyframes eq4 {
  0%, 100% { height: 12px; }
  50% { height: 5px; }
}

.animate-equalizer-1 {
  animation: eq1 0.75s ease-in-out infinite;
}

.animate-equalizer-2 {
  animation: eq2 0.85s ease-in-out infinite 0.15s;
}

.animate-equalizer-3 {
  animation: eq3 0.65s ease-in-out infinite 0.3s;
}

.animate-equalizer-4 {
  animation: eq4 0.9s ease-in-out infinite 0.1s;
}
</style>

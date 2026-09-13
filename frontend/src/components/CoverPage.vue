<template>
  <div v-if="!isClosed" :class="['fixed inset-0 z-50 flex items-center justify-center bg-[#fdfcf9] overflow-hidden transition-all duration-1000 ease-out', { 'opacity-0 scale-105 pointer-events-none': isFading }]">
    <!-- Clean Minimalist Background Image with White Frosted Overlay -->
    <div class="absolute inset-0 z-0">
      <img src="/galeri/11.jpeg" alt="Rohim & Zahro" class="w-full h-full object-cover opacity-15 filter blur-[2px]" />
      <div class="absolute inset-0 bg-gradient-to-b from-white/95 via-[#faf9f6]/90 to-white/95"></div>
    </div>

    <!-- Delicate Frame Lines -->
    <div class="absolute inset-6 sm:inset-10 border border-[#e5dfd3] pointer-events-none"></div>
    <div class="absolute inset-7 sm:inset-11 border border-[#c5a059]/30 pointer-events-none"></div>

    <!-- Center Card with Botanical Corner Accents -->
    <div class="relative z-10 text-center px-6 py-9 sm:p-11 max-w-md w-[88%] bg-white/95 backdrop-blur-xl border border-[#e8e3d8] rounded-3xl shadow-[0_15px_40px_rgba(0,0,0,0.06)] animate-fade-in overflow-hidden">
      <!-- Botanical Corners -->
      <BotanicalCorner customClass="absolute top-2.5 left-2.5" />
      <BotanicalCorner customClass="absolute top-2.5 right-2.5 transform rotate-90" />
      <BotanicalCorner customClass="absolute bottom-2.5 left-2.5 transform -rotate-90" />
      <BotanicalCorner customClass="absolute bottom-2.5 right-2.5 transform rotate-180" />

      <!-- Botanical Bouquet -->
      <FloralBouquet size="sm" customClass="mb-2" />

      <p class="font-cinzel text-xs uppercase tracking-[0.4em] text-gold-700 font-semibold mb-4">
        THE WEDDING OF
      </p>

      <!-- Couple Photo Ring with Floral Wreath & Delicate Gold Ring -->
      <div class="relative w-32 h-32 sm:w-36 sm:h-36 mx-auto mb-5">
        <FloralWreath />
        <div class="absolute inset-0 rounded-full border border-dashed border-gold-500/60 animate-spin-slow"></div>
        <img 
          src="/galeri/depan.jpeg" 
          alt="ABD ROHIM & Fatimatus Zahro" 
          class="w-full h-full object-cover rounded-full p-1.5 shadow-md"
        />
      </div>

      <!-- Names (Groom First: Rohim & Zahro) -->
      <h1 class="font-italiana text-4xl sm:text-5xl text-charcoal-900 font-normal leading-tight tracking-wide mb-1">
        <span>Rohim</span>
        <span class="font-script text-3xl sm:text-4xl text-gold-600 mx-2 block sm:inline">&</span>
        <span>Zahro</span>
      </h1>
      
      <p class="font-cinzel text-[11px] tracking-[0.25em] text-gold-700 uppercase mt-2 mb-5 font-medium">
        Minggu, 18 Oktober 2026
      </p>

      <!-- Guest Box -->
      <div class="my-5 py-3.5 px-5 bg-alabaster border border-[#eae5dc] rounded-2xl shadow-sm">
        <p class="font-sans text-[11px] text-charcoal-500 uppercase tracking-wider mb-1">Kepada Yth. Bapak/Ibu/Saudara/i:</p>
        <h3 class="font-cinzel text-xl sm:text-2xl text-charcoal-900 font-semibold tracking-wide">
          {{ guestName }}
        </h3>
      </div>

      <!-- Open Button with Pulse Glow -->
      <button 
        id="btn-open-invitation"
        type="button" 
        class="btn-solid-gold w-full max-w-xs text-xs py-3.5 animate-pulse-glow"
        @click="handleOpen"
      >
        <i class="fa-solid fa-envelope-open mr-2"></i>
        Buka Undangan
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useGuest } from '../composables/useGuest'
import BotanicalCorner from './BotanicalCorner.vue'
import FloralBouquet from './FloralBouquet.vue'
import FloralWreath from './FloralWreath.vue'

const emit = defineEmits(['open'])
const { guestName } = useGuest()

const isFading = ref(false)
const isClosed = ref(false)

const handleOpen = () => {
  isFading.value = true
  emit('open')
  setTimeout(() => {
    isClosed.value = true
  }, 1000)
}
</script>

